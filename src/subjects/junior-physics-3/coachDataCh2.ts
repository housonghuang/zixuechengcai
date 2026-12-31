import type { CoachTab } from './anim/coachKit'
import { svg, BG } from './anim/coachKit'

export const coachCh2: Record<string, CoachTab[]> = {
  'p8-sound-produce': [
    {
      key: 'p8-sound-produce-t1',
      label: '例 1 · 声音的产生',
      panel: {
        title: '例 1（声音的产生与转换法）',
        quizTitle: '如图所示，把正在发声的音叉轻轻插入水中，会看到水花四溅；用手按住音叉，发声停止。下列分析正确的是（　　）',
        options: [
          { key: 'A', text: '音叉发声是因为音叉在振动，振动停止，发声停止' },
          { key: 'B', text: '音叉发声是因为音叉的温度升高' },
          { key: 'C', text: '只要音叉在振动，人一定能听到声音' },
          { key: 'D', text: '水花四溅说明声音可以在真空中传播' }
        ],
        answer: 'A',
        wrongTip: '声音由物体振动产生，振动停止，发声停止；水花四溅是把音叉的微小振动转换放大，不能说明真空传声。',
        rightTip: '音叉发声时在振动，插入水中激起水花；按住后振动停止，发声停止，选 A。',
        answerText: 'A（声音由振动产生，振动停止发声停止）',
        analysis: '声音是由物体振动产生的，音叉发声时音叉在振动，把振动的音叉插入水中看到水花四溅，说明发声的音叉在振动，A 正确；温度升高不是发声的原因，B 错误；物体振动发声后还需要介质传播、频率在人耳听觉范围内且响度足够大，人才能听到，C 错误；水花四溅是转换法显示振动，不能说明真空传声，D 错误。',
        steps: [
          '①明确声音由物体振动产生。',
          '②观察现象：音叉插入水中激起水花，说明音叉在振动。',
          '③按住音叉后发声停止，说明振动停止，发声停止。',
          '④水花四溅是转换法，不是真空传声的证据，选 A。'
        ],
        method: '声音产生类题目抓住两点：一是“发声体在振动”，二是“振动停止，发声停止”。难以直接观察的微小振动用乒乓球、水花、纸屑等转换放大，这就是转换法。',
        formula: '声音由物体振动产生；振动停止 → 发声停止',
        diagramLabel: '音叉插入水中激起水花：发声的音叉在振动',
        diagram: svg(`${BG}
          <rect x="210" y="132" width="220" height="66" rx="10" class="lc-blue" opacity="0.28" stroke="#60a5fa" stroke-width="2"/>
          <path d="M230 140 Q260 128 290 140 T350 140 T410 140" fill="none" class="lc-blue-s" stroke-width="2"/>
          <g class="lc-amber-s" stroke-width="5" fill="none">
            <line x1="320" y1="40" x2="320" y2="112"/>
            <path d="M320 112 L304 156 L304 170"/>
            <path d="M320 112 L336 156 L336 170"/>
          </g>
          <line x1="292" y1="72" x2="348" y2="72" class="lc-muted" stroke-width="3"/>
          <circle cx="260" cy="118" r="5" class="lc-blue-s"/>
          <circle cx="380" cy="108" r="4" class="lc-blue-s"/>
          <circle cx="400" cy="124" r="3.5" class="lc-blue-s"/>
          <text x="320" y="34" text-anchor="middle" font-size="13" class="lc-amber">音叉振动发声</text>
          <text x="440" y="166" font-size="12" class="lc-blue">水花四溅（转换法）</text>
          <text x="135" y="205" text-anchor="middle" font-size="12" class="lc-green">振动停止 → 发声停止</text>
          <line x1="270" y1="188" x2="390" y2="188" class="lc-green-s lc-arrow" stroke-width="2" marker-end="url(#p8-green)"/>`)
      }
    },
    {
      key: 'p8-sound-produce-t2',
      label: '例 2 · 介质与声速',
      panel: {
        title: '例 2（声音的传播与声速）',
        quizTitle: '关于声音的传播，下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '声音可以在固体、液体和气体中传播' },
          { key: 'B', text: '声音在真空中的传播速度最大' },
          { key: 'C', text: '一般情况下，声音在钢铁中的传播速度比在空气中快' },
          { key: 'D', text: '15 ℃ 空气中声速约为 340 m/s' }
        ],
        answer: 'ACD',
        multiple: true,
        wrongTip: '声音传播需要介质，真空不能传声；一般 v固 > v液 > v气，15 ℃ 空气中声速约 340 m/s。',
        rightTip: '固体、液体、气体都能传声，一般固体中声速最大，15 ℃ 空气声速约 340 m/s，选 ACD。',
        answerText: 'ACD（A、C、D 正确，B 错误）',
        analysis: '声音的传播需要介质，固体、液体、气体都能传声，A 正确；真空不能传声，不存在真空中的声速，B 错误；一般情况下声速满足 v固 > v液 > v气，钢铁中声速约为 5200 m/s，远大于空气中约 340 m/s，C 正确；15 ℃ 时声音在空气中的传播速度约为 340 m/s，D 正确。',
        steps: [
          '①判断介质：固体、液体、气体都能传声，真空不能传声。',
          '②比较声速：一般情况下 v固 > v液 > v气。',
          '③记准数值：15 ℃ 空气中声速约 340 m/s。',
          '④逐项判断：A、C、D 正确，B 错误。'
        ],
        method: '声速比较先看介质种类，再看温度；“真空不能传声”是绝对结论，不能说“真空中声速最大”。记住 15 ℃ 空气中 340 m/s，海水中约 1500 m/s，钢铁中约 5200 m/s。',
        formula: '一般 v固 > v液 > v气；15 ℃ 空气中 v声 ≈ 340 m/s',
        diagramLabel: '真空罩实验：抽出空气铃声变小，推理真空不能传声',
        diagram: svg(`${BG}
          <ellipse cx="220" cy="190" rx="95" ry="16" class="lc-panel" stroke-width="2"/>
          <path d="M135 190 L135 78 Q135 30 220 30 Q305 30 305 78 L305 190" fill="none" class="lc-blue-s" stroke-width="4"/>
          <rect x="196" y="108" width="48" height="52" rx="8" class="lc-amber" opacity="0.85"/>
          <path d="M220 108 Q236 82 220 62" fill="none" class="lc-amber-s" stroke-width="3"/>
          <circle cx="220" cy="54" r="8" class="lc-amber-s" opacity="0.7"/>
          <text x="220" y="142" text-anchor="middle" font-size="12" fill="#0b1220">铃</text>
          <path d="M330 90 Q360 70 380 96" fill="none" class="lc-muted lc-arrow" stroke-width="2" marker-end="url(#p8-axis)"/>
          <text x="440" y="84" text-anchor="middle" font-size="12" class="lc-muted">抽出空气</text>
          <text x="440" y="108" text-anchor="middle" font-size="12" class="lc-amber">铃声逐渐变小</text>
          <text x="440" y="150" text-anchor="middle" font-size="13" class="lc-green">实验 + 推理 → 真空不能传声</text>
          <text x="220" y="220" text-anchor="middle" font-size="12" class="lc-blue">15 ℃ 空气：v声 ≈ 340 m/s</text>`)
      }
    },
    {
      key: 'p8-sound-produce-t3',
      label: '例 3 · 回声测距',
      panel: {
        title: '例 3（回声测距）',
        quizTitle: '小明对着远处山崖大喊一声，经过 1.2 s 听到回声，声音在空气中的传播速度为 340 m/s，则小明到山崖的距离为____ m。',
        options: [
          { key: 'A', text: '204' },
          { key: 'B', text: '408' },
          { key: 'C', text: '102' },
          { key: 'D', text: '283' }
        ],
        answer: 'A',
        wrongTip: '回声是声音从人传到山崖再反射回来，总路程是人与山崖距离的 2 倍，必须用 s = vt/2。',
        rightTip: '2s = vt = 340 m/s × 1.2 s = 408 m，所以 s = 204 m，选 A。',
        answerText: 'A（204 m）',
        analysis: '声音从人传到山崖再返回人耳，通过的总路程为 2s。由 v = s/t 得 2s = vt = 340 m/s × 1.2 s = 408 m，所以人到山崖的距离 s = 408 m ÷ 2 = 204 m。若忘记除以 2 会误得 408 m；102 m 是把时间或路程错误折半，均不正确。',
        steps: [
          '①明确回声是往返过程，声音总路程为 2s。',
          '②计算声音通过的总路程：vt = 340 m/s × 1.2 s = 408 m。',
          '③由 2s = 408 m 得 s = 204 m。',
          '④结果带单位，选 A。'
        ],
        method: '回声测距三步：一画示意图确认往返；二算声音总路程 vt；三除以 2 得到距离。若题目给的是单程时间或告知回声与原声时间间隔，要先分清时间含义。',
        formula: 's = vt/2（t 为发声到听到回声的总时间）',
        diagramLabel: '回声测距：声音往返路程为 2s，s = vt/2',
        diagram: svg(`${BG}
          <rect x="0" y="176" width="640" height="54" fill="#1e293b" opacity="0.6"/>
          <path d="M470 176 L540 42 L610 176 Z" class="lc-panel" stroke="#94a3b8" stroke-width="3"/>
          <path d="M520 130 L540 78 L560 130" fill="none" class="lc-muted" stroke-width="2"/>
          <circle cx="105" cy="150" r="10" class="lc-amber"/>
          <line x1="105" y1="160" x2="105" y2="188" class="lc-amber-s" stroke-width="4"/>
          <line x1="92" y1="172" x2="118" y2="172" class="lc-amber-s" stroke-width="3"/>
          <path d="M130 120 L450 88" fill="none" class="lc-blue-s lc-arrow" stroke-width="2.5" marker-end="url(#p8-blue)"/>
          <path d="M450 104 L130 142" fill="none" class="lc-green-s lc-arrow" stroke-width="2.5" marker-end="url(#p8-green)"/>
          <text x="285" y="88" text-anchor="middle" font-size="12" class="lc-blue">去：声音传到山崖</text>
          <text x="285" y="128" text-anchor="middle" font-size="12" class="lc-green">回：反射回人耳</text>
          <line x1="110" y1="196" x2="470" y2="196" class="lc-amber-s lc-dash" stroke-dasharray="6 4"/>
          <text x="290" y="216" text-anchor="middle" font-size="12" class="lc-amber">距离 s = ?</text>
          <text x="320" y="44" text-anchor="middle" font-size="13" class="lc-amber">t = 1.2 s，v声 = 340 m/s</text>
          <text x="320" y="66" text-anchor="middle" font-size="13" class="lc-green">2s = vt = 408 m → s = 204 m</text>`)
      }
    }
  ],
  'p8-sound-features': [
    {
      key: 'p8-sound-features-t1',
      label: '例 1 · 音调与频率',
      panel: {
        title: '例 1（钢尺实验：音调与频率）',
        quizTitle: '用相同的力拨动钢尺，使钢尺伸出桌边的长度逐渐变短，观察到钢尺振动变快，听到声音的音调变高。下列分析正确的是（　　）',
        options: [
          { key: 'A', text: '音调由频率决定，振动越快频率越高，音调越高' },
          { key: 'B', text: '音调由振幅决定，振幅越大音调越高' },
          { key: 'C', text: '音色由频率决定，频率越高音色越好' },
          { key: 'D', text: '钢尺伸出越短，振动越慢，音调越低' }
        ],
        answer: 'A',
        wrongTip: '音调由频率决定；振幅决定响度，材料和结构决定音色。钢尺伸出越短，振动越快，频率越高，音调越高。',
        rightTip: '伸出越短 → 振动越快 → 频率越高 → 音调越高，选 A。',
        answerText: 'A（音调由频率决定）',
        analysis: '音调指声音的高低，由发声体振动的频率决定，频率越高音调越高，A 正确；振幅决定响度，不影响音调，B 错误；音色由发声体的材料和结构决定，不由频率决定，C 错误；钢尺伸出桌边越短，振动越快，频率越高，音调越高，D 错误。本实验保持拨动力度相同、只改变伸出长度，用到了控制变量法。',
        steps: [
          '①明确实验研究的是音调与振动快慢的关系。',
          '②保持拨动力度相同，改变钢尺伸出桌边的长度。',
          '③观察到伸出越短，钢尺振动越快，频率越高。',
          '④听到音调越高，说明音调由频率决定，选 A。'
        ],
        method: '钢尺实验口诀：伸出越短，振动越快，频率越高，音调越高。探究音调时保持力度相同是控制变量；用“振动快慢”反映频率高低是转换思想。',
        formula: '频率 f = 振动次数 / 时间，单位 Hz；频率越高，音调越高',
        diagramLabel: '钢尺伸出桌面越短，振动越快，音调越高',
        diagram: svg(`${BG}
          <rect x="60" y="132" width="240" height="58" rx="6" class="lc-panel" stroke="#94a3b8" stroke-width="2"/>
          <text x="180" y="166" text-anchor="middle" font-size="13" class="lc-muted">桌面</text>
          <rect x="240" y="118" width="250" height="12" rx="4" class="lc-amber" opacity="0.9"/>
          <path d="M380 124 Q400 84 430 124 Q460 160 490 124" fill="none" class="lc-blue-s" stroke-width="3"/>
          <path d="M400 74 L456 42" fill="none" class="lc-green-s lc-arrow" stroke-width="2" marker-end="url(#p8-green)"/>
          <text x="470" y="40" font-size="12" class="lc-green">拨动方向</text>
          <line x1="380" y1="100" x2="490" y2="100" class="lc-muted lc-dash" stroke-dasharray="5 4"/>
          <text x="435" y="94" text-anchor="middle" font-size="11" class="lc-muted">平衡位置</text>
          <line x1="240" y1="150" x2="380" y2="150" class="lc-amber-s lc-dash" stroke-dasharray="5 4"/>
          <text x="310" y="170" text-anchor="middle" font-size="12" class="lc-amber">伸出长度 L</text>
          <text x="540" y="140" text-anchor="middle" font-size="12" class="lc-green">L 变短</text>
          <text x="540" y="162" text-anchor="middle" font-size="12" class="lc-green">振动变快</text>
          <text x="540" y="184" text-anchor="middle" font-size="12" class="lc-green">音调变高</text>
          <text x="120" y="212" font-size="12" class="lc-muted">控制变量：保持拨动力度相同</text>`)
      }
    },
    {
      key: 'p8-sound-features-t2',
      label: '例 2 · 响度与音色',
      panel: {
        title: '例 2（响度与音色）',
        quizTitle: '关于响度和音色，下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '响度与发声体的振幅有关，振幅越大响度越大' },
          { key: 'B', text: '响度还与距发声体的远近有关' },
          { key: 'C', text: '音色由发声体的材料和结构决定' },
          { key: 'D', text: '音调相同的两个声音，音色一定相同' }
        ],
        answer: 'ABC',
        multiple: true,
        wrongTip: '响度由振幅和距声源远近决定，音色由材料和结构决定；音调相同，音色不一定相同。',
        rightTip: '振幅越大响度越大，距声源越远响度越小，音色由材料和结构决定，选 ABC。',
        answerText: 'ABC（D 错误）',
        analysis: '响度指声音的强弱，由发声体振动的振幅决定，振幅越大响度越大，A 正确；响度还与距发声体的远近有关，距声源越远声音越分散，响度越小，B 正确；音色由发声体的材料和结构决定，C 正确；不同乐器可以发出音调相同的音，但材料和结构不同，音色不同，所以音调相同音色不一定相同，D 错误。',
        steps: [
          '①区分三个特性：音调看频率，响度看振幅和距离，音色看材料和结构。',
          '②判断 A：振幅越大，响度越大，正确。',
          '③判断 B：距声源越远，响度越小，正确。',
          '④判断 C 正确、D 错误，选 ABC。'
        ],
        method: '声音三特性对应关系：频率 → 音调；振幅、距离 → 响度；材料、结构 → 音色。做题时先圈出关键词“高低/大小/辨人辨乐器”，再对应决定因素。',
        formula: '响度 ← 振幅、距声源远近；音色 ← 材料、结构',
        diagramLabel: '同一音调、不同振幅与音色的波形对比',
        diagram: svg(`${BG}
          <line x1="60" y1="106" x2="600" y2="106" class="lc-axis" stroke-width="2"/>
          <line x1="60" y1="40" x2="60" y2="190" class="lc-axis" stroke-width="2"/>
          <text x="70" y="36" font-size="11" class="lc-muted">位移</text>
          <text x="600" y="126" text-anchor="end" font-size="11" class="lc-muted">时间</text>
          <path d="M80 106 Q110 46 140 106 T200 106 T260 106 T320 106 T380 106" fill="none" class="lc-blue-s" stroke-width="3"/>
          <path d="M80 106 Q110 70 140 106 T200 106 T260 106 T320 106 T380 106" fill="none" class="lc-green-s" stroke-width="3" stroke-dasharray="6 4"/>
          <path d="M400 106 L414 58 L428 154 L442 58 L456 154 L470 58 L484 154 L498 58 L512 154 L526 106 L590 106" fill="none" class="lc-amber-s" stroke-width="2.5"/>
          <text x="230" y="38" text-anchor="middle" font-size="12" class="lc-blue">振幅大 → 响度大（同音调）</text>
          <text x="230" y="182" text-anchor="middle" font-size="12" class="lc-green">振幅小 → 响度小（同音调）</text>
          <text x="495" y="38" text-anchor="middle" font-size="12" class="lc-amber">波形形状不同 → 音色不同</text>`)
      }
    },
    {
      key: 'p8-sound-features-t3',
      label: '例 3 · 敲瓶与吹瓶',
      panel: {
        title: '例 3（敲瓶与吹瓶的音调）',
        quizTitle: '用相同的力敲击装了不同水量的玻璃瓶，水量越多，敲击时音调越____（选填“高”或“低”）；用嘴贴着瓶口吹气，水量越多，音调越____（选填“高”或“低”）。',
        options: [
          { key: 'A', text: '低；高' },
          { key: 'B', text: '高；低' },
          { key: 'C', text: '低；低' },
          { key: 'D', text: '高；高' }
        ],
        answer: 'A',
        wrongTip: '先分清谁在振动：敲击时是瓶和水振动，水量越多振动越慢，音调越低；吹气时是空气柱振动，水量越多空气柱越短，振动越快，音调越高。',
        rightTip: '敲击：水多音调低；吹气：水多音调高，选 A（低；高）。',
        answerText: 'A（低；高）',
        analysis: '敲击玻璃瓶时，振动发声的主要是瓶子和瓶中的水。水量越多，振动部分的质量越大，振动越慢，频率越低，音调越低。用嘴贴瓶口吹气时，振动发声的是瓶内的空气柱。水量越多，空气柱越短，振动越快，频率越高，音调越高。因此敲击时水量越多音调越低，吹气时水量越多音调越高，选 A。',
        steps: [
          '①确定敲击时振动体是瓶和水：水越多，质量越大，振动越慢。',
          '②振动越慢频率越低，所以敲击时水多音调低。',
          '③确定吹气时振动体是空气柱：水越多，空气柱越短。',
          '④空气柱越短振动越快，所以吹气时水多音调高，选 A。'
        ],
        method: '敲瓶与吹瓶辨析口诀：敲瓶看水，水多音低；吹瓶看气，水多气短音高。核心是先找振动体，再判断振动快慢。',
        formula: '音调高低 ← 频率高低 ← 振动快慢',
        diagramLabel: '敲击瓶（瓶和水振动）与吹瓶口（空气柱振动）对比',
        diagram: svg(`${BG}
          <g>
            <path d="M150 70 L150 44 L178 44 L178 70 Q192 80 192 100 L192 172 Q192 184 180 184 L148 184 Q136 184 136 172 L136 100 Q136 80 150 70 Z" class="lc-panel" stroke="#60a5fa" stroke-width="3"/>
            <path d="M137 122 L191 122 L191 172 Q191 183 180 183 L148 183 Q137 183 137 172 Z" class="lc-blue" opacity="0.65"/>
            <line x1="96" y1="128" x2="126" y2="128" class="lc-amber-s lc-arrow" stroke-width="3" marker-end="url(#p8-amber)"/>
            <text x="80" y="120" text-anchor="middle" font-size="12" class="lc-amber">敲</text>
            <text x="164" y="208" text-anchor="middle" font-size="12" class="lc-blue">瓶和水振动</text>
            <text x="164" y="30" text-anchor="middle" font-size="12" class="lc-blue">水多 → 音调低</text>
          </g>
          <g>
            <path d="M430 70 L430 44 L458 44 L458 70 Q472 80 472 100 L472 172 Q472 184 460 184 L428 184 Q416 184 416 172 L416 100 Q416 80 430 70 Z" class="lc-panel" stroke="#34d399" stroke-width="3"/>
            <path d="M417 148 L471 148 L471 172 Q471 183 460 183 L428 183 Q417 183 417 172 Z" class="lc-green" opacity="0.7"/>
            <line x1="378" y1="50" x2="420" y2="58" class="lc-amber-s lc-arrow" stroke-width="3" marker-end="url(#p8-amber)"/>
            <text x="364" y="44" text-anchor="middle" font-size="12" class="lc-amber">吹</text>
            <text x="444" y="208" text-anchor="middle" font-size="12" class="lc-green">空气柱振动</text>
            <text x="444" y="30" text-anchor="middle" font-size="12" class="lc-green">水多 → 空气柱短 → 音调高</text>
          </g>
          <text x="320" y="120" text-anchor="middle" font-size="14" class="lc-amber">水量相同</text>
          <line x1="230" y1="60" x2="230" y2="180" class="lc-muted lc-dash" stroke-dasharray="5 4"/>
          <line x1="410" y1="60" x2="410" y2="180" class="lc-muted lc-dash" stroke-dasharray="5 4"/>`)
      }
    }
  ],
  'p8-sound-use': [
    {
      key: 'p8-sound-use-t1',
      label: '例 1 · 传递信息与能量',
      panel: {
        title: '例 1（声音传递信息还是能量）',
        quizTitle: '下列事例中，主要利用声音传递能量的是（　　）',
        options: [
          { key: 'A', text: '医生用听诊器听病人心跳' },
          { key: 'B', text: '蝙蝠利用超声波回声定位' },
          { key: 'C', text: '用超声波清洗眼镜上的污垢' },
          { key: 'D', text: '汽车倒车雷达探测车后障碍物' }
        ],
        answer: 'C',
        wrongTip: '判断标准：利用声音获取信息、判断位置或性质的是传递信息；利用声音的能量使污垢脱落、击碎物体的是传递能量。',
        rightTip: '超声波清洗眼镜是利用声能去除污垢，属于传递能量，选 C。',
        answerText: 'C（超声波清洗眼镜）',
        analysis: '医生用听诊器听心跳，是根据声音判断病情，属于声音传递信息，A 错误；蝙蝠回声定位是根据回声确定目标位置，属于传递信息，B 错误；超声波清洗眼镜是利用超声波的能量使污垢脱落，属于声音传递能量，C 正确；倒车雷达利用超声波回声探测障碍物位置，属于传递信息，D 错误。',
        steps: [
          '①通读选项，判断每个事例利用声音“得到信息”还是“改变物体”。',
          '②听诊、回声定位、倒车雷达都是获取信息。',
          '③超声波清洗是利用能量使污垢脱落，属于传递能量。',
          '④确定答案为 C。'
        ],
        method: '信息与能量辨析：问“知道了什么”是信息，问“改变了什么、清除了什么、击碎了什么”是能量。B 超、声呐、倒车雷达是信息；清洗、碎石、加湿、焊接是能量。',
        formula: '声音传递信息 / 声音传递能量',
        diagramLabel: '声音传递信息与传递能量的典型应用对比',
        diagram: svg(`${BG}
          <rect x="34" y="42" width="270" height="154" rx="12" class="lc-panel" stroke="#60a5fa" stroke-width="2"/>
          <rect x="336" y="42" width="270" height="154" rx="12" class="lc-panel" stroke="#34d399" stroke-width="2"/>
          <text x="169" y="70" text-anchor="middle" font-size="14" class="lc-blue">传递信息</text>
          <text x="471" y="70" text-anchor="middle" font-size="14" class="lc-green">传递能量</text>
          <circle cx="84" cy="106" r="11" class="lc-blue" opacity="0.8"/>
          <path d="M84 96 Q100 82 116 82" fill="none" class="lc-blue-s" stroke-width="2"/>
          <text x="135" y="110" font-size="12" class="lc-text">B 超、听诊器</text>
          <path d="M76 150 L90 132 L104 150" fill="none" class="lc-blue-s" stroke-width="2"/>
          <text x="122" y="148" font-size="12" class="lc-text">声呐、倒车雷达</text>
          <path d="M76 180 Q94 168 112 180" fill="none" class="lc-blue-s" stroke-width="2"/>
          <text x="134" y="182" font-size="12" class="lc-text">蝙蝠回声定位、次声监测</text>
          <g class="lc-green-s" stroke-width="2.5" fill="none">
            <path d="M376 92 l14 20 l-14 20"/>
            <path d="M392 92 l14 20 l-14 20"/>
          </g>
          <text x="444" y="112" font-size="12" class="lc-text">超声波清洗眼镜</text>
          <g class="lc-green-s" stroke-width="2.5" fill="none">
            <circle cx="390" cy="152" r="8"/>
            <path d="M406 140 l-8 12 l12 6"/>
          </g>
          <text x="448" y="156" font-size="12" class="lc-text">碎石、加湿器、焊接</text>
          <text x="471" y="184" text-anchor="middle" font-size="11" class="lc-muted">利用声波的能量改变物体</text>`)
      }
    },
    {
      key: 'p8-sound-use-t2',
      label: '例 2 · 超声波与次声波',
      panel: {
        title: '例 2（超声波与次声波）',
        quizTitle: '关于超声波和次声波，下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '人耳听不到超声波，是因为其频率高于 20000 Hz' },
          { key: 'B', text: '人耳听不到次声波，是因为其频率低于 20 Hz' },
          { key: 'C', text: '超声波清洗、碎石主要利用超声波传递能量' },
          { key: 'D', text: '次声波在空气中传播速度比超声波大得多' }
        ],
        answer: 'ABC',
        multiple: true,
        wrongTip: '人耳听觉范围约 20～20000 Hz，超声波高于 20000 Hz，次声波低于 20 Hz；同种介质中超声波与次声波传播速度相同。',
        rightTip: 'A、B 的频率范围判断正确，C 的利用类型正确；同种介质中声速相同，D 错误，选 ABC。',
        answerText: 'ABC（D 错误）',
        analysis: '人耳能听到的声音频率范围大约是 20 Hz～20000 Hz，频率高于 20000 Hz 的超声波和低于 20 Hz 的次声波人耳都听不到，A、B 正确；超声波清洗、碎石都是利用超声波的能量，属于传递能量，C 正确；声音传播速度由介质种类和温度决定，在同一介质、相同温度下超声波与次声波传播速度相同，D 错误。',
        steps: [
          '①回忆人耳听觉范围：20 Hz～20000 Hz。',
          '②超声波 > 20000 Hz，次声波 < 20 Hz，A、B 正确。',
          '③清洗、碎石利用声能，属于传递能量，C 正确。',
          '④同种介质中声速相同，D 错误，选 ABC。'
        ],
        method: '超声波“高频、方向好、能量集中”，次声波“低频、传得远、易绕障碍”。记住声速只由介质和温度决定，与频率高低无关。',
        formula: '人耳听觉范围：20 Hz～20000 Hz',
        diagramLabel: '频率轴：次声波、可听声、超声波的分界',
        diagram: svg(`${BG}
          <line x1="50" y1="130" x2="590" y2="130" class="lc-axis" stroke-width="3"/>
          <g class="lc-muted" stroke-width="2">
            <line x1="150" y1="120" x2="150" y2="140"/>
            <line x1="300" y1="120" x2="300" y2="140"/>
            <line x1="450" y1="120" x2="450" y2="140"/>
            <line x1="520" y1="120" x2="520" y2="140"/>
          </g>
          <rect x="60" y="110" width="90" height="40" rx="8" class="lc-red" opacity="0.45"/>
          <rect x="150" y="110" width="370" height="40" rx="8" class="lc-blue" opacity="0.55"/>
          <rect x="520" y="110" width="70" height="40" rx="8" class="lc-purple" opacity="0.6"/>
          <text x="105" y="136" text-anchor="middle" font-size="13" fill="#fecaca">次声波</text>
          <text x="335" y="136" text-anchor="middle" font-size="13" fill="#dbeafe">可听声（人耳能听到）</text>
          <text x="555" y="136" text-anchor="middle" font-size="12" class="lc-text">超声波</text>
          <text x="150" y="170" text-anchor="middle" font-size="12" class="lc-red">20 Hz</text>
          <text x="520" y="170" text-anchor="middle" font-size="12" class="lc-purple">20000 Hz</text>
          <text x="105" y="84" text-anchor="middle" font-size="11" class="lc-muted">监测地震、台风</text>
          <text x="335" y="84" text-anchor="middle" font-size="11" class="lc-muted">语音、音乐、听诊</text>
          <text x="545" y="84" text-anchor="middle" font-size="11" class="lc-muted">B 超、清洗、碎石</text>
          <text x="320" y="204" text-anchor="middle" font-size="12" class="lc-green">同一介质、相同温度下，各频率声波波速相同</text>`)
      }
    },
    {
      key: 'p8-sound-use-t3',
      label: '例 3 · 声呐测距',
      panel: {
        title: '例 3（声呐测海底深度）',
        quizTitle: '某测量船向海底发射超声波，经过 3 s 收到回波，已知超声波在海水中传播速度为 1500 m/s，则该处海水深度为____ m。',
        options: [
          { key: 'A', text: '2250' },
          { key: 'B', text: '4500' },
          { key: 'C', text: '1125' },
          { key: 'D', text: '500' }
        ],
        answer: 'A',
        wrongTip: '声呐测深是往返过程：超声波从船到海底再返回，深度 h = vt/2，注意海水中声速取 1500 m/s。',
        rightTip: 'h = vt/2 = 1500 m/s × 3 s ÷ 2 = 2250 m，选 A。',
        answerText: 'A（2250 m）',
        analysis: '测量船向海底发射超声波，超声波从船到海底再反射回船，经过的总路程是海水深度的 2 倍。超声波通过的总路程 s总 = vt = 1500 m/s × 3 s = 4500 m，所以海水深度 h = s总/2 = 4500 m ÷ 2 = 2250 m。若忘记除以 2 会误得 4500 m；误用空气中声速 340 m/s 则会得到明显偏离实际的错误结果。',
        steps: [
          '①明确声呐测深是往返过程，深度 h = vt/2。',
          '②确定海水中超声波速度 v = 1500 m/s，时间 t = 3 s。',
          '③计算总路程 vt = 4500 m。',
          '④除以 2 得 h = 2250 m，选 A。'
        ],
        method: '测距通用式 s = vt/2：回声测山崖、声呐测海底、倒车雷达测障碍物都用它。关键区别是介质声速：空气约 340 m/s，海水约 1500 m/s，不能混用。',
        formula: 'h = vt/2（海水中 v声 ≈ 1500 m/s）',
        diagramLabel: '声呐测海底深度：超声波往返时间 3 s，深度 2250 m',
        diagram: svg(`${BG}
          <rect x="0" y="146" width="640" height="84" fill="#1e3a5f" opacity="0.55"/>
          <path d="M0 146 Q80 136 160 146 T320 146 T480 146 T640 146 L640 170 Q560 180 480 170 T320 170 T160 170 T0 170 Z" class="lc-blue" opacity="0.35"/>
          <path d="M70 122 L158 122 L146 152 L82 152 Z" class="lc-panel" stroke="#94a3b8" stroke-width="2.5"/>
          <rect x="96" y="102" width="36" height="20" rx="4" class="lc-amber" opacity="0.9"/>
          <line x1="114" y1="100" x2="114" y2="62" class="lc-amber-s" stroke-width="3"/>
          <path d="M114 62 Q140 48 160 62" fill="none" class="lc-amber-s" stroke-width="2"/>
          <path d="M170 166 L470 166" class="lc-green-s lc-dash" stroke-dasharray="7 5" stroke-width="2"/>
          <path d="M270 156 L270 70" fill="none" class="lc-blue-s lc-arrow" stroke-width="2.5" marker-end="url(#p8-blue)"/>
          <path d="M290 66 L290 156" fill="none" class="lc-green-s lc-arrow" stroke-width="2.5" marker-end="url(#p8-green)"/>
          <text x="330" y="96" font-size="12" class="lc-blue">发射超声波</text>
          <text x="330" y="124" font-size="12" class="lc-green">接收回波（t = 3 s）</text>
          <text x="520" y="196" text-anchor="middle" font-size="13" class="lc-green">h = 1500 × 3 ÷ 2 = 2250 m</text>
          <text x="520" y="42" text-anchor="middle" font-size="12" class="lc-amber">海水中 v声 = 1500 m/s</text>`)
      }
    }
  ],
  'p8-noise': [
    {
      key: 'p8-noise-t1',
      label: '例 1 · 噪声的来源与等级',
      panel: {
        title: '例 1（噪声的定义与分贝）',
        quizTitle: '关于噪声，下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '从物理角度看，噪声是发声体做无规则振动时发出的声音' },
          { key: 'B', text: '从环保角度看，乐音在任何情况下都不会成为噪声' },
          { key: 'C', text: '声音强弱等级的单位是 Hz' },
          { key: 'D', text: '0 dB 表示没有声音' }
        ],
        answer: 'A',
        wrongTip: '噪声有物理和环保两个角度；分贝（dB）是声音强弱等级单位；0 dB 是人刚能听到的最微弱声音，不是没有声音。',
        rightTip: '物理角度噪声由无规则振动产生，A 正确；B、C、D 均错误。',
        answerText: 'A（噪声是发声体做无规则振动发出的声音）',
        analysis: '从物理角度看，噪声是发声体做无规则振动时发出的声音，A 正确；从环保角度看，凡是妨碍人们正常休息、学习和工作的声音，以及对人们要听的声音产生干扰的声音都属于噪声，所以乐音在人们休息或学习时也可能成为噪声，B 错误；声音强弱等级的单位是分贝（dB），Hz 是频率的单位，C 错误；0 dB 是人刚能听到的最微弱声音，不是没有声音，D 错误。',
        steps: [
          '①回忆噪声的两种定义：物理角度看振动是否规则，环保角度看是否干扰他人。',
          '②判断 A 正确、B 错误。',
          '③区分单位：dB 表示强弱等级，Hz 表示频率，C 错误。',
          '④0 dB 不是无声，D 错误，选 A。'
        ],
        method: '噪声概念题注意“两个角度”：物理角度强调无规则振动，环保角度强调干扰休息、学习和工作。记住单位：强弱等级用 dB，频率用 Hz；0 dB 不是没有声音。',
        formula: '噪声强弱等级单位：分贝（dB）',
        diagramLabel: '规则波形（乐音）与无规则波形（噪声）对比',
        diagram: svg(`${BG}
          <line x1="50" y1="108" x2="600" y2="108" class="lc-axis" stroke-width="2"/>
          <text x="88" y="40" font-size="12" class="lc-blue">乐音：规则振动</text>
          <path d="M80 108 Q105 52 130 108 T180 108 T230 108 T280 108 T330 108" fill="none" class="lc-blue-s" stroke-width="3"/>
          <text x="88" y="152" font-size="12" class="lc-red">噪声：无规则振动</text>
          <path d="M80 180 L96 142 L108 190 L124 132 L140 176 L152 148 L170 196 L186 136 L202 182 L218 150 L236 188 L252 140 L270 176 L288 146 L306 190 L322 134 L340 184 L356 152 L372 192 L390 138 L408 178 L424 148 L442 186 L458 142 L476 190 L492 150 L510 182 L526 136 L544 188 L560 146 L578 178 L598 150" fill="none" class="lc-red-s" stroke-width="2.2"/>
          <line x1="356" y1="36" x2="356" y2="204" class="lc-muted lc-dash" stroke-dasharray="5 4"/>
          <text x="470" y="40" text-anchor="middle" font-size="12" class="lc-muted">示波器显示波形</text>`)
      }
    },
    {
      key: 'p8-noise-t2',
      label: '例 2 · 控制噪声的途径',
      panel: {
        title: '例 2（控制噪声的三条途径）',
        quizTitle: '下列控制噪声的措施中，对应途径正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '给摩托车安装消声器——在声源处控制噪声' },
          { key: 'B', text: '在高速公路两侧设置隔音墙——在传播过程中控制噪声' },
          { key: 'C', text: '工厂工人佩戴防噪声耳罩——在人耳处控制噪声' },
          { key: 'D', text: '在教室安装噪声监测仪——可以消除教室噪声' }
        ],
        answer: 'ABC',
        multiple: true,
        wrongTip: '控制噪声有三条途径：声源处、传播过程中、人耳处。噪声监测仪只能显示分贝数，不能消除或减弱噪声。',
        rightTip: '消声器属于声源处，隔音墙属于传播过程中，耳罩属于人耳处；监测仪不能消声，选 ABC。',
        answerText: 'ABC（D 错误）',
        analysis: '给摩托车安装消声器是在发声处减弱噪声，属于在声源处控制噪声，A 正确；在高速公路两侧设置隔音墙是在声音传播路径上阻断噪声，属于在传播过程中控制噪声，B 正确；工人佩戴防噪声耳罩是防止噪声进入人耳，属于在人耳处控制噪声，C 正确；噪声监测仪只能显示噪声的分贝数，不能消除或减弱噪声，D 错误。',
        steps: [
          '①看措施作用位置：发声体、传播路径还是人耳。',
          '②消声器作用在摩托车发声处，属于声源处，A 正确。',
          '③隔音墙阻隔传播路径，属于传播过程中，B 正确；耳罩属于人耳处，C 正确。',
          '④监测仪不能减弱噪声，D 错误，选 ABC。'
        ],
        method: '控制噪声途径判断口诀：消声器、禁鸣笛、加减振 → 声源处；隔音墙、植树、关门窗 → 传播过程中；耳塞、耳罩、头盔 → 人耳处。监测仪只监测，不减弱。',
        formula: '控制噪声：声源处 → 传播过程中 → 人耳处',
        diagramLabel: '控制噪声的三条途径示意：声源、传播路径、人耳',
        diagram: svg(`${BG}
          <circle cx="95" cy="116" r="30" class="lc-red" opacity="0.75"/>
          <path d="M80 110 L110 118 M78 124 L112 120" class="lc-muted" stroke-width="2"/>
          <text x="95" y="172" text-anchor="middle" font-size="12" class="lc-red">声源处</text>
          <text x="95" y="192" text-anchor="middle" font-size="11" class="lc-muted">消声器、禁鸣笛</text>
          <rect x="228" y="66" width="26" height="100" rx="5" class="lc-amber" opacity="0.75"/>
          <text x="241" y="186" text-anchor="middle" font-size="11" class="lc-muted">隔音墙</text>
          <path d="M132 116 Q180 86 222 116 M132 116 Q180 136 222 116" fill="none" class="lc-blue-s" stroke-width="2"/>
          <path d="M262 116 Q320 86 380 116 Q440 146 510 116" fill="none" class="lc-blue-s lc-arrow" stroke-width="2.5" marker-end="url(#p8-blue)"/>
          <text x="392" y="70" text-anchor="middle" font-size="12" class="lc-amber">传播过程中：隔音墙、植树、关门窗</text>
          <circle cx="545" cy="116" r="24" class="lc-green" opacity="0.7"/>
          <path d="M533 102 Q520 116 533 130" fill="none" class="lc-panel" stroke="#0b1220" stroke-width="5"/>
          <path d="M557 102 Q570 116 557 130" fill="none" class="lc-panel" stroke="#0b1220" stroke-width="5"/>
          <text x="545" y="172" text-anchor="middle" font-size="12" class="lc-green">人耳处</text>
          <text x="545" y="192" text-anchor="middle" font-size="11" class="lc-muted">耳塞、耳罩</text>
          <line x1="45" y1="42" x2="595" y2="42" class="lc-muted lc-dash" stroke-dasharray="5 4"/>
          <text x="320" y="34" text-anchor="middle" font-size="12" class="lc-green">噪声监测仪只能显示分贝数，不能消除噪声</text>`)
      }
    },
    {
      key: 'p8-noise-t3',
      label: '例 3 · 噪声综合判断',
      panel: {
        title: '例 3（噪声等级与控制途径）',
        quizTitle: '为了保证休息和睡眠，声音不能超过____ dB；在医院、学校附近禁止鸣笛，这是在____处控制噪声。',
        options: [
          { key: 'A', text: '50；声源' },
          { key: 'B', text: '70；声源' },
          { key: 'C', text: '50；人耳' },
          { key: 'D', text: '90；传播过程中' }
        ],
        answer: 'A',
        wrongTip: '休息和睡眠不超过 50 dB，工作学习不超过 70 dB，保护听力不超过 90 dB；禁止鸣笛是防止声源发声，属于在声源处控制噪声。',
        rightTip: '休息睡眠不超过 50 dB，禁止鸣笛在声源处控制，选 A。',
        answerText: 'A（50；声源）',
        analysis: '为了保证休息和睡眠，声音不能超过 50 dB；为了保证工作和学习，声音不能超过 70 dB；为了保护听力，声音不能超过 90 dB，所以第一空填 50。在医院、学校附近禁止鸣笛，是让发声体不发出噪声，属于在声源处控制噪声，第二空填“声源”。因此选 A（50；声源）。',
        steps: [
          '①区分三个等级：休息睡眠 50 dB，工作学习 70 dB，保护听力 90 dB。',
          '②第一空对应休息和睡眠，填 50。',
          '③禁止鸣笛作用于发声的汽车喇叭，防止噪声产生。',
          '④属于在声源处控制噪声，第二空填“声源”，选 A。'
        ],
        method: '噪声等级记忆：休息睡眠 50 dB，工作学习 70 dB，保护听力 90 dB；0 dB 是刚能听到的最微弱声音。控制途径看关键词：禁鸣、消声 → 声源；隔音、关窗、植树 → 传播；耳塞、耳罩 → 人耳。',
        formula: '休息 ≤ 50 dB；学习工作 ≤ 70 dB；保护听力 ≤ 90 dB',
        diagramLabel: '噪声等级标尺：50 dB、70 dB、90 dB 分界',
        diagram: svg(`${BG}
          <rect x="70" y="108" width="500" height="26" rx="13" class="lc-panel" stroke="#64748b" stroke-width="2"/>
          <rect x="70" y="108" width="120" height="26" rx="13" class="lc-green" opacity="0.55"/>
          <rect x="190" y="108" width="150" height="26" class="lc-amber" opacity="0.55"/>
          <rect x="340" y="108" width="120" height="26" class="lc-red" opacity="0.55"/>
          <rect x="460" y="108" width="110" height="26" rx="13" class="lc-red" opacity="0.85"/>
          <text x="70" y="94" text-anchor="middle" font-size="12" class="lc-muted">0 dB</text>
          <text x="190" y="94" text-anchor="middle" font-size="12" class="lc-green">50 dB</text>
          <text x="340" y="94" text-anchor="middle" font-size="12" class="lc-amber">70 dB</text>
          <text x="460" y="94" text-anchor="middle" font-size="12" class="lc-red">90 dB</text>
          <g font-size="11" text-anchor="middle">
            <text x="130" y="160" class="lc-green">安静舒适</text>
            <text x="130" y="178" class="lc-muted">休息睡眠 ≤ 50 dB</text>
            <text x="265" y="160" class="lc-amber">干扰学习工作</text>
            <text x="265" y="178" class="lc-muted">工作学习 ≤ 70 dB</text>
            <text x="400" y="160" class="lc-red">损伤听力</text>
            <text x="400" y="178" class="lc-muted">保护听力 ≤ 90 dB</text>
            <text x="520" y="160" class="lc-red">很强噪声</text>
          </g>
          <text x="320" y="210" text-anchor="middle" font-size="12" class="lc-green">禁止鸣笛 → 在声源处控制噪声</text>`)
      }
    }
  ],
  'p8-sound-topic': [
    {
      key: 'p8-sound-topic-t1',
      label: '例 1 · 波形图',
      panel: {
        title: '例 1（示波器波形图）',
        quizTitle: '用示波器观察甲、乙两种声音的波形，在相同时间内，甲显示 2 个完整波形，波峰偏离中线 3 格；乙显示 4 个完整波形，波峰偏离中线 1 格。下列说法正确的是（　　）',
        options: [
          { key: 'A', text: '甲的音调较高，响度较大' },
          { key: 'B', text: '甲的音调较低，响度较大' },
          { key: 'C', text: '乙的音调较低，响度较大' },
          { key: 'D', text: '甲、乙的音调和响度都相同' }
        ],
        answer: 'B',
        wrongTip: '相同时间内完整波形个数越多，频率越高，音调越高；波峰偏离中线越远，振幅越大，响度越大。',
        rightTip: '甲波数少（2 个）频率低、音调低，振幅 3 格较大、响度大；乙相反，选 B。',
        answerText: 'B（甲的音调较低，响度较大）',
        analysis: '在相同时间内，甲有 2 个完整波形，乙有 4 个完整波形，说明乙的振动频率高于甲，乙的音调高、甲的音调低。甲的波峰偏离中线 3 格，乙偏离中线 1 格，说明甲的振幅大于乙，甲的响度大、乙的响度小。综合可知甲的音调较低、响度较大，B 正确；A、C、D 均错误。',
        steps: [
          '①看横轴时间相同，数完整波形个数：甲 2 个，乙 4 个。',
          '②波数越多频率越高，所以乙频率高、音调高，甲音调低。',
          '③看波峰偏离中线幅度：甲 3 格、乙 1 格，甲振幅大、响度大。',
          '④综合判断：甲音调低、响度大，选 B。'
        ],
        method: '波形图三步读法：一看时间是否相同；二数波数比频率（音调）；三看偏离中线幅度比振幅（响度）；若比较不同乐器还要看波形形状（音色）。',
        formula: '波数多 → 频率高 → 音调高；振幅大 → 响度大',
        diagramLabel: '相同时间内甲 2 个波、振幅 3 格；乙 4 个波、振幅 1 格',
        diagram: svg(`${BG}
          <line x1="60" y1="106" x2="600" y2="106" class="lc-axis" stroke-width="2"/>
          <line x1="60" y1="36" x2="60" y2="186" class="lc-axis" stroke-width="2"/>
          <text x="330" y="26" text-anchor="middle" font-size="12" class="lc-blue">甲：2 个波，振幅 3 格（音调低、响度大）</text>
          <path d="M90 106 Q150 40 210 106 T330 106 T450 106 T570 106" fill="none" class="lc-blue-s" stroke-width="3"/>
          <line x1="90" y1="106" x2="570" y2="106" class="lc-muted lc-dash" stroke-dasharray="4 4"/>
          <line x1="150" y1="106" x2="150" y2="46" class="lc-blue-s lc-arrow" stroke-width="1.8" marker-end="url(#p8-blue)"/>
          <text x="166" y="70" font-size="11" class="lc-blue">3 格</text>
          <line x1="60" y1="196" x2="620" y2="196" class="lc-axis" stroke-width="2"/>
          <text x="330" y="212" text-anchor="middle" font-size="12" class="lc-green">乙：4 个波，振幅 1 格（音调高、响度小）</text>
          <path d="M90 176 Q116 154 142 176 T194 176 T246 176 T298 176 T350 176" fill="none" class="lc-green-s" stroke-width="3"/>
          <line x1="116" y1="176" x2="116" y2="159" class="lc-green-s lc-arrow" stroke-width="1.8" marker-end="url(#p8-green)"/>
          <text x="470" y="170" font-size="12" class="lc-green">波数：乙 > 甲 → 频率高、音调高</text>`)
      }
    },
    {
      key: 'p8-sound-topic-t2',
      label: '例 2 · 真空罩与传声实验',
      panel: {
        title: '例 2（真空罩实验与实验推理法）',
        quizTitle: '关于探究声音传播条件的真空罩实验，下列说法正确的是（　　）（多选）',
        options: [
          { key: 'A', text: '实验时，随着罩内空气被抽出，听到的铃声逐渐变小' },
          { key: 'B', text: '根据实验现象可以推断：真空不能传声' },
          { key: 'C', text: '该实验在实验现象基础上进行科学推理，用到实验推理法' },
          { key: 'D', text: '实验中铃声变小是因为闹铃振动频率变低' }
        ],
        answer: 'ABC',
        multiple: true,
        wrongTip: '真空罩实验中，空气逐渐被抽出，传声介质减少，听到铃声变小，推理得出真空不能传声；闹铃振动频率不变。',
        rightTip: '铃声变小是介质减少，不是频率变低；由实验推理真空不能传声，选 ABC。',
        answerText: 'ABC（D 错误）',
        analysis: '把正在响铃的闹钟放在玻璃罩内，逐渐抽出罩内空气，传声介质越来越少，听到的铃声逐渐变小，A 正确；根据铃声随空气减少而变小的现象，可以推理得出真空不能传声，B 正确；实验中无法把空气完全抽成绝对真空，结论是在实验现象基础上经过科学推理得到的，这种方法叫实验推理法（理想实验法），C 正确；铃声变小是传播介质减少造成的，闹铃的振动频率并未改变，D 错误。',
        steps: [
          '①明确真空罩实验装置：闹钟、玻璃罩、抽气机。',
          '②抽气过程中空气减少，听到铃声逐渐变小，A 正确。',
          '③由“空气越少，声音越小”推理出真空不能传声，B、C 正确。',
          '④铃声变小与振动频率无关，D 错误，选 ABC。'
        ],
        method: '真空罩实验结论是“真空不能传声”，方法是“实验推理法”。注意区分：转换法是把微小振动放大显示；控制变量法是只改变一个因素；实验推理法是在实验基础上外推到理想情况。',
        formula: '实验现象 → 科学推理 → 真空不能传声',
        diagramLabel: '真空罩实验：抽气时铃声变小，推理真空不能传声',
        diagram: svg(`${BG}
          <rect x="64" y="188" width="250" height="14" rx="4" class="lc-panel" stroke="#64748b" stroke-width="2"/>
          <path d="M94 188 L94 74 Q94 28 189 28 Q284 28 284 74 L284 188" fill="none" class="lc-blue-s" stroke-width="4"/>
          <rect x="167" y="108" width="44" height="44" rx="7" class="lc-amber" opacity="0.85"/>
          <circle cx="189" cy="100" r="7" class="lc-amber-s"/>
          <path d="M189 128 Q203 106 189 88" fill="none" class="lc-amber-s" stroke-width="2"/>
          <text x="189" y="136" text-anchor="middle" font-size="11" fill="#0b1220">铃</text>
          <path d="M284 120 L352 120" class="lc-muted" stroke-width="3"/>
          <rect x="352" y="100" width="70" height="40" rx="8" class="lc-panel" stroke="#94a3b8" stroke-width="2"/>
          <circle cx="374" cy="120" r="12" fill="none" class="lc-muted" stroke-width="2"/>
          <path d="M374 108 L374 120 L384 126" fill="none" class="lc-muted" stroke-width="2"/>
          <text x="410" y="158" text-anchor="middle" font-size="11" class="lc-muted">抽气机</text>
          <path d="M300 86 Q340 66 380 86" fill="none" class="lc-blue-s lc-arrow" stroke-width="2" marker-end="url(#p8-blue)"/>
          <text x="480" y="76" text-anchor="middle" font-size="12" class="lc-blue">抽出空气 → 铃声变小</text>
          <text x="480" y="110" text-anchor="middle" font-size="12" class="lc-amber">空气进入 → 铃声变大</text>
          <text x="480" y="152" text-anchor="middle" font-size="13" class="lc-green">推理：真空不能传声</text>
          <text x="480" y="178" text-anchor="middle" font-size="11" class="lc-green">方法：实验推理法</text>
          <text x="189" y="220" text-anchor="middle" font-size="11" class="lc-muted">玻璃罩内的闹钟振动频率不变</text>`)
      }
    },
    {
      key: 'p8-sound-topic-t3',
      label: '例 3 · 回声测距与声速',
      panel: {
        title: '例 3（双回声测距）',
        quizTitle: '小明站在两山崖之间某处大喊一声，经过 1.5 s 听到较近山崖反射的回声，又经过 2.0 s 听到较远山崖反射的回声。已知 v声 = 340 m/s，则两山崖之间的距离为____ m。',
        options: [
          { key: 'A', text: '850' },
          { key: 'B', text: '595' },
          { key: 'C', text: '255' },
          { key: 'D', text: '1190' }
        ],
        answer: 'A',
        wrongTip: '第二次听到回声的总时间是 1.5 s + 2.0 s = 3.5 s，不是 2.0 s；每段距离都要用 s = vt/2，最后把两段距离相加。',
        rightTip: '近崖 s₁ = 340×1.5/2 = 255 m；远崖 s₂ = 340×3.5/2 = 595 m；总距离 255 + 595 = 850 m，选 A。',
        answerText: 'A（850 m）',
        analysis: '声音到较近山崖往返用时 t₁ = 1.5 s，距离 s₁ = vt₁/2 = 340 m/s × 1.5 s ÷ 2 = 255 m。声音到较远山崖往返用时 t₂ = 1.5 s + 2.0 s = 3.5 s，距离 s₂ = vt₂/2 = 340 m/s × 3.5 s ÷ 2 = 595 m。两山崖之间的距离 s = s₁ + s₂ = 255 m + 595 m = 850 m，A 正确。若误把 2.0 s 当作到远崖的往返时间，或漏掉近崖距离，都会得到错误结果。',
        steps: [
          '①画图：人站在两山崖之间，分别向两侧发声。',
          '②到近崖：t₁ = 1.5 s，s₁ = 340 × 1.5 ÷ 2 = 255 m。',
          '③到远崖：总时间 t₂ = 1.5 s + 2.0 s = 3.5 s，s₂ = 340 × 3.5 ÷ 2 = 595 m。',
          '④两山崖间距 s = s₁ + s₂ = 850 m，选 A。'
        ],
        method: '双回声问题先画示意图，明确每一段声音的往返时间；“又经过 2.0 s 听到”说明远崖回声总时间是两段时间之和。每次回声都用 s = vt/2 求距离，再根据位置关系相加。',
        formula: 's = s₁ + s₂ = v t₁/2 + v t₂/2',
        diagramLabel: '人在两山崖之间：近崖回声 1.5 s，远崖回声共 3.5 s',
        diagram: svg(`${BG}
          <path d="M40 188 L96 48 L152 188 Z" class="lc-panel" stroke="#94a3b8" stroke-width="3"/>
          <path d="M488 188 L544 48 L600 188 Z" class="lc-panel" stroke="#94a3b8" stroke-width="3"/>
          <rect x="0" y="176" width="640" height="54" fill="#1e293b" opacity="0.55"/>
          <circle cx="300" cy="144" r="9" class="lc-amber"/>
          <line x1="300" y1="153" x2="300" y2="184" class="lc-amber-s" stroke-width="4"/>
          <line x1="288" y1="166" x2="312" y2="166" class="lc-amber-s" stroke-width="3"/>
          <path d="M284 118 L154 92" fill="none" class="lc-blue-s lc-arrow" stroke-width="2.4" marker-end="url(#p8-blue)"/>
          <path d="M154 106 L284 132" fill="none" class="lc-green-s lc-arrow" stroke-width="2.4" marker-end="url(#p8-green)"/>
          <path d="M316 118 L486 92" fill="none" class="lc-blue-s lc-arrow" stroke-width="2.4" marker-end="url(#p8-blue)"/>
          <path d="M486 106 L316 132" fill="none" class="lc-green-s lc-arrow" stroke-width="2.4" marker-end="url(#p8-green)"/>
          <text x="212" y="76" text-anchor="middle" font-size="12" class="lc-blue">近崖：t₁ = 1.5 s</text>
          <text x="212" y="182" text-anchor="middle" font-size="12" class="lc-amber">s₁ = 255 m</text>
          <text x="410" y="76" text-anchor="middle" font-size="12" class="lc-blue">远崖：t₂ = 3.5 s</text>
          <text x="410" y="182" text-anchor="middle" font-size="12" class="lc-amber">s₂ = 595 m</text>
          <text x="320" y="36" text-anchor="middle" font-size="13" class="lc-green">两山崖间距 = 255 + 595 = 850 m</text>`)
      }
    },
    {
      key: 'p8-sound-topic-t4',
      label: '例 4 · 声速测量误差分析',
      panel: {
        title: '例 4（声速测量的误差分析）',
        quizTitle: '在“测量声音在空气中传播速度”的实验中，小明在 A 处敲击金属管，小华在相距 680 m 的 B 处看到小明敲击的动作时开始计时，听到声音时停止计时，测得时间为 2.0 s。若小华听到声音后经过一段时间才停止计时，则测得的声速与真实值相比（　　）',
        options: [
          { key: 'A', text: '偏大，因为测得的时间偏小' },
          { key: 'B', text: '偏小，因为测得的时间偏大' },
          { key: 'C', text: '不变，因为距离测量准确' },
          { key: 'D', text: '无法判断，因为没有多次测量' }
        ],
        answer: 'B',
        wrongTip: '误差分析先判断测量量偏大还是偏小：停表晚停 → 时间 t 偏大；路程 s 准确时，由 v = s/t 可知速度 v 偏小。',
        rightTip: '听到声音后延迟停表，t 偏大，v = s/t 偏小，选 B。',
        answerText: 'B（偏小，因为测得的时间偏大）',
        analysis: '实验中路程 s = 680 m 的测量是准确的。若小华听到声音后经过一段时间才停止计时，会使测得的时间 t 比声音实际传播时间偏大。根据 v = s/t，在路程 s 不变时，分母 t 偏大，算出的声速 v 就偏小，B 正确。实际测得声速 v = 680 m ÷ 2.0 s = 340 m/s，若存在延迟则真实声速应大于计算值。A、C、D 判断均错误。',
        steps: [
          '①明确原理：v = s/t，s = 680 m 准确。',
          '②分析计时：听到声音后延迟停表，t 测量值偏大。',
          '③由 v = s/t，s 不变、t 偏大，得 v 偏小。',
          '④判断选 B。'
        ],
        method: '实验误差分析通用思路：先找出哪个测量量偏大或偏小，再代入公式判断结果偏大还是偏小，不能只写“有误差”。本题：晚停表 → t 偏大 → v 偏小。',
        formula: 'v = s/t；s 一定时，t 偏大 → v 偏小',
        diagramLabel: '声速测量：看到敲击开始计时，听到声音停止计时',
        diagram: svg(`${BG}
          <rect x="0" y="170" width="640" height="60" fill="#1e293b" opacity="0.55"/>
          <line x1="70" y1="150" x2="560" y2="150" class="lc-amber-s lc-dash" stroke-dasharray="7 5" stroke-width="2"/>
          <text x="315" y="140" text-anchor="middle" font-size="12" class="lc-amber">距离 s = 680 m</text>
          <line x1="90" y1="156" x2="90" y2="92" class="lc-muted" stroke-width="3"/>
          <circle cx="90" cy="86" r="7" class="lc-amber"/>
          <path d="M104 76 Q122 86 104 96" fill="none" class="lc-amber-s" stroke-width="2"/>
          <text x="90" y="200" text-anchor="middle" font-size="12" class="lc-amber">A 处敲击金属管</text>
          <line x1="540" y1="156" x2="540" y2="104" class="lc-muted" stroke-width="3"/>
          <circle cx="540" cy="96" r="9" class="lc-blue"/>
          <text x="540" y="200" text-anchor="middle" font-size="12" class="lc-blue">B 处小华计时</text>
          <path d="M200 92 L450 92" fill="none" class="lc-blue-s lc-arrow" stroke-width="3" marker-end="url(#p8-blue)"/>
          <text x="320" y="76" text-anchor="middle" font-size="12" class="lc-blue">声速 v声 = ?（视线看到动作即开始计时）</text>
          <path d="M470 112 Q502 112 502 86" fill="none" class="lc-green-s" stroke-width="2"/>
          <text x="568" y="74" text-anchor="middle" font-size="11" class="lc-muted">晚停表 → t 偏大</text>
          <line x1="80" y1="38" x2="200" y2="38" class="lc-blue-s" stroke-width="3"/>
          <text x="240" y="42" font-size="12" class="lc-blue">开始：看到敲击动作</text>
          <line x1="80" y1="58" x2="200" y2="58" class="lc-green-s" stroke-width="3"/>
          <text x="240" y="62" font-size="12" class="lc-green">停止：听到声音</text>
          <text x="315" y="218" text-anchor="middle" font-size="13" class="lc-red">t 偏大 → v = s/t 偏小</text>`)
      }
    }
  ]
}
