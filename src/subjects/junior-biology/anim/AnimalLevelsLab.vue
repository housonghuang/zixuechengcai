<script setup lang="ts">
import { computed, ref } from 'vue'

const levels = ['细胞', '组织', '器官', '系统', '动物体'] as const
const tissues = [
  { name: '上皮组织', desc: '由上皮细胞构成，具有保护、分泌等功能，如皮肤表皮、消化道内表面。' },
  { name: '肌肉组织', desc: '主要由肌细胞构成，具有收缩、舒张功能，如骨骼肌、平滑肌、心肌。' },
  { name: '神经组织', desc: '主要由神经细胞构成，能接受刺激、产生并传导兴奋，如脑和脊髓中的神经组织。' },
  { name: '结缔组织', desc: '种类很多，如骨组织、血液等，具有支持、连接、保护、营养等功能。' }
]
const systems = [
  { name: '消化系统', organs: '口腔、食道、胃、小肠、大肠等', desc: '消化食物、吸收营养物质。' },
  { name: '呼吸系统', organs: '鼻、咽、喉、气管、支气管、肺', desc: '吸入氧气、呼出二氧化碳。' },
  { name: '循环系统', organs: '心脏和血管', desc: '运输氧气、营养物质和废物。' },
  { name: '泌尿系统', organs: '肾脏、输尿管、膀胱、尿道', desc: '形成并排出尿液，排出代谢废物。' },
  { name: '运动系统', organs: '骨、关节和肌肉', desc: '支持身体、完成各种运动。' },
  { name: '神经系统', organs: '脑、脊髓和神经', desc: '调节和控制各项生命活动。' },
  { name: '内分泌系统', organs: '垂体、甲状腺等内分泌腺', desc: '分泌激素，参与调节生命活动。' },
  { name: '生殖系统', organs: '与产生生殖细胞、繁殖后代有关的器官', desc: '产生生殖细胞，繁殖后代。' }
]

const level = ref(0)
const tissue = ref(0)
const system = ref(0)
const progressPct = computed(() => ((level.value + 1) / levels.length) * 100)
function reset() {
  level.value = 0
  tissue.value = 0
  system.value = 0
}
</script>

