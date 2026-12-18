#!/usr/bin/env python3
"""Generate pre-recorded narration audio for the example-coach components.

Reads `scripts/narration.json` and writes MP3 files into `public/audio/<coach>/<tab>-<index>.mp3`,
which are committed with the site so students play them without any runtime TTS service.

Requires (only when regenerating audio):
    python -m pip install edge-tts

Usage:
    python scripts/generate-narration.py            # generate missing files only
    python scripts/generate-narration.py --force    # regenerate all files
    python scripts/generate-narration.py --voice zh-CN-XiaoxiaoNeural --rate +8%
"""
from __future__ import annotations

import argparse
import asyncio
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA_FILE = Path(__file__).resolve().with_name("narration.json")
OUT_ROOT = ROOT / "public" / "audio"


async def generate_one(sem: asyncio.Semaphore, text: str, out: Path, voice: str, rate: str, force: bool):
    if out.exists() and not force and out.stat().st_size > 0:
        return out, "skip"
    try:
        import edge_tts
    except ImportError:
        return out, "missing-edge-tts"
    async with sem:
        for attempt in range(3):
            try:
                communicate = edge_tts.Communicate(text, voice, rate=rate)
                await communicate.save(str(out))
                if out.exists() and out.stat().st_size > 0:
                    return out, "ok"
            except Exception as exc:  # pragma: no cover - network retry
                if attempt == 2:
                    return out, f"failed: {exc}"
                await asyncio.sleep(1.5 * (attempt + 1))
    return out, "failed"


async def async_main(args) -> int:
    data = json.loads(DATA_FILE.read_text(encoding="utf-8"))
    sem = asyncio.Semaphore(args.concurrency)
    tasks = []
    for coach, tabs in data.items():
        for tab, texts in tabs.items():
            for i, text in enumerate(texts):
                out = OUT_ROOT / coach / f"{tab}-{i}.mp3"
                out.parent.mkdir(parents=True, exist_ok=True)
                tasks.append(generate_one(sem, text, out, args.voice, args.rate, args.force))
    results = await asyncio.gather(*tasks)
    ok = sum(1 for _, s in results if s in ("ok", "skip"))
    failed = [(p, s) for p, s in results if s not in ("ok", "skip")]
    print(f"narration files: {ok}/{len(results)} ready")
    for path, status in failed[:10]:
        print(f"  {status}: {path.relative_to(ROOT)}", file=sys.stderr)
    return 1 if failed else 0


def main() -> int:
    parser = argparse.ArgumentParser(description="Generate narration MP3 files with edge-tts")
    parser.add_argument("--force", action="store_true", help="regenerate existing files")
    parser.add_argument("--voice", default="zh-CN-XiaoxiaoNeural", help="edge-tts Chinese voice")
    parser.add_argument("--rate", default="+8%", help="speech rate, e.g. +8%%")
    parser.add_argument("--concurrency", type=int, default=3, help="parallel synthesis jobs")
    args = parser.parse_args()
    return asyncio.run(async_main(args))


if __name__ == "__main__":
    raise SystemExit(main())