<template>
  <div class="player jb-player">
    <div class="head">
      <span class="title">动物体的结构层次</span>
      <span class="sub">细胞 → 组织 → 器官 → 系统 → 动物体；认识四大组织与人体八大系统</span>
    </div>

    <div class="picks">
      <button v-for="(lv, i) in levels" :key="lv" :class="{ on: level === i }" @click="level = i">{{ lv }}</button>
      <span class="jb-sep"></span>
      <template v-if="level === 1">
        <button v-for="(t, i) in tissues" :key="t.name" :class="{ on: tissue === i }" @click="tissue = i">{{ t.name }}</button>
      </template>
      <template v-else-if="level === 3">
        <button v-for="(s, i) in systems" :key="s.name" :class="{ on: system === i }" @click="system = i">{{ s.name }}</button>
      </template>
    </div>

    <svg viewBox="0 0 660 400" role="img" aria-label="动物体结构层次逐级演进、四大组织与八大系统示意图">
      <rect x="0" y="0" width="660" height="400" class="jb-bg" />

      <!-- 顶部层次流程 -->
      <g v-for="(lv, i) in levels" :key="lv">
        <rect :x="20 + i * 128" y="16" width="108" height="44" rx="10" :class="['jb-level', { on: level === i }]" @click="level = i" />
        <text :x="74 + i * 128" y="44" text-anchor="middle" :class="level === i ? 'jb-accent' : 'jb-text'" font-size="13">{{ lv }}</text>
        <text v-if="i < 4" :x="134 + i * 128" y="44" text-anchor="middle" class="jb-accent" font-size="14">→</text>
      </g>

      <!-- 左侧主图 -->
      <rect x="14" y="74" width="430" height="292" rx="12" class="jb-panel" />
      <text x="28" y="96" class="jb-accent" font-size="13">{{ levels[level] }}层次示意</text>

      <!-- 细胞 -->
      <template v-if="level === 0">
        <path d="M120 214 Q130 138 228 128 Q330 120 358 196 Q380 272 302 316 Q212 352 142 294 Q110 262 120 214 Z" class="jb-membrane" />
        <path d="M128 214 Q138 146 230 136 Q322 128 350 198 Q370 268 296 308 Q214 342 150 288 Q120 258 128 214 Z" class="jb-cyto" />
        <circle cx="242" cy="214" r="42" class="jb-nucleus" />
        <text x="242" y="218" text-anchor="middle" class="jb-text" font-size="11">细胞核</text>
        <text x="242" y="352" text-anchor="middle" class="jb-text" font-size="10.5">除病毒外，细胞是生物体结构和功能的基本单位</text>
      </template>

      <!-- 组织：四大组织 -->
      <template v-else-if="level === 1">
        <g v-for="(t, i) in tissues" :key="t.name" :class="['jb-tissue', { on: tissue === i }]" @click="tissue = i">
          <rect :x="28 + (i % 2) * 204" :y="112 + Math.floor(i / 2) * 110" width="192" height="96" rx="10" class="jb-quote" />
          <text :x="124 + (i % 2) * 204" :y="132 + Math.floor(i / 2) * 110" text-anchor="middle" class="jb-accent" font-size="11">{{ t.name }}</text>
          <template v-if="i === 0">
            <rect v-for="c in 5" :key="c" :x="52 + (c - 1) * 32" :y="146 + Math.floor(i / 2) * 110" width="30" height="34" rx="4" class="jb-cell-block" />
          </template>
          <template v-else-if="i === 1">
            <ellipse v-for="c in 4" :key="c" :cx="58 + (c - 1) * 42" :cy="164 + Math.floor(i / 2) * 110" rx="18" ry="8" class="jb-muscle" />
          </template>
          <template v-else-if="i === 2">
            <g :transform="`translate(${124 + (i % 2) * 204} ${164 + Math.floor(i / 2) * 110})`">
              <circle cx="0" cy="0" r="9" class="jb-nerve" />
              <path d="M0 0 L-32 -18 M0 0 L32 -18 M0 0 L-32 18 M0 0 L32 18 M0 0 L0 -28 M0 0 L0 28" class="jb-nerve-line" />
            </g>
          </template>
          <template v-else>
            <path v-for="c in 4" :key="c" :d="`M${46 + (i % 2) * 204 + c * 12} ${190 + Math.floor(i / 2) * 110} Q100 ${140 + Math.floor(i / 2) * 110} ${168 + (i % 2) * 204 + c * 4} ${190 + Math.floor(i / 2) * 110}`" class="jb-fiber" />
            <circle cx="146" cy="176" r="7" class="jb-cell-block" />
          </template>
        </g>
        <text x="229" y="352" text-anchor="middle" class="jb-text" font-size="10.5">细胞分化形成组织：形态、结构相似，功能相同的细胞联合在一起</text>
      </template>

      <!-- 器官：胃 -->
      <template v-else-if="level === 2">
        <path d="M198 122 Q240 112 272 138 Q318 166 302 224 Q292 274 238 292 Q184 304 160 264 Q140 228 166 196 Q184 174 178 144 Z" class="jb-organ" />
        <path d="M184 132 Q196 166 176 196" class="jb-organ-line" />
        <text x="242" y="214" text-anchor="middle" class="jb-accent" font-size="15">胃</text>
        <text x="242" y="238" text-anchor="middle" class="jb-text" font-size="10">消化器官</text>
        <line x1="308" y1="150" x2="380" y2="130" class="jb-leader" /><text x="384" y="133" class="jb-text" font-size="10">上皮组织</text>
        <line x1="304" y1="202" x2="380" y2="196" class="jb-leader" /><text x="384" y="199" class="jb-text" font-size="10">肌肉组织</text>
        <line x1="276" y1="264" x2="380" y2="260" class="jb-leader" /><text x="384" y="263" class="jb-text" font-size="10">神经、结缔组织</text>
        <text x="229" y="352" text-anchor="middle" class="jb-text" font-size="10.5">不同组织按一定次序联合起来，形成具有一定功能的器官</text>
      </template>

      <!-- 系统 -->
      <template v-else-if="level === 3">
        <rect x="40" y="118" width="378" height="180" rx="12" class="jb-quote" />
        <text x="229" y="148" text-anchor="middle" class="jb-accent" font-size="15">{{ systems[system].name }}</text>
        <g v-if="system === 0">
          <circle cx="92" cy="204" r="18" class="jb-organ" /><text x="92" y="208" text-anchor="middle" class="jb-text" font-size="9">口腔</text>
          <line x1="110" y1="204" x2="142" y2="204" class="jb-arrow" />
          <rect x="144" y="188" width="34" height="32" rx="8" class="jb-organ" /><text x="161" y="208" text-anchor="middle" class="jb-text" font-size="9">食道</text>
          <line x1="178" y1="204" x2="204" y2="204" class="jb-arrow" />
          <ellipse cx="234" cy="204" rx="28" ry="22" class="jb-organ" /><text x="234" y="208" text-anchor="middle" class="jb-text" font-size="9">胃</text>
          <line x1="262" y1="204" x2="286" y2="204" class="jb-arrow" />
          <rect x="288" y="186" width="56" height="36" rx="12" class="jb-organ" /><text x="316" y="208" text-anchor="middle" class="jb-text" font-size="9">小肠</text>
          <line x1="344" y1="204" x2="362" y2="204" class="jb-arrow" />
          <rect x="364" y="188" width="36" height="32" rx="8" class="jb-organ" /><text x="382" y="208" text-anchor="middle" class="jb-text" font-size="9">大肠</text>
        </g>
        <g v-else>
          <circle cx="229" cy="218" r="48" class="jb-organ" />
          <text x="229" y="214" text-anchor="middle" class="jb-text" font-size="11">{{ systems[system].name }}</text>
          <text x="229" y="234" text-anchor="middle" class="jb-text" font-size="9.5">多个器官协调配合</text>
        </g>
        <text x="229" y="280" text-anchor="middle" class="jb-text" font-size="10">{{ systems[system].organs }}</text>
        <text x="229" y="352" text-anchor="middle" class="jb-text" font-size="10.5">多个器官按一定次序联合起来，共同完成一种或几种生理功能，就构成系统</text>
      </template>

      <!-- 动物体 -->
      <template v-else>
        <circle cx="229" cy="142" r="26" class="jb-body" />
        <path d="M190 176 Q229 164 268 176 L280 244 L262 244 L256 300 L240 300 L236 248 L222 248 L218 300 L202 300 L196 244 L178 244 Z" class="jb-body" />
        <path d="M190 182 L148 244 L160 252 L196 206 M268 182 L310 244 L298 252 L262 206" class="jb-body-line" />
        <text x="229" y="326" text-anchor="middle" class="jb-accent" font-size="12">人体（动物体）</text>
        <text x="229" y="348" text-anchor="middle" class="jb-text" font-size="10">八大系统协调配合，共同完成各项生命活动</text>
      </template>

      <!-- 右侧说明卡 -->
      <rect x="456" y="74" width="190" height="292" rx="12" class="jb-panel" />
      <text x="470" y="98" class="jb-accent" font-size="12">本层次说明</text>
      <rect x="468" y="112" width="166" height="128" rx="9" class="jb-quote" />
      <text x="482" y="138" class="jb-accent" font-size="12">
        {{ level === 1 ? tissues[tissue].name : level === 3 ? systems[system].name : levels[level] }}
      </text>
      <text x="482" y="164" class="jb-text" font-size="10">{{ level === 1 ? tissues[tissue].desc.slice(0, 15) : level === 3 ? systems[system].desc.slice(0, 15) : '由上一层次按次序构成' }}</text>
      <text x="482" y="184" class="jb-text" font-size="10">{{ level === 1 ? tissues[tissue].desc.slice(15, 30) : level === 3 ? systems[system].desc.slice(15, 30) : '' }}</text>
      <text x="482" y="204" class="jb-text" font-size="10">{{ level === 1 ? tissues[tissue].desc.slice(30, 45) : level === 3 ? systems[system].organs.slice(0, 15) : '' }}</text>
      <text x="482" y="224" class="jb-text" font-size="10">{{ level === 1 ? tissues[tissue].desc.slice(45, 60) : level === 3 ? systems[system].organs.slice(15, 30) : '' }}</text>
      <text x="470" y="268" class="jb-accent" font-size="11">动物体特有：系统</text>
      <text x="470" y="292" class="jb-text" font-size="9.5">细胞 → 组织 → 器官</text>
      <text x="470" y="310" class="jb-text" font-size="9.5">→ 系统 → 动物体</text>
      <text x="470" y="344" class="jb-note-svg" font-size="9.5">详细辨析见下方说明</text>
    </svg>

    <div class="lc-progress" aria-hidden="true"><i :style="{ width: progressPct + '%' }"></i></div>
    <div class="controls">
      <button class="jb-chip" @click="level = (level + 1) % levels.length">下一层次 →</button>
      <button class="jb-chip" @click="reset">重置</button>
      <span class="jb-readout">{{ level + 1 }} / 5 层次</span>
    </div>

    <div class="grid2">
      <div class="jb-info">
        <div class="name-row"><b>{{ level === 1 ? tissues[tissue].name : level === 3 ? systems[system].name : levels[level] }}</b><span class="jb-chip static">{{ levels[level] }}层次</span></div>
        <p class="jb-text">
          <template v-if="level === 0">细胞是动物体结构和功能的基本单位。受精卵通过细胞分裂产生新细胞，新细胞经过生长和分化形成不同组织。</template>
          <template v-else-if="level === 1">{{ tissues[tissue].desc }}</template>
          <template v-else-if="level === 2">胃、心脏、脑等都是器官。胃由上皮组织、肌肉组织、神经组织和结缔组织等按照一定次序联合起来形成，能完成消化食物的功能。</template>
          <template v-else-if="level === 3">{{ systems[system].name }}：由{{ systems[system].organs }}等器官组成，{{ systems[system].desc }}人体共有八大系统，各项生命活动主要由神经系统调节，并由多个系统协调配合完成。</template>
          <template v-else>动物体（如人体）由八大系统协调配合构成，各系统在神经系统等的调节下分工合作，使生命活动协调有序。</template>
        </p>
      </div>
      <div class="jb-info">
        <div class="name-row"><b>知识清单</b><span class="jb-chip static">四大组织 · 八大系统</span></div>
        <p class="jb-text">四大组织：上皮组织、肌肉组织、神经组织、结缔组织。八大系统：运动、消化、呼吸、循环、泌尿、神经、内分泌、生殖系统。</p>
        <p class="jb-note">细胞分化产生组织，分化过程中细胞的形态、结构和功能发生变化，但遗传物质不变；动物体有「系统」这一层次，植物体没有。</p>
      </div>
    </div>
  </div>
</template>

<style scoped>
.player {
  --jb-bg: #0b1220; --jb-panel: #0f172a; --jb-text: #e2e8f0;
  --jb-accent: #fbbf24; --jb-line: #334155;
  background: #1e293b; border: 1px solid #334155; border-radius: 16px;
  padding: 16px; margin: 20px 0; color: #e2e8f0;
}
.head { display: flex; align-items: baseline; gap: 12px; flex-wrap: wrap; margin-bottom: 10px; }
.title { font-weight: 700; color: #93c5fd; font-size: 15px; }
.sub { font-size: 12px; color: #94a3b8; }
.picks { display: flex; flex-wrap: wrap; gap: 6px; margin-bottom: 10px; align-items: center; }
.picks button { background: #0b1220; border: 1px solid #334155; color: #cbd5e1; border-radius: 9px; padding: 6px 10px; font-size: 12px; cursor: pointer; }
.picks button.on { background: #172554; border-color: #3b82f6; color: #bfdbfe; font-weight: 700; }
.jb-sep { width: 1px; height: 18px; background: #334155; }
svg { width: 100%; height: auto; display: block; border-radius: 12px; }
.jb-bg { fill: #0b1220; }
.jb-panel { fill: #0f172a; stroke: #334155; stroke-width: 1.4; }
.jb-text { fill: #e2e8f0; }
.jb-accent { fill: #fbbf24; }
.jb-line { stroke: #334155; stroke-width: 1.2; }
.jb-level { fill: #111c33; stroke: #334155; stroke-width: 1.4; cursor: pointer; }
.jb-level.on { fill: #172554; stroke: #3b82f6; stroke-width: 2.4; }
.jb-membrane { fill: #12243a; stroke: #38bdf8; stroke-width: 3.5; }
.jb-cyto { fill: #12243a; }
.jb-nucleus { fill: #312e81; stroke: #a78bfa; stroke-width: 2.5; }
.jb-tissue { cursor: pointer; }
.jb-quote { fill: #111c33; stroke: #334155; stroke-width: 1.2; }
.jb-tissue.on .jb-quote { fill: #172554; stroke: #3b82f6; stroke-width: 2.4; }
.jb-cell-block { fill: #14532d; stroke: #4ade80; stroke-width: 1.5; }
.jb-muscle { fill: #422006; stroke: #fb923c; stroke-width: 1.5; }
.jb-nerve { fill: #312e81; stroke: #a78bfa; stroke-width: 1.5; }
.jb-nerve-line { fill: none; stroke: #a78bfa; stroke-width: 2; }
.jb-fiber { fill: none; stroke: #7dd3fc; stroke-width: 2.5; }
.jb-organ { fill: #3f1d38; stroke: #f472b6; stroke-width: 2.5; }
.jb-organ-line { fill: none; stroke: #f9a8d4; stroke-width: 2; }
.jb-arrow { fill: none; stroke: #fbbf24; stroke-width: 2; }
.jb-leader { stroke: #64748b; stroke-width: 1.2; }
.jb-body { fill: #1e3a5f; stroke: #60a5fa; stroke-width: 2.5; }
.jb-body-line { fill: none; stroke: #60a5fa; stroke-width: 9; stroke-linecap: round; }
.jb-note-svg { fill: #fbbf24; }
.lc-progress { height: 6px; background: #0b1220; border: 1px solid #334155; border-radius: 999px; overflow: hidden; margin-top: 10px; }
.lc-progress i { display: block; height: 100%; background: #3b82f6; }
.controls { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; margin-top: 8px; }
.jb-chip { background: #0b1220; border: 1px solid #334155; color: #cbd5e1; border-radius: 9px; padding: 6px 12px; font-size: 12px; cursor: pointer; }
.jb-chip.static { cursor: default; font-size: 10.5px; padding: 2px 8px; color: #7dd3fc; border-color: #0e7490; background: #0e2a3a; }
.jb-readout { font-size: 11.5px; color: #94a3b8; }
.grid2 { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; margin-top: 10px; }
.jb-info { background: #0b1220; border: 1px solid #334155; border-radius: 12px; padding: 12px; }
.name-row { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; margin-bottom: 8px; }
.name-row b { color: #fbbf24; font-size: 13.5px; }
.jb-info p { margin: 7px 0 0; font-size: 12px; color: #cbd5e1; line-height: 1.75; }
.jb-note { margin: 8px 0 0; font-size: 11.5px; color: #fde68a; background: #422006; border: 1px solid #92400e; border-radius: 9px; padding: 8px 10px; line-height: 1.7; }
@media (max-width: 720px) { .grid2 { grid-template-columns: 1fr; } }
</style>
