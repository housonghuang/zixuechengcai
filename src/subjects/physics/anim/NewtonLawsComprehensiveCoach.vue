<script setup lang="ts">
import { computed, onBeforeUnmount, reactive, ref, watch } from 'vue'
import PlaybackSpeedControl from '../../../core/components/PlaybackSpeedControl.vue'
import { scalePlaybackDelta, usePlaybackSpeed } from '../../../core/playback'

type Tab = 'image' | 'belt' | 'board' | 'linked' | 'am' | 'iso' | 'stack' | 'incline'
const tab = ref<Tab>('image')
const { speed: playbackSpeed } = usePlaybackSpeed()

interface OptionItem {
  key: string
  text: string
}

function makeChoice(answer: string, multiple = false) {
  const correct = [...answer].sort().join('')
  const state = reactive({
    sel: [] as string[],
    checked: false,
    ok: false,
    pick(key: string) {
      if (multiple) {
        const i = state.sel.indexOf(key)
        if (i >= 0) state.sel.splice(i, 1)
        else state.sel.push(key)
      } else {
        state.sel = [key]
      }
      state.checked = false
      state.ok = [...state.sel].sort().join('') === correct
    },
    submit() {
      state.checked = true
      state.ok = [...state.sel].sort().join('') === correct
    }
  })
  return state
}

/* ================= 例 1：倾斜传送带 a-t / v-t 图像（2024 安徽卷） ================= */
const imgOptions: OptionItem[] = [
  { key: 'A', text: 'a-t 图：0~t₀ 为水平直线，t₀ 后仍保持该加速度不变' },
  { key: 'B', text: 'a-t 图：0~t₀ 为水平直线，t₀ 后逐渐减小到零' },
  { key: 'C', text: 'v-t 图：0~t₀ 为过原点的倾斜直线，t₀ 后为水平直线' },
  { key: 'D', text: 'v-t 图：0~t₀ 为向下弯曲的曲线，t₀ 后为水平直线' }
]
const imgC = makeChoice('C')
const IMG_MU = 0.8
const IMG_G = 10
const IMG_L = 9
const IMG_V = 2
const imgTheta = ref(37)
const imgGraph = ref<'v' | 'a'>('v')
const imgThetaRad = computed(() => (imgTheta.value * Math.PI) / 180)
const imgA1 = computed(
  () => IMG_G * (IMG_MU * Math.cos(imgThetaRad.value) - Math.sin(imgThetaRad.value))
)
const imgT0 = computed(() => IMG_V / imgA1.value)
const imgX1 = computed(() => (IMG_V * IMG_V) / (2 * imgA1.value))
const imgReaches = computed(() => imgX1.value < IMG_L - 1e-9)
const imgTEnd = computed(() => {
  if (imgReaches.value) return imgT0.value + (IMG_L - imgX1.value) / IMG_V
  return Math.sqrt((2 * IMG_L) / imgA1.value)
})
function imgXAt(t: number) {
  if (t >= imgTEnd.value) return IMG_L
  if (imgReaches.value && t > imgT0.value) {
    return imgX1.value + IMG_V * (t - imgT0.value)
  }
  return 0.5 * imgA1.value * t * t
}
function imgVAt(t: number) {
  if (imgReaches.value && t >= imgT0.value) return IMG_V
  return Math.min(IMG_V, imgA1.value * Math.max(0, t))
}
function imgAAt(t: number) {
  if (imgReaches.value && t >= imgT0.value) return 0
  return Math.max(0, imgA1.value)
}
const imgT = ref(0)
const imgPlaying = ref(false)
let imgRaf = 0
let imgLast = 0
const imgPosPx = computed(() => (imgXAt(imgT.value) / IMG_L) * 360)
const imgBeltMarks = computed(() => {
  const phase = (((imgT.value * IMG_V * (360 / IMG_L)) % 40) + 40) % 40
  const list: number[] = []
  for (let x = phase; x < 356; x += 40) list.push(x)
  return list
})
const imgTopX = computed(() => 70 + 360 * Math.cos(imgThetaRad.value))
const imgTopY = computed(() => 290 - 360 * Math.sin(imgThetaRad.value))
const imgWedge = computed(
  () => `M 70 290 L ${imgTopX.value.toFixed(1)} 290 L ${imgTopX.value.toFixed(1)} ${imgTopY.value.toFixed(1)} Z`
)
const imgGraphTMax = computed(() => Math.max(2, Math.ceil(imgTEnd.value)))
const imgGraphYMax = computed(() => {
  if (imgGraph.value === 'v') {
    const vmax = imgReaches.value ? IMG_V : imgA1.value * imgTEnd.value
    return Math.max(1, Math.ceil(vmax * 2) / 2)
  }
  return Math.max(0.5, Math.ceil(imgA1.value * 2) / 2)
})
function imgGX(t: number) {
  return 56 + (t / imgGraphTMax.value) * 540
}
function imgGY(val: number) {
  return 204 - (val / imgGraphYMax.value) * 164
}
const imgCurvePoints = computed(() => {
  const pts: Array<[number, number]> = []
  if (imgGraph.value === 'v') {
    pts.push([0, 0])
    if (imgReaches.value) {
      pts.push([imgT0.value, IMG_V], [imgTEnd.value, IMG_V])
    } else {
      pts.push([imgTEnd.value, imgA1.value * imgTEnd.value])
    }
  } else if (imgReaches.value) {
    pts.push([0, imgA1.value], [imgT0.value, imgA1.value], [imgT0.value, 0], [imgTEnd.value, 0])
  } else {
    pts.push([0, imgA1.value], [imgTEnd.value, imgA1.value])
  }
  return pts.map(([t, v]) => `${imgGX(t).toFixed(1)},${imgGY(v).toFixed(1)}`).join(' ')
})
const imgCurrVal = computed(() =>
  imgGraph.value === 'v' ? imgVAt(imgT.value) : imgAAt(imgT.value)
)
const imgAreaPath = computed(() => {
  if (imgGraph.value !== 'v' || imgT.value <= 0) return ''
  const n = 36
  const pts: string[] = []
  for (let i = 0; i <= n; i++) {
    const tt = (imgT.value * i) / n
    pts.push(`${imgGX(tt).toFixed(1)} ${imgGY(imgVAt(tt)).toFixed(1)}`)
  }
  return `M ${imgGX(0).toFixed(1)} ${imgGY(0).toFixed(1)} L ${pts.join(' L ')} L ${imgGX(
    imgT.value
  ).toFixed(1)} ${imgGY(0).toFixed(1)} Z`
})
const imgT0X = computed(() => (imgReaches.value ? imgGX(imgT0.value) : null))
function stopImg() {
  imgPlaying.value = false
  if (imgRaf) cancelAnimationFrame(imgRaf)
  imgRaf = 0
  imgLast = 0
}
function imgReset() {
  stopImg()
  imgT.value = 0
}
function imgTick(now: number) {
  if (!imgPlaying.value) return
  if (!imgLast) imgLast = now
  const dt = Math.min(0.06, (now - imgLast) / 1000)
  imgLast = now
  imgT.value = Math.min(
    imgTEnd.value,
    imgT.value + scalePlaybackDelta(dt * 0.85, playbackSpeed.value)
  )
  if (imgT.value >= imgTEnd.value - 1e-6) {
    imgT.value = imgTEnd.value
    stopImg()
    return
  }
  imgRaf = requestAnimationFrame(imgTick)
}
function imgToggle() {
  if (imgPlaying.value) {
    stopImg()
    return
  }
  if (imgT.value >= imgTEnd.value - 1e-6) imgT.value = 0
  imgPlaying.value = true
  imgLast = 0
  imgRaf = requestAnimationFrame(imgTick)
}
watch(imgTheta, () => {
  stopImg()
  imgT.value = 0
})

/* ================= 例 2：水平传送带（典例 2） ================= */
const BELT_V = 4
const BELT_A = 1
const BELT_X1 = 8
const BELT_T1 = 4
const beltL = ref(4.5)
const beltOptions: OptionItem[] = [
  { key: 'A', text: '5 s' },
  { key: 'B', text: '6 s' },
  { key: 'C', text: '7 s' },
  { key: 'D', text: '8 s' }
]
const beltC = makeChoice('C')
const beltTEnd = computed(() =>
  beltL.value <= BELT_X1
    ? Math.sqrt((2 * beltL.value) / BELT_A)
    : BELT_T1 + (beltL.value - BELT_X1) / BELT_V
)
function beltVAt(t: number) {
  return Math.min(BELT_A * t, BELT_V)
}
function beltXAt(t: number) {
  if (t <= BELT_T1) return 0.5 * BELT_A * t * t
  return BELT_X1 + BELT_V * (t - BELT_T1)
}
const beltT = ref(0)
const beltPlaying = ref(false)
let beltRaf = 0
let beltLast = 0
const beltBlockX = computed(() => {
  const frac = Math.min(1, beltXAt(beltT.value) / beltL.value)
  return 100 + frac * 440 - 18
})
const beltMarks = computed(() => {
  const phase = (((beltT.value * BELT_V * (440 / beltL.value)) % 48) + 48) % 48
  const list: number[] = []
  for (let x = 104 + phase; x < 538; x += 48) list.push(x)
  return list
})
const beltPhase = computed(() => {
  if (beltT.value >= beltTEnd.value - 1e-3) return '到达右端'
  if (beltL.value <= BELT_X1) return '带不够长：全程匀加速，尚未与带共速'
  if (beltT.value < BELT_T1) return '先匀加速：a = μg = 1 m/s²'
  return '达到带速后：a = 0，随带匀速'
})
const beltGraphTMax = computed(() => Math.max(2, Math.ceil(beltTEnd.value)))
function beltGX(t: number) {
  return 56 + (t / beltGraphTMax.value) * 540
}
function beltGY(v: number) {
  return 204 - (v / 5) * 164
}
const beltCurvePoints = computed(() => {
  const pts: Array<[number, number]> = [[0, 0]]
  if (beltTEnd.value <= BELT_T1) {
    pts.push([beltTEnd.value, beltVAt(beltTEnd.value)])
  } else {
    pts.push([BELT_T1, BELT_V], [beltTEnd.value, BELT_V])
  }
  return pts.map(([t, v]) => `${beltGX(t).toFixed(1)},${beltGY(v).toFixed(1)}`).join(' ')
})
const beltAreaPath = computed(() => {
  if (beltT.value <= 0) return ''
  const n = 32
  const pts: string[] = []
  for (let i = 0; i <= n; i++) {
    const tt = (beltT.value * i) / n
    pts.push(`${beltGX(tt).toFixed(1)} ${beltGY(beltVAt(tt)).toFixed(1)}`)
  }
  return `M ${beltGX(0).toFixed(1)} ${beltGY(0).toFixed(1)} L ${pts.join(' L ')} L ${beltGX(
    beltT.value
  ).toFixed(1)} ${beltGY(0).toFixed(1)} Z`
})
function stopBelt() {
  beltPlaying.value = false
  if (beltRaf) cancelAnimationFrame(beltRaf)
  beltRaf = 0
  beltLast = 0
}
function beltReset() {
  stopBelt()
  beltT.value = 0
}
function beltTick(now: number) {
  if (!beltPlaying.value) return
  if (!beltLast) beltLast = now
  const dt = Math.min(0.06, (now - beltLast) / 1000)
  beltLast = now
  beltT.value = Math.min(
    beltTEnd.value,
    beltT.value + scalePlaybackDelta(dt * 0.9, playbackSpeed.value)
  )
  if (beltT.value >= beltTEnd.value - 1e-6) {
    beltT.value = beltTEnd.value
    stopBelt()
    return
  }
  beltRaf = requestAnimationFrame(beltTick)
}
function beltToggle() {
  if (beltPlaying.value) {
    stopBelt()
    return
  }
  if (beltT.value >= beltTEnd.value - 1e-6) beltT.value = 0
  beltPlaying.value = true
  beltLast = 0
  beltRaf = requestAnimationFrame(beltTick)
}
watch(beltL, () => {
  stopBelt()
  beltT.value = 0
})

/* ================= 例 3：滑块—木板 v-t 图像（2024 黑龙江卷） ================= */
const boardOptions: OptionItem[] = [
  { key: 'A', text: '小物块在 t = 3t₀ 时刻滑上木板' },
  { key: 'B', text: '小物块和木板间动摩擦因数为 2μ' },
  { key: 'C', text: '小物块与木板的质量比为 3 ∶ 4' },
  { key: 'D', text: 't = 4t₀ 之后小物块和木板一起做匀速运动' }
]
const boardC = makeChoice('ABD', true)
function boardVM(u: number) {
  return u <= 3 ? 0.5 * u : 4.5 - u
}
function boardXM(u: number) {
  if (u <= 3) return 0.25 * u * u
  const tau = u - 3
  return 2.25 + 1.5 * tau - 0.5 * tau * tau
}
function boardVB(u: number) {
  return -1.5 + 2 * (u - 3)
}
function boardRelX(u: number) {
  const tau = Math.max(0, u - 3)
  return 8.2 - 3 * tau + 1.5 * tau * tau
}
const boardT = ref(0)
const boardPlaying = ref(false)
let boardRaf = 0
let boardLast = 0
const boardPxLeft = computed(() => 70 + boardXM(boardT.value) * 36)
const boardBlockLeft = computed(() => boardPxLeft.value + boardRelX(boardT.value) * 36 - 17)
const boardPhase = computed(() => {
  if (boardT.value < 3) return '木板匀加速：a板 = ½μg；物块尚未滑上'
  if (boardT.value < 4) return '物块滑上：木板 a′ = −μg，物块 a物 = 2μg（向右为正）'
  return '共速 ½μgt₀（向右），之后整体匀速：a = 0'
})
function boardGX(u: number) {
  return 58 + (u / 4) * 540
}
function boardGY(v: number) {
  return 196 - (v / 1.8) * 160
}
const boardCurvePoints = computed(
  () =>
    `${boardGX(0)},${boardGY(0)} ${boardGX(3)},${boardGY(1.5)} ${boardGX(4)},${boardGY(0.5)}`
)
const boardAreaPath = computed(() => {
  const u = boardT.value
  if (u <= 0) return ''
  const n = 40
  const pts: string[] = []
  for (let i = 0; i <= n; i++) {
    const uu = (u * i) / n
    pts.push(`${boardGX(uu).toFixed(1)} ${boardGY(boardVM(uu)).toFixed(1)}`)
  }
  return `M ${boardGX(0).toFixed(1)} ${boardGY(0).toFixed(1)} L ${pts.join(' L ')} L ${boardGX(
    u
  ).toFixed(1)} ${boardGY(0).toFixed(1)} Z`
})
const boardCurrV = computed(() => boardVM(boardT.value))
function stopBoard() {
  boardPlaying.value = false
  if (boardRaf) cancelAnimationFrame(boardRaf)
  boardRaf = 0
  boardLast = 0
}
function boardReset() {
  stopBoard()
  boardT.value = 0
}
function boardTick(now: number) {
  if (!boardPlaying.value) return
  if (!boardLast) boardLast = now
  const dt = Math.min(0.06, (now - boardLast) / 1000)
  boardLast = now
  boardT.value = Math.min(4, boardT.value + scalePlaybackDelta(dt * 0.55, playbackSpeed.value))
  if (boardT.value >= 4 - 1e-6) {
    boardT.value = 4
    stopBoard()
    return
  }
  boardRaf = requestAnimationFrame(boardTick)
}
function boardToggle() {
  if (boardPlaying.value) {
    stopBoard()
    return
  }
  if (boardT.value >= 4 - 1e-6) boardT.value = 0
  boardPlaying.value = true
  boardLast = 0
  boardRaf = requestAnimationFrame(boardTick)
}

/* ================= 例 4：斜面弹簧连接体（典例 5） ================= */
const linkOptions: OptionItem[] = [
  { key: 'A', text: '两物块一起运动的加速度大小 a = F/(m₁ + m₂)' },
  { key: 'B', text: '弹簧的弹力大小 T = m₂F/(m₁ + m₂)' },
  { key: 'C', text: '若只增大 m₂，两物块一起向上匀加速运动时，它们的间距变大' },
  { key: 'D', text: '若只增大 θ，两物块一起向上匀加速运动时，它们的间距变大' }
]
const linkC = makeChoice('BC', true)
const LINK_F = 80
const LINK_G = 10
const LINK_K = 200
const LINK_T_END = 2
const linkM1 = ref(2)
const linkM2 = ref(3)
const linkTheta = ref(30)
const linkT = ref(0)
const linkPlaying = ref(false)
let linkRaf = 0
let linkLast = 0
const linkThetaRad = computed(() => (linkTheta.value * Math.PI) / 180)
const linkA = computed(
  () => LINK_F / (linkM1.value + linkM2.value) - LINK_G * Math.sin(linkThetaRad.value)
)
const linkTension = computed(() => (linkM2.value * LINK_F) / (linkM1.value + linkM2.value))
const linkExt = computed(() => linkTension.value / LINK_K)
const linkGap = computed(() => 34 + linkExt.value * 90)
const linkTopX = computed(() => 80 + 360 * Math.cos(linkThetaRad.value))
const linkTopY = computed(() => 290 - 360 * Math.sin(linkThetaRad.value))
const linkWedge = computed(
  () => `M 80 290 L ${linkTopX.value.toFixed(1)} 290 L ${linkTopX.value.toFixed(1)} ${linkTopY.value.toFixed(1)} Z`
)
const linkFrac = computed(() =>
  Math.min(0.14, 0.006 * 0.5 * Math.max(0, linkA.value) * linkT.value * linkT.value)
)
const linkQX = computed(() => 112 + linkFrac.value * 360)
const linkPX = computed(() => linkQX.value + 42 + linkGap.value)
const linkFEnd = computed(() => linkPX.value + 46 + 34)
const linkSpringPoints = computed(() => {
  const x0 = linkQX.value + 42
  const x1 = linkPX.value
  const gap = Math.max(2, x1 - x0)
  const n = Math.max(4, Math.round(gap / 7))
  const pts = [`${x0.toFixed(1)},-18`]
  for (let i = 1; i < n; i++) {
    const x = x0 + (gap * i) / n
    const y = i % 2 === 0 ? -12 : -24
    pts.push(`${x.toFixed(1)},${y}`)
  }
  pts.push(`${x1.toFixed(1)},-18`)
  return pts.join(' ')
})
const linkState = computed(() => {
  if (linkT.value >= LINK_T_END - 1e-3) return '到达演示终点：P、Q 间距保持不变，一起向上匀加速'
  return 'P、Q 一起沿斜面向上匀加速：a、T 均恒定，弹簧伸长量不变'
})
function stopLink() {
  linkPlaying.value = false
  if (linkRaf) cancelAnimationFrame(linkRaf)
  linkRaf = 0
  linkLast = 0
}
function linkReset() {
  stopLink()
  linkT.value = 0
}
function linkTick(now: number) {
  if (!linkPlaying.value) return
  if (!linkLast) linkLast = now
  const dt = Math.min(0.06, (now - linkLast) / 1000)
  linkLast = now
  linkT.value = Math.min(
    LINK_T_END,
    linkT.value + scalePlaybackDelta(dt * 0.8, playbackSpeed.value)
  )
  if (linkT.value >= LINK_T_END - 1e-6) {
    linkT.value = LINK_T_END
    stopLink()
    return
  }
  linkRaf = requestAnimationFrame(linkTick)
}
function linkToggle() {
  if (linkPlaying.value) {
    stopLink()
    return
  }
  if (linkT.value >= LINK_T_END - 1e-6) linkT.value = 0
  linkPlaying.value = true
  linkLast = 0
  linkRaf = requestAnimationFrame(linkTick)
}
function linkPreset() {
  linkM1.value = 2
  linkM2.value = 3
  linkTheta.value = 30
}
watch([linkM1, linkM2, linkTheta], () => {
  stopLink()
  linkT.value = 0
})

/* ================= 例 5：连接体 a-m 图像（2024 全国甲卷） ================= */
const amOptions: OptionItem[] = [
  { key: 'A', text: '过原点、斜率恒定的倾斜直线' },
  { key: 'B', text: '过原点、斜率逐渐增大并趋近 g 的曲线' },
  { key: 'C', text: '过原点、斜率逐渐减小并趋近 g 的曲线' },
  { key: 'D', text: '从 m 轴正半轴某点出发、斜率逐渐减小并趋近 g 的曲线' }
]
const amC = makeChoice('D')
const AM_G = 10
const AM_MMAX = 20
const AM_T_END = 1.5
const amM = ref(2)
const amMu = ref(0.3)
const amMh = ref(2)
const amT = ref(0)
const amPlaying = ref(false)
let amRaf = 0
let amLast = 0
const amM0 = computed(() => amMu.value * amM.value)
const amA = computed(() =>
  amMh.value > amM0.value
    ? ((amMh.value - amM0.value) * AM_G) / (amM.value + amMh.value)
    : 0
)
const amOffset = computed(() =>
  Math.min(62, 0.5 * Math.max(0, amA.value) * amT.value * amT.value * 8)
)
const amPX = computed(() => 100 + amOffset.value)
const amPanY = computed(() => 170 + amOffset.value)
const amPhase = computed(() => {
  if (amMh.value <= amM0.value) return 'm ≤ μM：P 保持静止，a = 0'
  if (amT.value >= AM_T_END - 1e-3) return '演示结束：P 加速向右、砝码加速向下，a 恒定'
  return 'P 加速向右、砝码加速向下：mg − μMg = (M + m)a'
})
function amGX(m: number) {
  return 62 + (m / AM_MMAX) * 540
}
function amGY(a: number) {
  return 205 - (a / 11) * 170
}
const amCurvePoints = computed(() => {
  const m0 = amM0.value
  const M = amM.value
  const aAt = (m: number) => ((m - m0) * AM_G) / (M + m)
  const pts: string[] = [`${amGX(m0).toFixed(1)},${amGY(0).toFixed(1)}`]
  const steps = 180
  for (let i = 1; i <= steps; i++) {
    const m = m0 + ((AM_MMAX - m0) * i) / steps
    pts.push(`${amGX(m).toFixed(1)},${amGY(aAt(m)).toFixed(1)}`)
  }
  return pts.join(' ')
})
const amStartX = computed(() => amGX(amM0.value))
const amGLY = amGY(AM_G)
function stopAm() {
  amPlaying.value = false
  if (amRaf) cancelAnimationFrame(amRaf)
  amRaf = 0
  amLast = 0
}
function amReset() {
  stopAm()
  amT.value = 0
}
function amTick(now: number) {
  if (!amPlaying.value) return
  if (!amLast) amLast = now
  const dt = Math.min(0.06, (now - amLast) / 1000)
  amLast = now
  amT.value = Math.min(AM_T_END, amT.value + scalePlaybackDelta(dt * 0.55, playbackSpeed.value))
  if (amT.value >= AM_T_END - 1e-6) {
    amT.value = AM_T_END
    stopAm()
    return
  }
  amRaf = requestAnimationFrame(amTick)
}
function amToggle() {
  if (amPlaying.value) {
    stopAm()
    return
  }
  if (amT.value >= AM_T_END - 1e-6) amT.value = 0
  amPlaying.value = true
  amLast = 0
  amRaf = requestAnimationFrame(amTick)
}
watch([amM, amMu, amMh], () => {
  stopAm()
  amT.value = 0
})

/* ================= 例 6：等时圆（2024 陕西渭南模拟） ================= */
const isoOptions: OptionItem[] = [
  { key: 'A', text: 't₁ = t₂' },
  { key: 'B', text: 't₁ < t₂' },
  { key: 'C', text: 't₁ > t₂' },
  { key: 'D', text: '无法比较 t₁、t₂ 的大小' }
]
const isoC = makeChoice('C')
const ISO_CX = 300
const ISO_CY = 190
const ISO_R = 100
const ISO_G = 9.8
const ISO_O = {
  x: ISO_CX + ISO_R * Math.cos((50 * Math.PI) / 180),
  y: ISO_CY - ISO_R * Math.sin((50 * Math.PI) / 180)
}
const ISO_B = {
  x: ISO_CX - ISO_R * Math.cos((50 * Math.PI) / 180),
  y: ISO_CY + ISO_R * Math.sin((50 * Math.PI) / 180)
}
const isoAngle = ref(200)
const isoShow = ref(true)
const isoA = computed(() => {
  const rad = (isoAngle.value * Math.PI) / 180
  return { x: ISO_CX + ISO_R * Math.cos(rad), y: ISO_CY - ISO_R * Math.sin(rad) }
})
const isoRc = computed(() => {
  const dx = ISO_B.x - ISO_O.x
  const dy = ISO_B.y - ISO_O.y
  return (dx * dx + dy * dy) / (2 * dy)
})
const isoCenterY = computed(() => ISO_O.y + isoRc.value)
const isoDashEndY = computed(() => ISO_O.y + 2 * isoRc.value + 4)
function isoTime(point: { x: number; y: number }) {
  const dx = point.x - ISO_O.x
  const dy = point.y - ISO_O.y
  const lenPx = Math.hypot(dx, dy)
  if (lenPx <= 0 || dy <= 0) return 0
  const lenM = lenPx / 100
  const cos = dy / lenPx
  return Math.sqrt((2 * lenM) / (ISO_G * cos))
}
const isoT1 = computed(() => isoTime(isoA.value))
const isoT2 = computed(() => isoTime(ISO_B))
const isoTMax = computed(() => Math.max(isoT1.value, isoT2.value) + 0.12)
const isoAPrime = computed(() => {
  const A = isoA.value
  const dx = A.x - ISO_O.x
  const dy = A.y - ISO_O.y
  const lenPx = Math.hypot(dx, dy)
  const s = (2 * isoRc.value * dy) / lenPx
  return { x: ISO_O.x + (dx * s) / lenPx, y: ISO_O.y + (dy * s) / lenPx }
})
const isoT = ref(0)
const isoPlaying = ref(false)
let isoRaf = 0
let isoLast = 0
function isoRingAt(t: number, point: { x: number; y: number }) {
  const dx = point.x - ISO_O.x
  const dy = point.y - ISO_O.y
  const lenPx = Math.hypot(dx, dy)
  const lenM = lenPx / 100
  const cos = dy / lenPx
  const s = Math.min(lenM, 0.5 * ISO_G * cos * t * t)
  const f = lenM > 0 ? s / lenM : 0
  return {
    x: ISO_O.x + dx * f,
    y: ISO_O.y + dy * f,
    arrived: s >= lenM - 1e-4
  }
}
const isoRingA = computed(() => isoRingAt(isoT.value, isoA.value))
const isoRingB = computed(() => isoRingAt(isoT.value, ISO_B))
function stopIso() {
  isoPlaying.value = false
  if (isoRaf) cancelAnimationFrame(isoRaf)
  isoRaf = 0
  isoLast = 0
}
function isoReset() {
  stopIso()
  isoT.value = 0
}
function isoTick(now: number) {
  if (!isoPlaying.value) return
  if (!isoLast) isoLast = now
  const dt = Math.min(0.06, (now - isoLast) / 1000)
  isoLast = now
  isoT.value = Math.min(
    isoTMax.value,
    isoT.value + scalePlaybackDelta(dt * 0.35, playbackSpeed.value)
  )
  if (isoT.value >= isoTMax.value - 1e-6) {
    isoT.value = isoTMax.value
    stopIso()
    return
  }
  isoRaf = requestAnimationFrame(isoTick)
}
function isoToggle() {
  if (isoPlaying.value) {
    stopIso()
    return
  }
  if (isoT.value >= isoTMax.value - 1e-6) isoT.value = 0
  isoPlaying.value = true
  isoLast = 0
  isoRaf = requestAnimationFrame(isoTick)
}
watch(isoAngle, () => {
  stopIso()
  isoT.value = 0
})

/* ================= 例 7：叠放滑块 A、B 的临界问题 ================= */
const stackOptions: OptionItem[] = [
  { key: 'A', text: '当 F < 2μmg 时，A、B 都相对地面静止' },
  { key: 'B', text: '当 F = 5/2 μmg 时，A 的加速度为 1/3 μg' },
  { key: 'C', text: '当 F > 3μmg 时，A 相对 B 滑动' },
  { key: 'D', text: '无论 F 为何值，B 的加速度不会超过 1/2 μg' }
]
const stackC = makeChoice('BCD', true)
const STACK_FMAX = 4.5
const STACK_T_END = 1.6
const STACK_EPS = 1e-6
const stackF = ref(2.5)
const stackT = ref(0)
const stackPlaying = ref(false)
let stackRaf = 0
let stackLast = 0
const stackAA = computed(() => {
  const f = stackF.value
  if (f <= 1.5) return 0
  if (f <= 3) return (f - 1.5) / 3
  return (f - 2) / 2
})
const stackAB = computed(() => {
  const f = stackF.value
  if (f <= 1.5) return 0
  if (f <= 3) return (f - 1.5) / 3
  return 0.5
})
// A、B 间摩擦力（单位 μmg）：静止时等于 F；一起加速时随 F 增大到 2μmg；滑动时为 2μmg
const stackFAB = computed(() => {
  const f = stackF.value
  if (f <= 1.5) return f
  if (f <= 3) return (f + 3) / 3
  return 2
})
// 地面对 B 的摩擦力（单位 μmg）：静止时等于 F；滑动后为最大静摩擦 1.5μmg
const stackFg = computed(() => Math.min(stackF.value, 1.5))
const stackStateText = computed(() => {
  const f = stackF.value
  if (f < 1.5 - 0.005) return `F < 1.5μmg：A、B 均相对地面静止（f_AB = F = ${f.toFixed(2)}μmg）`
  if (Math.abs(f - 1.5) <= 0.005)
    return 'F = 1.5μmg：地面静摩擦达到最大，整体刚要滑动（f_AB = 1.5μmg < 2μmg）'
  if (f < 3 - 0.005)
    return '1.5μmg < F < 3μmg：A、B 一起加速，无相对滑动（a < a_B,max = 0.5μg）'
  if (Math.abs(f - 3) <= 0.005)
    return 'F = 3μmg：A、B 间静摩擦达到最大 2μmg，B 的加速度达到上限 0.5μg（恰好不相对滑动）'
  return 'F > 3μmg：A 相对 B 向右滑动，B 的加速度保持 0.5μg'
})
const stackRegimeLabel = computed(() => {
  const f = stackF.value
  if (f < 1.5 - 0.005) return '静止'
  if (Math.abs(f - 1.5) <= 0.005) return '刚要滑动'
  if (f < 3 - 0.005) return '一起加速'
  if (Math.abs(f - 3) <= 0.005) return 'A-B 恰好不滑动'
  return 'A 相对 B 滑动'
})
// 视觉位移：取 a 的单位为 μg，1 单位加速度对应 80 px 的位移比例
const stackDispA = computed(() => 0.5 * stackAA.value * stackT.value * stackT.value * 80)
const stackDispB = computed(() => 0.5 * stackAB.value * stackT.value * stackT.value * 80)
const stackBX = computed(() => 130 + stackDispB.value)
const stackAX = computed(() => 190 + stackDispA.value)
const stackFArrowLen = computed(() => 22 + stackF.value * 12)
const stackGroundArrowLen = computed(() => 8 + stackFg.value * 18)
function stopStack() {
  stackPlaying.value = false
  if (stackRaf) cancelAnimationFrame(stackRaf)
  stackRaf = 0
  stackLast = 0
}
function stackReset() {
  stopStack()
  stackT.value = 0
}
function stackPreset(f: number) {
  stopStack()
  stackF.value = Math.max(0, Math.min(STACK_FMAX, f))
  stackT.value = 0
}
function stackTick(now: number) {
  if (!stackPlaying.value) return
  if (!stackLast) stackLast = now
  const dt = Math.min(0.06, (now - stackLast) / 1000)
  stackLast = now
  stackT.value = Math.min(
    STACK_T_END,
    stackT.value + scalePlaybackDelta(dt * 0.7, playbackSpeed.value)
  )
  if (stackT.value >= STACK_T_END - 1e-6) {
    stackT.value = STACK_T_END
    stopStack()
    return
  }
  stackRaf = requestAnimationFrame(stackTick)
}
function stackToggle() {
  if (stackPlaying.value) {
    stopStack()
    return
  }
  if (stackT.value >= STACK_T_END - 1e-6) stackT.value = 0
  stackPlaying.value = true
  stackLast = 0
  stackRaf = requestAnimationFrame(stackTick)
}
watch(stackF, () => {
  stopStack()
  stackT.value = 0
})

/* ================= 例 8：倾斜传送带顺/逆时针双向多过程 ================= */
const incOptions: OptionItem[] = [
  { key: 'A', text: '顺时针转动时，物体一直以 2 m/s² 的加速度匀加速下滑，到达底端用时 4 s' },
  {
    key: 'B',
    text: '逆时针转动时，物体先以 10 m/s² 加速到 10 m/s，再以 2 m/s² 继续加速，到达底端用时 2 s'
  },
  { key: 'C', text: '逆时针转动时，物体与传送带共速后随传送带一起匀速下滑，到达底端用时 2 s' },
  { key: 'D', text: '顺时针转动时，物体先加速到与传送带共速 10 m/s，之后随传送带匀速下滑' }
]
const incC = makeChoice('AB', true)
const INC_L = 16
const INC_V = 10
const INC_G = 10
const INC_SIN = 0.6
const INC_COS = 0.8
const INC_MU = 0.5
const INC_A_UPFRIC = INC_G * (INC_SIN - INC_MU * INC_COS) // 2 m/s²
const INC_A_DOWNFRIC = INC_G * (INC_SIN + INC_MU * INC_COS) // 10 m/s²
const incDir = ref<'cw' | 'ccw'>('cw')
const incHasSecond = computed(() => incDir.value === 'ccw')
const incA1 = computed(() => (incHasSecond.value ? INC_A_DOWNFRIC : INC_A_UPFRIC))
const incA2 = INC_A_UPFRIC
const incT1 = computed(() =>
  incHasSecond.value ? INC_V / incA1.value : Math.sqrt((2 * INC_L) / incA1.value)
)
const incX1 = computed(() =>
  incHasSecond.value ? 0.5 * incA1.value * incT1.value * incT1.value : INC_L
)
const incT2 = computed(() => {
  if (!incHasSecond.value) return 0
  const dx = INC_L - incX1.value
  return (-INC_V + Math.sqrt(INC_V * INC_V + 2 * incA2 * dx)) / incA2
})
const incTEnd = computed(() => incT1.value + incT2.value)
function incXAt(t: number) {
  const tt = Math.max(0, Math.min(t, incTEnd.value))
  if (!incHasSecond.value) return 0.5 * incA1.value * tt * tt
  if (tt <= incT1.value) return 0.5 * incA1.value * tt * tt
  const dt = tt - incT1.value
  return incX1.value + INC_V * dt + 0.5 * incA2 * dt * dt
}
function incVAt(t: number) {
  const tt = Math.max(0, Math.min(t, incTEnd.value))
  if (!incHasSecond.value) return incA1.value * tt
  if (tt <= incT1.value) return incA1.value * tt
  return INC_V + incA2 * (tt - incT1.value)
}
function incAAt(t: number) {
  if (!incHasSecond.value) return incA1.value
  return t < incT1.value - 1e-9 ? incA1.value : incA2
}
const incT = ref(0)
const incPlaying = ref(false)
let incRaf = 0
let incLast = 0
const incPosPx = computed(() => 360 - (incXAt(incT.value) / INC_L) * 360)
const incBeltMarks = computed(() => {
  const sign = incDir.value === 'cw' ? 1 : -1
  const raw = sign * incT.value * INC_V * (360 / INC_L)
  const phase = ((raw % 40) + 40) % 40
  const list: number[] = []
  for (let x = phase; x < 356; x += 40) list.push(x)
  return list
})
const incTopX = 70 + 360 * INC_COS
const incTopY = 290 - 360 * INC_SIN
const incWedge = `M 70 290 L ${incTopX.toFixed(1)} 290 L ${incTopX.toFixed(1)} ${incTopY.toFixed(1)} Z`
const incPhaseText = computed(() => {
  if (!incHasSecond.value) return '顺时针：带面向上 → 物体一直匀加速下滑，a = 2 m/s²'
  if (incT.value < incT1.value - 1e-9)
    return '逆时针阶段①：共速前，摩擦力沿斜面向下，a₁ = 10 m/s²'
  return '逆时针阶段②：共速后 μ < tanθ，摩擦力反向沿斜面向上，a₂ = 2 m/s²'
})
const INC_GRAPH_T = 4.5
const INC_GRAPH_V = 14
function incGX(t: number) {
  return 60 + (t / INC_GRAPH_T) * 545
}
function incGY(v: number) {
  return 210 - (v / INC_GRAPH_V) * 176
}
function incPt(t: number, v: number) {
  return `${incGX(t).toFixed(1)},${incGY(v).toFixed(1)}`
}
const incCwPoints = `${incPt(0, 0)} ${incPt(4, 8)}`
const incCcwPoints = `${incPt(0, 0)} ${incPt(1, 10)} ${incPt(2, 12)}`
function stopInc() {
  incPlaying.value = false
  if (incRaf) cancelAnimationFrame(incRaf)
  incRaf = 0
  incLast = 0
}
function incReset() {
  stopInc()
  incT.value = 0
}
function incTick(now: number) {
  if (!incPlaying.value) return
  if (!incLast) incLast = now
  const dt = Math.min(0.06, (now - incLast) / 1000)
  incLast = now
  incT.value = Math.min(
    incTEnd.value,
    incT.value + scalePlaybackDelta(dt * 0.8, playbackSpeed.value)
  )
  if (incT.value >= incTEnd.value - 1e-6) {
    incT.value = incTEnd.value
    stopInc()
    return
  }
  incRaf = requestAnimationFrame(incTick)
}
function incToggle() {
  if (incPlaying.value) {
    stopInc()
    return
  }
  if (incT.value >= incTEnd.value - 1e-6) incT.value = 0
  incPlaying.value = true
  incLast = 0
  incRaf = requestAnimationFrame(incTick)
}
watch(incDir, () => {
  stopInc()
  incT.value = 0
})

function stopAll() {
  stopImg()
  stopBelt()
  stopBoard()
  stopLink()
  stopAm()
  stopIso()
  stopStack()
  stopInc()
}
watch(tab, () => {
  stopAll()
})
onBeforeUnmount(() => {
  stopAll()
})
</script>

<template>
  <div class="player coach newton-laws">
    <div class="head">
      <span class="title">牛顿运动定律综合应用 · 例题精讲</span>
      <span class="sub">动力学图像、双向倾斜与水平传送带、滑块—木板、连接体、等时圆与叠放体：动画和分步解析</span>
    </div>

    <div class="tabs">
      <button :class="{ on: tab === 'image' }" @click="tab = 'image'">例 1 · 倾斜传送带图像</button>
      <button :class="{ on: tab === 'belt' }" @click="tab = 'belt'">例 2 · 水平传送带</button>
      <button :class="{ on: tab === 'board' }" @click="tab = 'board'">例 3 · 滑块—木板 v-t 图</button>
      <button :class="{ on: tab === 'linked' }" @click="tab = 'linked'">例 4 · 斜面弹簧连接体</button>
      <button :class="{ on: tab === 'am' }" @click="tab = 'am'">例 5 · 连接体 a-m 图像</button>
      <button :class="{ on: tab === 'iso' }" @click="tab = 'iso'">例 6 · 等时圆</button>
      <button :class="{ on: tab === 'stack' }" @click="tab = 'stack'">例 7 · 叠放滑块 A、B</button>
      <button :class="{ on: tab === 'incline' }" @click="tab = 'incline'">例 8 · 倾斜传送带双向</button>
    </div>

    <!-- ============ 例 1：倾斜传送带图像 ============ -->
    <template v-if="tab === 'image'">
      <div class="qbox">
        <div class="qtitle">
          <b>例 1（2024 安徽卷）</b>倾角为 θ 的传送带以恒定速率 v₀ 顺时针（沿斜面向上）转动。t = 0 时在传送带底端无初速度轻放一小物块，t₀ 时刻物块速度达到 v₀。不计空气阻力，则物块从底端运动到顶端过程中，a、v 随时间 t 变化的关系图线可能正确的是：
        </div>
        <div class="picks opts">
          <button
            v-for="o in imgOptions"
            :key="o.key"
            :class="{ on: imgC.sel.includes(o.key) }"
            @click="imgC.pick(o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button @click="imgC.submit">提交答案</button>
          <span v-if="imgC.checked" class="verdict" :class="imgC.ok ? 'ok' : 'bad'">
            {{ imgC.ok ? '回答正确：C' : '再想一想：注意共速后摩擦力与加速度的变化' }}
          </span>
        </div>
      </div>

      <svg viewBox="0 0 640 340" role="img" aria-label="倾斜传送带物块运动动画">
        <line x1="40" y1="290" x2="610" y2="290" class="nl-ground" stroke="#475569" stroke-width="2" />
        <path :d="imgWedge" class="nl-soft" fill="#1e293b" stroke="#334155" stroke-width="1.5" />
        <g :transform="`translate(70 290) rotate(${-imgTheta})`">
          <line x1="0" y1="0" x2="360" y2="0" class="nl-belt" stroke="#475569" stroke-width="18" stroke-linecap="round" />
          <line x1="0" y1="0" x2="360" y2="0" class="nl-belt-top" stroke="#94a3b8" stroke-width="2" />
          <line
            v-for="(mx, i) in imgBeltMarks"
            :key="i"
            :x1="mx"
            y1="-8"
            :x2="mx"
            y2="8"
            class="nl-belt-mark"
            stroke="#64748b"
            stroke-width="2"
          />
          <circle cx="0" cy="0" r="13" class="nl-pulley" fill="#334155" stroke="#94a3b8" stroke-width="2" />
          <circle cx="360" cy="0" r="13" class="nl-pulley" fill="#334155" stroke="#94a3b8" stroke-width="2" />
          <rect :x="imgPosPx - 17" y="-38" width="34" height="26" rx="5" class="nl-block" fill="#3b82f6" stroke="#bfdbfe" stroke-width="1.5" />
          <text :x="imgPosPx" y="-46" font-size="12" fill="#bfdbfe" text-anchor="middle">物块</text>
        </g>
        <text x="38" y="280" font-size="12" fill="#94a3b8" text-anchor="end">底端</text>
        <text :x="imgTopX + 12" :y="imgTopY - 8" font-size="12" fill="#94a3b8">顶端</text>
        <text x="48" y="318" font-size="12" fill="#94a3b8">倾角 θ = {{ imgTheta }}°；带速 v₀ = {{ IMG_V }} m/s；μ = {{ IMG_MU }}</text>
        <text x="600" y="36" font-size="12" fill="#94a3b8" text-anchor="end">
          {{ imgReaches ? '先加速后匀速' : '带不够长：全程加速' }}
        </text>
      </svg>

      <div class="readout">
        <span>t = {{ imgT.toFixed(2) }} s</span>
        <span>a = {{ imgAAt(imgT).toFixed(2) }} m/s²</span>
        <span>v = {{ imgVAt(imgT).toFixed(2) }} m/s</span>
        <span>位移 x = {{ imgXAt(imgT).toFixed(2) }} m</span>
        <span>t₀ = {{ imgT0.toFixed(2) }} s</span>
      </div>
      <div class="picks">
        <button @click="imgToggle">{{ imgPlaying ? '⏸ 暂停' : '▶ 播放' }}</button>
        <button @click="imgReset">↺ 重置</button>
        <PlaybackSpeedControl v-model="playbackSpeed" />
        <button :class="{ on: imgGraph === 'v' }" @click="imgGraph = 'v'">v-t 图</button>
        <button :class="{ on: imgGraph === 'a' }" @click="imgGraph = 'a'">a-t 图</button>
      </div>
      <div class="sliders">
        <label>
          <span>倾角 θ = {{ imgTheta }}°（μ = 0.8）</span>
          <input v-model.number="imgTheta" type="range" min="24" max="37" step="1" />
        </label>
      </div>

      <div class="formula">
        共速前：a₁ = g(μcosθ − sinθ)＞0；共速后：a = 0（μ ≥ tanθ），v 保持 v₀
      </div>
      <svg viewBox="0 0 640 240" role="img" aria-label="倾斜传送带速度或加速度随时间变化图像">
        <line x1="56" y1="204" x2="610" y2="204" class="nl-axis" stroke="#94a3b8" stroke-width="2" />
        <line x1="56" y1="204" x2="56" y2="28" class="nl-axis" stroke="#94a3b8" stroke-width="2" />
        <text x="634" y="222" font-size="11" fill="#94a3b8" text-anchor="end">t/s</text>
        <text x="44" y="30" font-size="11" fill="#94a3b8" text-anchor="end">{{ imgGraph === 'v' ? 'v' : 'a' }}</text>
        <text x="50" y="218" font-size="11" fill="#94a3b8" text-anchor="end">0</text>
        <text x="50" :y="imgGY(imgGraphYMax) + 4" font-size="11" fill="#94a3b8" text-anchor="end">{{ imgGraphYMax }}</text>
        <text :x="imgGX(imgGraphTMax)" y="222" font-size="11" fill="#94a3b8" text-anchor="middle">{{ imgGraphTMax }}</text>
        <line
          v-if="imgT0X !== null"
          :x1="imgT0X"
          y1="204"
          :x2="imgT0X"
          y2="40"
          class="nl-dash"
          stroke="#64748b"
          stroke-width="1.2"
          stroke-dasharray="4 4"
        />
        <text v-if="imgT0X !== null" :x="imgT0X + 6" y="30" font-size="11" fill="#fbbf24">t₀</text>
        <path v-if="imgAreaPath" :d="imgAreaPath" class="nl-area" fill="rgba(56,189,248,0.14)" />
        <polyline
          :points="imgCurvePoints"
          class="nl-curve"
          fill="none"
          stroke="#38bdf8"
          stroke-width="3"
          stroke-linejoin="round"
        />
        <line
          :x1="imgGX(imgT)"
          y1="204"
          :x2="imgGX(imgT)"
          :y2="imgGY(imgCurrVal)"
          class="nl-dash"
          stroke="#64748b"
          stroke-width="1"
          stroke-dasharray="3 3"
        />
        <circle :cx="imgGX(imgT)" :cy="imgGY(imgCurrVal)" r="5" class="nl-dot" fill="#fbbf24" stroke="#ffffff" stroke-width="1.5" />
      </svg>

      <div class="analysis-head">答案解析</div>
      <div class="row" :class="imgC.checked ? (imgC.ok ? 'ok' : 'bad') : ''">
        <b>答案</b>
        <span>C。</span>
      </div>
      <div class="row">
        <b>过程分析</b>
        <span>取物块为研究对象，先判断相对运动方向。0~t₀ 内：传送带以 v₀ 沿斜面向上匀速运动，物块从底端由静止释放，相对传送带沿斜面向下滑动，所受滑动摩擦力沿斜面向上。垂直斜面：N = mg cosθ；沿斜面：题设 μ &gt; tanθ，即 μmg cosθ &gt; mg sinθ，物块所受合力 μmg cosθ − mg sinθ 恒定且沿斜面向上，所以物块由静止开始做匀加速直线运动，加速度 a₁ = g(μcosθ − sinθ) 恒定，到 t₀ 时速度达到 v₀。t₀ 后物块与传送带共速：若随带一起匀速，静摩擦力需平衡重力沿斜面向下的分力，即 f = mg sinθ；因 μ &gt; tanθ，最大静摩擦力 μmg cosθ &gt; mg sinθ，能够提供该静摩擦力，所以此后 a = 0，物块随传送带以 v₀ 匀速运动。</span>
      </div>
      <div class="row">
        <b>图像判断</b>
        <span>由上述过程：0~t₀ 的 v-t 图为过原点的倾斜直线（斜率 a₁），t₀ 后为水平直线（v = v₀），C 正确；D 把 0~t₀ 画成曲线，错误。a-t 图 0~t₀ 为恒定 a₁ 的水平线，t₀ 后 a 突变为 0 并保持为零：A 说 t₀ 后仍保持原加速度，错误；B 说 t₀ 后逐渐减小到零，错误。答案 C。</span>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>图像题先定“轴、线、点、斜率、面积、截距”；传送带图像要抓住“共速”这个转折点，分别判断共速前后摩擦力的大小和方向。</span>
      </div>
    </template>

    <!-- ============ 例 2：水平传送带 ============ -->
    <template v-if="tab === 'belt'">
      <div class="qbox">
        <div class="qtitle">
          <b>例 2（水平传送带模型）</b>水平传送带以 v = 4 m/s 顺时针匀速转动，将质量 m = 1 kg 的物块无初速度轻放在左端，物块与带间动摩擦因数 μ = 0.1，g 取 10 m/s²。<br />
          （1）若带长 L = 4.5 m，物块经多长时间到达右端？<br />
          （2）若带长 L = 20 m，物块经多长时间到达右端？<br />
          <b>自测：</b>L = 20 m 时，物块到达右端的总时间为：
        </div>
        <div class="picks opts">
          <button
            v-for="o in beltOptions"
            :key="o.key"
            :class="{ on: beltC.sel.includes(o.key) }"
            @click="beltC.pick(o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button @click="beltC.submit">提交答案</button>
          <span v-if="beltC.checked" class="verdict" :class="beltC.ok ? 'ok' : 'bad'">
            {{ beltC.ok ? '回答正确：C（7 s）' : '再算一算：先求加速时间与位移，再判断带够不够长' }}
          </span>
        </div>
      </div>

      <svg viewBox="0 0 640 220" role="img" aria-label="水平传送带物块运动动画">
        <line x1="40" y1="182" x2="600" y2="182" class="nl-ground" stroke="#475569" stroke-width="2" />
        <line x1="100" y1="120" x2="540" y2="120" class="nl-belt" stroke="#475569" stroke-width="18" stroke-linecap="round" />
        <line x1="100" y1="111" x2="540" y2="111" class="nl-belt-top" stroke="#94a3b8" stroke-width="2" />
        <line
          v-for="(mx, i) in beltMarks"
          :key="i"
          :x1="mx"
          y1="113"
          :x2="mx"
          y2="127"
          class="nl-belt-mark"
          stroke="#64748b"
          stroke-width="2"
        />
        <circle cx="100" cy="120" r="21" class="nl-pulley" fill="#334155" stroke="#94a3b8" stroke-width="2" />
        <circle cx="540" cy="120" r="21" class="nl-pulley" fill="#334155" stroke="#94a3b8" stroke-width="2" />
        <circle cx="100" cy="120" r="5" fill="#94a3b8" />
        <circle cx="540" cy="120" r="5" fill="#94a3b8" />
        <rect :x="beltBlockX" y="83" width="36" height="28" rx="5" class="nl-block" fill="#3b82f6" stroke="#bfdbfe" stroke-width="1.5" />
        <text :x="beltBlockX + 18" y="76" font-size="12" fill="#bfdbfe" text-anchor="middle">物块</text>
        <text x="100" y="160" font-size="12" fill="#94a3b8" text-anchor="middle">左端</text>
        <text x="540" y="160" font-size="12" fill="#94a3b8" text-anchor="middle">右端</text>
        <text x="322" y="30" font-size="12" fill="#94a3b8" text-anchor="middle">带速 v = 4 m/s →</text>
        <text x="56" y="58" font-size="12" fill="#fbbf24">L = {{ beltL }} m</text>
      </svg>

      <div class="readout">
        <span>t = {{ beltT.toFixed(2) }} s</span>
        <span>v = {{ beltVAt(beltT).toFixed(2) }} m/s</span>
        <span>x = {{ beltXAt(beltT).toFixed(2) }} m</span>
        <span>状态：{{ beltPhase }}</span>
      </div>
      <div class="picks">
        <button @click="beltToggle">{{ beltPlaying ? '⏸ 暂停' : '▶ 播放' }}</button>
        <button @click="beltReset">↺ 重置</button>
        <PlaybackSpeedControl v-model="playbackSpeed" />
        <button :class="{ on: beltL === 4.5 }" @click="beltL = 4.5">L = 4.5 m（不够长）</button>
        <button :class="{ on: beltL === 20 }" @click="beltL = 20">L = 20 m（足够长）</button>
      </div>
      <div class="sliders">
        <label>
          <span>传送带长度 L = {{ beltL.toFixed(1) }} m</span>
          <input v-model.number="beltL" type="range" min="2" max="20" step="0.5" />
        </label>
      </div>

      <div class="formula">
        a = μg = 1 m/s²；t₁ = v/a = 4 s；x₁ = v²/(2a) = 8 m
      </div>
      <svg viewBox="0 0 640 240" role="img" aria-label="水平传送带 v-t 图像">
        <line x1="56" y1="204" x2="610" y2="204" class="nl-axis" stroke="#94a3b8" stroke-width="2" />
        <line x1="56" y1="204" x2="56" y2="28" class="nl-axis" stroke="#94a3b8" stroke-width="2" />
        <text x="634" y="222" font-size="11" fill="#94a3b8" text-anchor="end">t/s</text>
        <text x="44" y="34" font-size="11" fill="#94a3b8" text-anchor="end">v</text>
        <text x="50" y="218" font-size="11" fill="#94a3b8" text-anchor="end">0</text>
        <text x="50" :y="beltGY(5) + 4" font-size="11" fill="#94a3b8" text-anchor="end">5</text>
        <text :x="beltGX(beltGraphTMax)" y="222" font-size="11" fill="#94a3b8" text-anchor="middle">{{ beltGraphTMax }}</text>
        <line
          v-if="beltTEnd > BELT_T1"
          :x1="beltGX(BELT_T1)"
          y1="204"
          :x2="beltGX(BELT_T1)"
          y2="40"
          class="nl-dash"
          stroke="#64748b"
          stroke-width="1.2"
          stroke-dasharray="4 4"
        />
        <path v-if="beltAreaPath" :d="beltAreaPath" class="nl-area" fill="rgba(56,189,248,0.14)" />
        <polyline
          :points="beltCurvePoints"
          class="nl-curve"
          fill="none"
          stroke="#38bdf8"
          stroke-width="3"
          stroke-linejoin="round"
        />
        <circle :cx="beltGX(beltT)" :cy="beltGY(beltVAt(beltT))" r="5" class="nl-dot" fill="#fbbf24" stroke="#ffffff" stroke-width="1.5" />
        <text v-if="beltTEnd > BELT_T1" :x="beltGX(BELT_T1) + 6" y="44" font-size="11" fill="#fbbf24">共速</text>
      </svg>

      <div class="analysis-head">答案解析</div>
      <div class="row" :class="beltC.checked ? (beltC.ok ? 'ok' : 'bad') : ''">
        <b>答案</b>
        <span>（1）3 s；（2）7 s；自测选 C。</span>
      </div>
      <div class="row">
        <b>共同分析</b>
        <span>物块轻放时速度为零，相对传送带向左滑动，受向右的滑动摩擦力，做匀加速直线运动：a = μg = 1 m/s²。先求物块达到带速 v = 4 m/s 所需的时间 t₁ 和位移 x₁（先求它们是为了与两种情况的带长 L 比较，判断物块到达右端前是否已经与带共速）：t₁ = v/a = 4 s，x₁ = ½at₁² = v²/(2a) = 8 m。</span>
      </div>
      <div class="row">
        <b>第（1）问</b>
        <span>L = 4.5 m &lt; x₁ = 8 m，说明物块尚未共速就已到达右端，全程做匀加速直线运动。由 L = ½at² 得 t = √(2L/a) = √(2×4.5/1) = 3 s。</span>
      </div>
      <div class="row">
        <b>第（2）问</b>
        <span>L = 20 m &gt; x₁ = 8 m，物块先匀加速 t₁ = 4 s、前进 x₁ = 8 m 后达到带速 4 m/s；剩余 L − x₁ = 12 m 随带匀速，t₂ = (L − x₁)/v = 12/4 = 3 s，总时间 t = t₁ + t₂ = 4 + 3 = 7 s。v-t 图线下面积即位移，加速段与匀速段面积之和为 L，自测选 C。</span>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>水平传送带“轻放”模型三步：求 a = μg → 求共速时间 t₁ 与共速位移 x₁ = v²/(2μg) → 比较 x₁ 与带长 L，判断“全程加速”还是“先加速后匀速”。</span>
      </div>
    </template>

    <!-- ============ 例 3：滑块—木板 v-t 图像 ============ -->
    <template v-if="tab === 'board'">
      <div class="qbox">
        <div class="qtitle">
          <b>例 3（2024 黑龙江卷·多选）</b>一足够长木板置于水平地面上，二者间动摩擦因数为 μ；t = 0 时木板在水平恒力作用下由静止开始向右运动。某时刻，一小物块以与木板等大、反向的速度从右端滑上木板。已知 t = 0 到 t = 4t₀ 内木板速度 v 随时间 t 变化图像：0~t₀ 由 0 均匀增大到 ½μgt₀；t₀~3t₀ 继续均匀增大，t = 3t₀ 时达到 3/2 μgt₀；3t₀~4t₀ 均匀减小，t = 4t₀ 时速度为 ½μgt₀。则下列说法正确的是：
        </div>
        <div class="picks opts">
          <button
            v-for="o in boardOptions"
            :key="o.key"
            :class="{ on: boardC.sel.includes(o.key) }"
            @click="boardC.pick(o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button @click="boardC.submit">提交答案</button>
          <span v-if="boardC.checked" class="verdict" :class="boardC.ok ? 'ok' : 'bad'">
            {{ boardC.ok ? '回答正确：ABD' : '再判断：先由斜率求加速度，再看 4t₀ 后的整体受力' }}
          </span>
        </div>
      </div>

      <svg viewBox="0 0 640 250" role="img" aria-label="滑块与木板运动动画">
        <line x1="28" y1="202" x2="612" y2="202" class="nl-ground" stroke="#475569" stroke-width="2" />
        <text x="50" y="226" font-size="12" fill="#94a3b8">足够长木板</text>
        <rect :x="boardPxLeft" y="164" width="324" height="24" rx="5" class="nl-board" fill="#92400e" stroke="#fcd34d" stroke-width="1.5" />
        <text :x="boardPxLeft + 162" y="181" font-size="12" fill="#fde68a" text-anchor="middle">木板 M</text>
        <line :x1="boardPxLeft + 264" y1="176" :x2="boardPxLeft + 300" y2="176" class="nl-arrow" stroke="#fbbf24" stroke-width="3" />
        <polyline
          :points="`${boardPxLeft + 300},168 ${boardPxLeft + 312},176 ${boardPxLeft + 300},184`"
          class="nl-arrow"
          fill="none"
          stroke="#fbbf24"
          stroke-width="3"
        />
        <text :x="boardPxLeft + 286" y="160" font-size="12" fill="#fbbf24" text-anchor="middle">F</text>
        <template v-if="boardT >= 3">
          <rect :x="boardBlockLeft" y="136" width="34" height="28" rx="5" class="nl-block" fill="#3b82f6" stroke="#bfdbfe" stroke-width="1.5" />
          <text :x="boardBlockLeft + 17" y="128" font-size="12" fill="#bfdbfe" text-anchor="middle">物块 m</text>
          <line
            v-if="boardT > 3.02"
            :x1="boardBlockLeft - 4"
            y1="150"
            :x2="boardBlockLeft - 28"
            y2="150"
            class="nl-arrow2"
            stroke="#38bdf8"
            stroke-width="2.5"
          />
        </template>
        <text x="600" y="34" font-size="12" fill="#94a3b8" text-anchor="end">
          {{ boardT < 3 ? '0~3t₀：物块尚未滑上' : 't ≥ 3t₀：物块以等大反向速度滑上右端' }}
        </text>
      </svg>

      <div class="readout">
        <span>t = {{ boardT.toFixed(2) }} t₀</span>
        <span>v板 = {{ boardVM(boardT).toFixed(2) }} μg t₀</span>
        <span v-if="boardT >= 3">v物 = {{ boardVB(boardT).toFixed(2) }} μg t₀</span>
        <span v-else>v物：未滑上</span>
      </div>
      <div class="picks">
        <button @click="boardToggle">{{ boardPlaying ? '⏸ 暂停' : '▶ 播放' }}</button>
        <button @click="boardReset">↺ 重置</button>
        <PlaybackSpeedControl v-model="playbackSpeed" />
      </div>
      <div class="sliders">
        <label>
          <span>时间 t = {{ boardT.toFixed(2) }} t₀（拖动查看各阶段）</span>
          <input v-model.number="boardT" type="range" min="0" max="4" step="0.02" />
        </label>
      </div>

      <div class="formula">
        0~3t₀：v板 = ½μg t → 3t₀ 时 3/2 μgt₀；3t₀~4t₀：a′ = −μg → 4t₀ 时 ½μgt₀
      </div>
      <svg viewBox="0 0 640 230" role="img" aria-label="木板 v-t 图像与滑块运动阶段">
        <line x1="58" y1="196" x2="610" y2="196" class="nl-axis" stroke="#94a3b8" stroke-width="2" />
        <line x1="58" y1="196" x2="58" y2="26" class="nl-axis" stroke="#94a3b8" stroke-width="2" />
        <text x="634" y="216" font-size="11" fill="#94a3b8" text-anchor="end">t</text>
        <text x="44" y="32" font-size="11" fill="#94a3b8" text-anchor="end">v</text>
        <text x="50" y="212" font-size="11" fill="#94a3b8" text-anchor="end">0</text>
        <text x="50" :y="boardGY(1.5) + 4" font-size="11" fill="#94a3b8" text-anchor="end">3/2 μgt₀</text>
        <text x="50" :y="boardGY(0.5) + 4" font-size="11" fill="#94a3b8" text-anchor="end">½μgt₀</text>
        <text :x="boardGX(1)" y="218" font-size="11" fill="#94a3b8" text-anchor="middle">t₀</text>
        <text :x="boardGX(2)" y="218" font-size="11" fill="#94a3b8" text-anchor="middle">2t₀</text>
        <text :x="boardGX(3)" y="218" font-size="11" fill="#fbbf24" text-anchor="middle">3t₀</text>
        <text :x="boardGX(4)" y="218" font-size="11" fill="#94a3b8" text-anchor="middle">4t₀</text>
        <line :x1="boardGX(3)" y1="196" :x2="boardGX(3)" :y2="boardGY(1.5)" class="nl-dash" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3" />
        <line :x1="58" :y1="boardGY(0.5)" :x2="boardGX(4)" :y2="boardGY(0.5)" class="nl-dash" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3" />
        <path v-if="boardAreaPath" :d="boardAreaPath" class="nl-area" fill="rgba(251,191,36,0.14)" />
        <polyline :points="boardCurvePoints" class="nl-curve2" fill="none" stroke="#fbbf24" stroke-width="3" stroke-linejoin="round" />
        <circle :cx="boardGX(boardT)" :cy="boardGY(boardCurrV)" r="5.5" class="nl-dot" fill="#fbbf24" stroke="#ffffff" stroke-width="1.5" />
      </svg>
      <div class="note">{{ boardPhase }}</div>

      <div class="analysis-head">答案解析</div>
      <div class="row" :class="boardC.checked ? (boardC.ok ? 'ok' : 'bad') : ''">
        <b>答案</b>
        <span>ABD。</span>
      </div>
      <div class="row">
        <b>图像分段与木板加速度</b>
        <span>取向右为正。由木板 v-t 图线斜率求加速度：0~t₀ 内 a = (½μgt₀ − 0)/t₀ = ½μg；t₀~3t₀ 斜率不变，仍为 ½μg，t = 3t₀ 时木板速度 v板 = 3/2 μgt₀；3t₀~4t₀ 斜率变为 a′ = (½μgt₀ − 3/2 μgt₀)/t₀ = −μg。木板加速度在 t = 3t₀ 突然由 +½μg 突变为 −μg，说明此时有小物块从右端滑上木板，给木板附加了一个向左的滑动摩擦力。由题意，物块滑上时速度与木板等大、反向，即 v物0 = −3/2 μgt₀（方向向左）。</span>
      </div>
      <div class="row">
        <b>物块加速度与动摩擦因数</b>
        <span>物块滑上后相对木板向左运动，受到向右的滑动摩擦力，以 a物 = μ₀g 向右加速。按 t = 4t₀ 时二者恰好共速 v共 = +½μgt₀ 计算（下面再用相对运动时间和受力检验其自洽）：物块在时间 t₀ 内速度由 −3/2 μgt₀ 变为 +½μgt₀，则 a物 = [½μgt₀ − (−3/2 μgt₀)]/t₀ = 2μg；又 a物 = μ₀g，所以 μ₀ = 2μ。</span>
      </div>
      <div class="row">
        <b>质量比与共速检验</b>
        <span>物块滑上前，对木板：F − μMg = M·½μg ⇒ F = 3/2 μMg。物块滑上后 3t₀~4t₀，对木板：F − μ(M+m)g − μ₀mg = Ma′ = −μMg，代入 μ₀ = 2μ、F = 3/2 μMg，得 3/2 μMg − μMg − 3μmg = −μMg ⇒ 3/2 μMg = 3μmg ⇒ m/M = 1/2，即 m∶M = 1∶2。再检验共速假设：滑上瞬间物块相对木板速度向左，大小 3/2 μgt₀ + 3/2 μgt₀ = 3μgt₀；物块向右加速 2μg、木板向左加速 μg，相对加速度大小 3μg，经时间 3μgt₀/(3μg) = t₀ 相对速度减为零，正好在 t = 4t₀ 共速 v共 = +½μgt₀，假设自洽。此后假设二者一起运动：整体受向右拉力 F = 3/2 μMg = 3μmg（因 M = 2m）、向左地面摩擦力 μ(M+m)g = 3μmg，合力为零，a = 0；物块无需静摩擦即可随木板匀速，假设成立。</span>
      </div>
      <div class="row">
        <b>选项判断</b>
        <span>A：t = 3t₀ 时木板加速度突变，物块此时滑上，正确；B：由 a物 = 2μg = μ₀g 得 μ₀ = 2μ，正确；C：m∶M = 1∶2，不是 3∶4，错误；D：t = 4t₀ 时二者共速 ½μgt₀，之后整体合力为零，一起匀速运动，正确。答案 ABD。</span>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>板块问题抓“两物体、两过程、一转折”：由图线斜率求各自加速度 → 由转折点求滑上时刻 → 隔离求摩擦力、整体判断共速后运动；同向 x滑 − x板 = L，反向 x滑 + x板 = L。</span>
      </div>
    </template>

    <!-- ============ 例 4：斜面弹簧连接体 ============ -->
    <template v-if="tab === 'linked'">
      <div class="qbox">
        <div class="qtitle">
          <b>例 4（典例 5·多选）</b>倾角为 θ 的光滑斜面上，有两个物块 P 和 Q，质量分别为 m₁ 和 m₂，用与斜面平行的轻质弹簧相连接。在沿斜面向上的恒力 F 作用下，两物块一起向上做匀加速直线运动，则：
        </div>
        <div class="picks opts">
          <button
            v-for="o in linkOptions"
            :key="o.key"
            :class="{ on: linkC.sel.includes(o.key) }"
            @click="linkC.pick(o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button @click="linkC.submit">提交答案</button>
          <span v-if="linkC.checked" class="verdict" :class="linkC.ok ? 'ok' : 'bad'">
            {{ linkC.ok ? '回答正确：BC' : '再检查：整体法求 a 时别忘了重力沿斜面的分力' }}
          </span>
        </div>
      </div>

      <svg viewBox="0 0 640 310" role="img" aria-label="斜面弹簧连接体运动动画">
        <line x1="36" y1="290" x2="604" y2="290" class="nl-ground" stroke="#475569" stroke-width="2" />
        <path :d="linkWedge" class="nl-soft" fill="#1e293b" stroke="#334155" stroke-width="1.5" />
        <g :transform="`translate(80 290) rotate(${-linkTheta})`">
          <line x1="0" y1="0" x2="360" y2="0" class="nl-belt-top" stroke="#94a3b8" stroke-width="2" />
          <!-- Q（后，质量 m2） -->
          <rect :x="linkQX" y="-36" width="42" height="36" rx="6" class="nl-block2" fill="#d97706" stroke="#fde68a" stroke-width="1.5" />
          <text :x="linkQX + 21" y="-14" font-size="12" fill="#ffffff" text-anchor="middle">Q</text>
          <!-- 轻弹簧 -->
          <polyline
            :points="linkSpringPoints"
            class="nl-spring"
            fill="none"
            stroke="#94a3b8"
            stroke-width="2.2"
          />
          <text :x="linkQX + 42 + linkGap / 2" y="-32" font-size="11" fill="#94a3b8" text-anchor="middle">k</text>
          <!-- P（前，质量 m1，受拉力 F） -->
          <rect :x="linkPX" y="-36" width="46" height="36" rx="6" class="nl-block" fill="#3b82f6" stroke="#bfdbfe" stroke-width="1.5" />
          <text :x="linkPX + 23" y="-14" font-size="12" fill="#ffffff" text-anchor="middle">P</text>
          <line :x1="linkPX + 46" y1="-18" :x2="linkFEnd" y2="-18" class="nl-arrow" stroke="#fbbf24" stroke-width="3" />
          <polyline
            :points="`${linkFEnd - 11},-26 ${linkFEnd},-18 ${linkFEnd - 11},-10`"
            class="nl-arrow"
            fill="none"
            stroke="#fbbf24"
            stroke-width="3"
          />
          <text :x="linkFEnd + 8" y="-14" font-size="13" fill="#fbbf24">F</text>
          <text :x="linkQX + 21" y="20" font-size="11" fill="#fbd38d" text-anchor="middle">m₂</text>
          <text :x="linkPX + 23" y="20" font-size="11" fill="#bfdbfe" text-anchor="middle">m₁</text>
        </g>
        <text x="52" y="310" font-size="12" fill="#94a3b8">θ = {{ linkTheta }}°；F = {{ LINK_F }} N；k = {{ LINK_K }} N/m</text>
        <text x="604" y="30" font-size="12" fill="#94a3b8" text-anchor="end">光滑斜面 · 轻弹簧</text>
      </svg>

      <div class="readout">
        <span>a = {{ linkA.toFixed(2) }} m/s²</span>
        <span>T = {{ linkTension.toFixed(2) }} N</span>
        <span>伸长量 Δx = {{ linkExt.toFixed(3) }} m</span>
        <span>间距（示意）随 T 改变</span>
      </div>
      <div class="picks">
        <button @click="linkToggle">{{ linkPlaying ? '⏸ 暂停' : '▶ 播放' }}</button>
        <button @click="linkReset">↺ 重置</button>
        <button @click="linkPreset">回到原题参数</button>
        <PlaybackSpeedControl v-model="playbackSpeed" />
      </div>
      <div class="sliders">
        <label>
          <span>P 的质量 m₁ = {{ linkM1.toFixed(1) }} kg</span>
          <input v-model.number="linkM1" type="range" min="1" max="4" step="0.5" />
        </label>
        <label>
          <span>Q 的质量 m₂ = {{ linkM2.toFixed(1) }} kg</span>
          <input v-model.number="linkM2" type="range" min="1" max="4" step="0.5" />
        </label>
        <label>
          <span>斜面倾角 θ = {{ linkTheta }}°</span>
          <input v-model.number="linkTheta" type="range" min="0" max="40" step="1" />
        </label>
      </div>

      <div class="formula">
        整体：F − (m₁ + m₂)g sinθ = (m₁ + m₂)a；隔离 Q：T − m₂g sinθ = m₂a
        ⇒ T = m₂F/(m₁ + m₂)，与 θ 无关
      </div>
      <div class="note">{{ linkState }}</div>

      <div class="analysis-head">答案解析</div>
      <div class="row" :class="linkC.checked ? (linkC.ok ? 'ok' : 'bad') : ''">
        <b>答案</b>
        <span>BC。</span>
      </div>
      <div class="row">
        <b>整体法求加速度</b>
        <span>对 P、Q 及弹簧组成的整体（沿斜面一起向上匀加速），沿斜面方向受拉力 F 和总重力沿斜面向下的分力 (m₁ + m₂)g sinθ。由牛顿第二定律：F − (m₁ + m₂)g sinθ = (m₁ + m₂)a，解得 a = F/(m₁ + m₂) − g sinθ。</span>
      </div>
      <div class="row">
        <b>隔离法求弹簧弹力</b>
        <span>隔离后方物块 Q（质量 m₂，不直接受 F），沿斜面方向受弹簧拉力 T 和重力分力 m₂g sinθ：T − m₂g sinθ = m₂a。代入上一步的 a：T = m₂g sinθ + m₂[F/(m₁ + m₂) − g sinθ] = m₂F/(m₁ + m₂) = F/(1 + m₁/m₂)。</span>
      </div>
      <div class="row">
        <b>间距的变化</b>
        <span>弹簧伸长量由胡克定律 Δx = T/k 决定，两物块间距等于弹簧原长加 Δx。只增大 m₂ 时，m₁/m₂ 减小，1 + m₁/m₂ 减小，所以 T 增大、Δx 增大、间距变大；只增大 θ 时，T = m₂F/(m₁ + m₂) 与 θ 无关，T 和 Δx 都不变，间距不变。</span>
      </div>
      <div class="row">
        <b>选项判断</b>
        <span>A 漏掉重力沿斜面向下的分力 −g sinθ，错误；B 与推导一致，正确；C 中增大 m₂ 使 T 增大、间距变大，正确；D 中增大 θ 不改变 T 和伸长量，间距不变，错误。答案 BC。</span>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>连接体“整体法求 a、隔离法求内力”。外力作用在 P 上带动 Q，内力按质量分配：T = m₂F/(m₁ + m₂)。若两物块与斜面动摩擦因数相同，T 仍与该摩擦因数、倾角 θ 无关。弹簧间距由 T 和 k 决定，不要只凭“加速度变小”判断间距。</span>
      </div>
    </template>

    <!-- ============ 例 5：连接体 a-m 图像 ============ -->
    <template v-if="tab === 'am'">
      <div class="qbox">
        <div class="qtitle">
          <b>例 5（2024 全国甲卷）</b>轻绳跨过光滑定滑轮，绳的一端系物块 P，P 置于水平桌面上，与桌面间存在摩擦；绳的另一端悬挂一轻盘（质量可忽略），盘中放置砝码。改变盘中砝码总质量 m，并测量 P 的加速度大小 a，得到 a-m 图像。重力加速度大小为 g。下列 a-m 图像可能正确的是：
        </div>
        <div class="picks opts">
          <button
            v-for="o in amOptions"
            :key="o.key"
            :class="{ on: amC.sel.includes(o.key) }"
            @click="amC.pick(o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button @click="amC.submit">提交答案</button>
          <span v-if="amC.checked" class="verdict" :class="amC.ok ? 'ok' : 'bad'">
            {{ amC.ok ? '回答正确：D' : '想一想：有摩擦时 a = 0 对应的 m 是不是 0？m → ∞ 时 a 又趋近多少？' }}
          </span>
        </div>
      </div>

      <svg viewBox="0 0 640 260" role="img" aria-label="滑轮连接体运动动画">
        <line x1="42" y1="120" x2="382" y2="120" class="nl-ground" stroke="#475569" stroke-width="3" />
        <line x1="66" y1="120" x2="66" y2="236" class="nl-ground" stroke="#475569" stroke-width="3" />
        <line x1="348" y1="120" x2="348" y2="236" class="nl-ground" stroke="#475569" stroke-width="3" />
        <rect :x="amPX" y="90" width="52" height="30" rx="5" class="nl-block" fill="#3b82f6" stroke="#bfdbfe" stroke-width="1.5" />
        <text :x="amPX + 26" y="110" font-size="13" fill="#ffffff" text-anchor="middle">P</text>
        <circle cx="400" cy="121" r="16" class="nl-pulley" fill="#334155" stroke="#94a3b8" stroke-width="2" />
        <circle cx="400" cy="121" r="4" fill="#94a3b8" />
        <path
          :d="`M ${amPX + 52} 105 L 400 105 A 16 16 0 0 1 416 121 L 416 ${amPanY}`"
          fill="none"
          stroke="#e2e8f0"
          stroke-width="2"
        />
        <rect x="390" :y="amPanY" width="52" height="9" rx="3" class="nl-pan" fill="#475569" stroke="#94a3b8" stroke-width="1.5" />
        <circle cx="409" :cy="amPanY - 9" r="9" class="nl-weight" fill="#fbbf24" stroke="#fde68a" stroke-width="1.5" />
        <circle cx="426" :cy="amPanY - 7" r="7" class="nl-weight" fill="#f59e0b" stroke="#fde68a" stroke-width="1.5" />
        <text x="444" :y="amPanY - 4" font-size="12" fill="#fbbf24">m</text>
        <text x="54" y="44" font-size="12" fill="#94a3b8">P 的质量 M = {{ amM.toFixed(1) }} kg；桌面摩擦因数 μ = {{ amMu.toFixed(2) }}</text>
        <text x="612" y="44" font-size="12" fill="#94a3b8" text-anchor="end">a = {{ amA.toFixed(2) }} m/s²</text>
      </svg>

      <div class="readout">
        <span>m = {{ amMh.toFixed(1) }} kg</span>
        <span>临界质量 m₀ = μM = {{ amM0.toFixed(2) }} kg</span>
        <span>a = {{ amA.toFixed(2) }} m/s²</span>
        <span>{{ amPhase }}</span>
      </div>
      <div class="picks">
        <button @click="amToggle">{{ amPlaying ? '⏸ 暂停' : '▶ 播放' }}</button>
        <button @click="amReset">↺ 重置</button>
        <PlaybackSpeedControl v-model="playbackSpeed" />
      </div>
      <div class="sliders">
        <label>
          <span>物块 P 的质量 M = {{ amM.toFixed(1) }} kg</span>
          <input v-model.number="amM" type="range" min="1" max="4" step="0.5" />
        </label>
        <label>
          <span>动摩擦因数 μ = {{ amMu.toFixed(2) }}</span>
          <input v-model.number="amMu" type="range" min="0" max="0.5" step="0.05" />
        </label>
        <label>
          <span>砝码总质量 m = {{ amMh.toFixed(1) }} kg</span>
          <input v-model.number="amMh" type="range" min="0" :max="AM_MMAX" step="0.2" />
        </label>
      </div>

      <div class="formula">
        整体法：mg − μMg = (M + m)a ⇒ a = (m − μM)g/(M + m)（m ＞ μM）；m ≤ μM 时 a = 0
      </div>
      <svg viewBox="0 0 640 250" role="img" aria-label="连接体加速度随砝码质量变化图像">
        <line x1="62" y1="205" x2="612" y2="205" class="nl-axis" stroke="#94a3b8" stroke-width="2" />
        <line x1="62" y1="205" x2="62" y2="24" class="nl-axis" stroke="#94a3b8" stroke-width="2" />
        <text x="638" y="238" font-size="11" fill="#94a3b8" text-anchor="end">m/kg</text>
        <text x="48" y="32" font-size="11" fill="#94a3b8" text-anchor="end">a</text>
        <text x="54" y="220" font-size="11" fill="#94a3b8" text-anchor="end">0</text>
        <text :x="amGX(AM_MMAX)" y="224" font-size="11" fill="#94a3b8" text-anchor="middle">{{ AM_MMAX }}</text>
        <line x1="62" :y1="amGLY" x2="604" :y2="amGLY" class="nl-dash" stroke="#64748b" stroke-width="1.3" stroke-dasharray="5 4" />
        <text x="606" :y="amGLY - 5" font-size="11" fill="#fbbf24" text-anchor="end">a → g</text>
        <line :x1="amStartX" y1="205" :x2="amStartX" y2="40" class="nl-dash" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3" />
        <text :x="amStartX + 5" y="42" font-size="11" fill="#fbbf24">m₀ = μM</text>
        <polyline :points="amCurvePoints" class="nl-curve" fill="none" stroke="#38bdf8" stroke-width="3" stroke-linejoin="round" />
        <line :x1="amGX(amMh)" y1="205" :x2="amGX(amMh)" :y2="amGY(amA)" class="nl-dash" stroke="#64748b" stroke-width="1" stroke-dasharray="3 3" />
        <circle :cx="amGX(amMh)" :cy="amGY(amA)" r="5.5" class="nl-dot" fill="#fbbf24" stroke="#ffffff" stroke-width="1.5" />
      </svg>
      <div class="note">拖动 m 滑块观察：图线从 m 轴正半轴开始，向上凸，并以 a = g 为渐近线。</div>

      <div class="analysis-head">答案解析</div>
      <div class="row" :class="amC.checked ? (amC.ok ? 'ok' : 'bad') : ''">
        <b>答案</b>
        <span>D。</span>
      </div>
      <div class="row">
        <b>列式</b>
        <span>设 P 质量为 M。P 滑动时受桌面的滑动摩擦力 f = μMg；轻盘质量可忽略，轻绳不可伸长，P 与砝码加速度大小同为 a。对 P 与砝码整体用牛顿第二定律：mg − μMg = (M + m)a，解得 a = (m − μM)g/(M + m)（m &gt; μM 时）。</span>
      </div>
      <div class="row">
        <b>截距（临界质量）</b>
        <span>当 m ≤ μM 时，绳拉力不足以克服最大静摩擦力，P 静止，a = 0。因此图线不从原点出发，而是从 m 轴正半轴上 m₀ = μM 处才开始上升。</span>
      </div>
      <div class="row">
        <b>形状与极限</b>
        <span>m &gt; μM 后 a &gt; 0，且 a = g[1 − M(1 + μ)/(M + m)] 随 m 增大而增大，但斜率逐渐减小（图线向上凸）；当 m → ∞ 时 a → g，图线以 a = g 为水平渐近线。</span>
      </div>
      <div class="row">
        <b>选项判断</b>
        <span>A：过原点且斜率恒定的直线，既不符合“从 m₀ = μM 出发”，也不符合斜率递减，错误；B：从原点出发，错误；C：虽从原点出发，但实际图线不从原点开始，错误；D：从 m 轴正半轴 m₀ = μM 处出发、斜率逐渐减小、以 a = g 为渐近线，正确。答案 D。</span>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>连接体图像题：①整体法列式；②找截距的物理意义（常是摩擦力、临界质量）；③用极限法判断渐近线（m → 0、m → ∞）；④判断斜率变化，区分直线与曲线。</span>
      </div>
    </template>

    <!-- ============ 例 6：等时圆 ============ -->
    <template v-if="tab === 'iso'">
      <div class="qbox">
        <div class="qtitle">
          <b>例 6（2024 陕西渭南模拟）</b>如图所示，OA、OB 是竖直平面内两根固定的光滑细杆，O、A、B 位于同一圆周上，OB 为圆的直径，每根杆上都套着一个小滑环。两个滑环都从 O 点无初速度释放，用 t₁、t₂ 分别表示滑环到达 A、B 所用的时间，则：
        </div>
        <div class="picks opts">
          <button
            v-for="o in isoOptions"
            :key="o.key"
            :class="{ on: isoC.sel.includes(o.key) }"
            @click="isoC.pick(o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button @click="isoC.submit">提交答案</button>
          <span v-if="isoC.checked" class="verdict" :class="isoC.ok ? 'ok' : 'bad'">
            {{ isoC.ok ? '回答正确：C（t₁ > t₂）' : '先别直接用原圆：O 不是原圆最高点，需要构造等时圆' }}
          </span>
        </div>
      </div>

      <svg viewBox="0 0 640 400" role="img" aria-label="等时圆模型动画">
        <circle
          :cx="ISO_CX"
          :cy="ISO_CY"
          :r="ISO_R"
          class="nl-circle"
          fill="none"
          stroke="#64748b"
          stroke-width="1.8"
          stroke-dasharray="6 5"
        />
        <line
          :x1="ISO_O.x"
          :y1="ISO_O.y"
          :x2="ISO_O.x"
          :y2="isoDashEndY"
          class="nl-iso-dash"
          stroke="#fbbf24"
          stroke-width="1.2"
          stroke-dasharray="4 4"
        />
        <template v-if="isoShow">
          <circle
            :cx="ISO_O.x"
            :cy="isoCenterY"
            :r="isoRc"
            class="nl-iso-circle"
            fill="none"
            stroke="#fbbf24"
            stroke-width="1.8"
            stroke-dasharray="6 5"
          />
          <circle :cx="isoAPrime.x" :cy="isoAPrime.y" r="4.5" class="nl-dot2" fill="#fbbf24" stroke="#ffffff" stroke-width="1.2" />
          <text :x="isoAPrime.x + 8" :y="isoAPrime.y + 20" font-size="12" fill="#fbbf24">A′</text>
        </template>

        <line :x1="ISO_O.x" :y1="ISO_O.y" :x2="isoA.x" :y2="isoA.y" class="nl-rod-a" stroke="#38bdf8" stroke-width="4" stroke-linecap="round" />
        <line :x1="ISO_O.x" :y1="ISO_O.y" :x2="ISO_B.x" :y2="ISO_B.y" class="nl-rod-b" stroke="#fbbf24" stroke-width="4" stroke-linecap="round" />

        <circle :cx="ISO_O.x" :cy="ISO_O.y" r="5.5" class="nl-pt" fill="#e2e8f0" stroke="#0b1220" stroke-width="2" />
        <circle :cx="isoA.x" :cy="isoA.y" r="4.5" class="nl-pt2" fill="#60a5fa" stroke="#ffffff" stroke-width="1.2" />
        <circle :cx="ISO_B.x" :cy="ISO_B.y" r="4.5" class="nl-pt2" fill="#fbbf24" stroke="#ffffff" stroke-width="1.2" />

        <text :x="ISO_O.x + 9" :y="ISO_O.y - 8" font-size="14" fill="#e2e8f0">O</text>
        <text :x="isoA.x - 22" :y="isoA.y + 6" font-size="14" fill="#93c5fd">A</text>
        <text :x="ISO_B.x - 18" :y="ISO_B.y + 18" font-size="14" fill="#fbbf24">B</text>
        <text x="44" y="32" font-size="12" fill="#94a3b8">原圆：O、A、B 共圆，OB 为直径</text>
        <text x="604" y="32" font-size="12" fill="#94a3b8" text-anchor="end">竖直虚线：过 O 的竖直线</text>
        <text x="44" y="390" font-size="12" fill="#94a3b8">
          {{ isoShow ? '橙色虚线圆：以 O 为最高点、过 B 的等时圆，交 OA 于 A′' : '已隐藏等时圆，仅显示原圆与两根光滑杆' }}
        </text>

        <circle
          :cx="isoRingA.x"
          :cy="isoRingA.y"
          r="9"
          class="nl-ring-a"
          :fill="isoRingA.arrived ? '#22c55e' : '#38bdf8'"
          stroke="#ffffff"
          stroke-width="1.5"
        />
        <circle
          :cx="isoRingB.x"
          :cy="isoRingB.y"
          r="9"
          class="nl-ring-b"
          :fill="isoRingB.arrived ? '#22c55e' : '#fbbf24'"
          stroke="#ffffff"
          stroke-width="1.5"
        />
      </svg>

      <div class="readout">
        <span>t = {{ isoT.toFixed(2) }} s</span>
        <span class="ok-text">t₁（到 A）= {{ isoT1.toFixed(3) }} s</span>
        <span>t₂（到 B）= {{ isoT2.toFixed(3) }} s</span>
        <span>{{ isoT1 > isoT2 ? 't₁ > t₂' : isoT1 < isoT2 ? 't₁ < t₂' : 't₁ = t₂' }}</span>
        <span>A 环：{{ isoRingA.arrived ? '已到达' : '下滑中' }}</span>
        <span>B 环：{{ isoRingB.arrived ? '已到达' : '下滑中' }}</span>
      </div>
      <div class="picks">
        <button @click="isoToggle">{{ isoPlaying ? '⏸ 暂停' : '▶ 播放' }}</button>
        <button @click="isoReset">↺ 重置</button>
        <button :class="{ on: isoShow }" @click="isoShow = !isoShow">{{ isoShow ? '隐藏等时圆' : '显示等时圆' }}</button>
        <PlaybackSpeedControl v-model="playbackSpeed" />
      </div>
      <div class="sliders">
        <label>
          <span>时间 t = {{ isoT.toFixed(2) }} s</span>
          <input v-model.number="isoT" type="range" min="0" :max="isoTMax" step="0.01" />
        </label>
        <label>
          <span>A 在圆上的位置角 = {{ isoAngle }}°</span>
          <input v-model.number="isoAngle" type="range" min="165" max="225" step="1" />
        </label>
      </div>

      <div class="formula">
        沿弦下滑：L = ½(g cosα)t² ⇒ t = √(2L/(g cosα))；等时圆上 t = √(4R′/g)
      </div>

      <div class="analysis-head">答案解析</div>
      <div class="row" :class="isoC.checked ? (isoC.ok ? 'ok' : 'bad') : ''">
        <b>答案</b>
        <span>C（t₁ &gt; t₂）。</span>
      </div>
      <div class="row">
        <b>下滑时间规律</b>
        <span>设光滑杆与竖直方向夹角为 α，杆长为 L。滑环沿杆下滑时，重力沿杆方向的分力为 mg cosα，垂直于杆方向受力平衡，由牛顿第二定律得加速度 a = g cosα。由 L = ½at² 得 t = √(2L/(g cosα))。若杆是从圆最高点出发到圆上一点的弦，设圆直径为 d（竖直方向），则 L = d cosα，代入得 t = √(2d/g)，与杆的倾角 α 无关——这就是等时圆：从最高点沿弦滑到圆上任意一点时间相等，t = √(4R/g)。</span>
      </div>
      <div class="row">
        <b>构造等时圆</b>
        <span>原圆中 OB 为直径，O 不是原圆的最高点，不能直接把 A、B 当作原圆上的等时点。过 O 作竖直线，构造一个过 O、B 且圆心在这条竖直线上的圆：圆心在 O 的正下方，O 就是构造圆的最高点，从 O 沿光滑弦滑到构造圆上任一点时间相等。</span>
      </div>
      <div class="row">
        <b>比较</b>
        <span>设 OA 与构造圆交于 A′，则沿 OA 滑到 A′ 与沿 OB 滑到 B 都是从构造圆最高点 O 出发的弦，时间相等，即 t_A′ = t_B。由图可知 A 在构造圆外，A、A′ 在同一条射线 OA 上，所以 OA &gt; OA′；沿同一根光滑杆 OA 下滑时加速度相同（a = g cosα），由 L = ½at² 知位移越大时间越长，所以 t_A &gt; t_A′ = t_B，即 t₁ &gt; t₂。</span>
      </div>
      <div class="row">
        <b>易错</b>
        <span>原题中的圆不是等时圆：O 不是原圆的最高点，不能直接套“从最高点到圆上各点时间相等”。只有“最高点出发到圆上”或“圆上各点滑到最低点”才等时。</span>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>等时圆两模型：①从竖直圆最高点沿弦到圆上，t = √(4R/g)；②从圆上沿弦到最低点，t = √(4R/g)。遇到同一点沿不同光滑杆下滑，先构造以该点为最高点的等时圆，再比较实际端点在构造圆内还是圆外。</span>
      </div>
    </template>

    <!-- ============ 例 7：叠放滑块 A、B 的临界问题 ============ -->
    <template v-if="tab === 'stack'">
      <div class="qbox">
        <div class="qtitle">
          <b>例 7（多选）</b>如图所示，A、B 两物块的质量分别为 2m 和 m，静止叠放在水平地面上。A、B 间的动摩擦因数为 μ，B 与地面间的动摩擦因数为 1/2 μ。最大静摩擦力等于滑动摩擦力，重力加速度为 g。现对 A 施加一水平拉力 F，则（　）
        </div>
        <div class="picks opts">
          <button
            v-for="o in stackOptions"
            :key="o.key"
            :class="{ on: stackC.sel.includes(o.key) }"
            @click="stackC.pick(o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button @click="stackC.submit">提交答案</button>
          <span v-if="stackC.checked" class="verdict" :class="stackC.ok ? 'ok' : 'bad'">
            {{ stackC.ok ? '回答正确：BCD' : '再想一想：先隔离 B 求加速度上限 0.5μg，再由临界加速度对整体求 F临 = 3μmg' }}
          </span>
        </div>
      </div>

      <svg viewBox="0 0 760 320" role="img" aria-label="叠放物块 A、B 在水平拉力作用下的运动动画">
        <defs>
          <marker id="nlc-arrow-stackF" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#f97316" />
          </marker>
          <marker id="nlc-arrow-stackg" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0,0 L10,5 L0,10 z" fill="#34d399" />
          </marker>
        </defs>
        <!-- 地面 -->
        <line x1="30" y1="248" x2="474" y2="248" class="nl-ground" stroke="#475569" stroke-width="3" />
        <line x1="30" y1="255" x2="474" y2="255" class="nl-ground" stroke="#475569" stroke-width="1.2" stroke-dasharray="5 5" />
        <!-- B 物块 -->
        <rect :x="stackBX" y="224" width="240" height="24" rx="5" class="nl-block" fill="#92400e" stroke="#fde68a" stroke-width="1.5" />
        <text :x="stackBX + 226" y="240" text-anchor="end" font-size="12" fill="#fde68a">B（m）</text>
        <!-- 地面对 B 的摩擦力 -->
        <template v-if="stackFg > 0.05">
          <line
            :x1="stackBX + 50"
            :y1="237"
            :x2="stackBX + 50 - stackGroundArrowLen"
            :y2="237"
            class="nl-stack-ground-force"
            stroke-width="2.8"
            marker-end="url(#nlc-arrow-stackg)"
          />
          <text :x="stackBX + 60" y="241" font-size="10.5" class="nl-stack-ok">f地</text>
        </template>
        <!-- A 物块 -->
        <rect :x="stackAX" y="188" width="76" height="36" rx="6" class="nl-block" fill="#3b82f6" stroke="#bfdbfe" stroke-width="1.5" />
        <text :x="stackAX + 38" y="211" text-anchor="middle" font-size="13" fill="#ffffff">A（2m）</text>
        <!-- 水平拉力 F -->
        <line
          :x1="stackAX + 82"
          :y1="206"
          :x2="stackAX + 82 + stackFArrowLen"
          :y2="206"
          stroke="#f97316"
          stroke-width="4"
          marker-end="url(#nlc-arrow-stackF)"
        />
        <text :x="stackAX + 40" y="174" text-anchor="middle" font-size="11.5" font-weight="700" fill="#fbbf24">
          F = {{ stackF.toFixed(2) }} μmg
        </text>
        <text x="36" y="278" class="nl-stack-txt" font-size="11.5">
          地面对 B 的摩擦力 f地 = {{ stackFg.toFixed(2) }} μmg（向左）
        </text>
        <text x="36" y="298" class="nl-stack-txt" font-size="11.5">
          A、B 间摩擦力 f_AB = {{ stackFAB.toFixed(2) }} μmg（对 A 向左、对 B 向右）
        </text>

        <!-- 右侧临界条件与状态面板 -->
        <rect x="500" y="16" width="244" height="290" rx="12" class="nl-stack-panel" />
        <text x="512" y="38" font-size="11.5" font-weight="700" fill="#93c5fd">叠放体：A（2m）在 B（m）上</text>
        <text x="512" y="56" font-size="10" class="nl-stack-txt">f_AB,max = 2μmg（向右拉 B）</text>
        <text x="512" y="72" font-size="10" class="nl-stack-txt">f地,max = 1.5μmg（向左拉 B）</text>
        <text x="512" y="94" font-size="10.5" font-weight="700" class="nl-stack-accent">① 隔离 B 求 a_B 上限</text>
        <text x="520" y="110" font-size="10" class="nl-stack-txt">2μmg − 1.5μmg = m·a_B,max</text>
        <text x="520" y="126" font-size="10" class="nl-stack-txt">→ a_B,max = 0.5μg</text>
        <text x="512" y="148" font-size="10.5" font-weight="700" class="nl-stack-accent">② 临界：f_AB 达 2μmg，a = 0.5μg</text>
        <text x="520" y="164" font-size="10" class="nl-stack-txt">整体：F临 − 1.5μmg = 3m×0.5μg</text>
        <text x="520" y="180" font-size="10" class="nl-stack-txt">→ F临 = 3μmg</text>
        <text x="512" y="202" font-size="10.5" font-weight="700" class="nl-stack-accent">③ 分段：</text>
        <text x="520" y="220" font-size="10" class="nl-stack-txt">F ≤ 1.5μmg：A、B 静止</text>
        <text x="520" y="236" font-size="10" class="nl-stack-txt">1.5μmg &lt; F ≤ 3μmg：一起加速</text>
        <text x="520" y="252" font-size="10" class="nl-stack-txt">F &gt; 3μmg：A 相对 B 滑动</text>
        <text x="512" y="274" font-size="10.5" font-weight="700" class="nl-stack-ok">当前：{{ stackRegimeLabel }}</text>
        <text x="512" y="292" font-size="10" class="nl-stack-txt">
          a_A = {{ stackAA.toFixed(2) }} μg，a_B = {{ stackAB.toFixed(2) }} μg
        </text>
      </svg>

      <div class="readout">
        <span>{{ stackStateText }}</span>
        <span>a_A = {{ stackAA.toFixed(2) }} μg</span>
        <span>a_B = {{ stackAB.toFixed(2) }} μg</span>
        <span>f_AB = {{ stackFAB.toFixed(2) }} μmg</span>
        <span>f地 = {{ stackFg.toFixed(2) }} μmg</span>
        <span>t = {{ stackT.toFixed(2) }} s</span>
      </div>
      <div class="picks">
        <button @click="stackToggle">{{ stackPlaying ? '⏸ 暂停' : '▶ 播放运动' }}</button>

        <button @click="stackReset">↺ 重置</button>
        <PlaybackSpeedControl v-model="playbackSpeed" />
        <button :class="{ on: Math.abs(stackF - 1.5) < 0.03 }" @click="stackPreset(1.5)">F = 1.5μmg（刚滑动）</button>
        <button :class="{ on: Math.abs(stackF - 2.5) < 0.03 }" @click="stackPreset(2.5)">F = 2.5μmg（B 项）</button>
        <button :class="{ on: Math.abs(stackF - 3) < 0.03 }" @click="stackPreset(3)">F = 3μmg（临界）</button>
        <button :class="{ on: Math.abs(stackF - 4) < 0.03 }" @click="stackPreset(4)">F = 4μmg</button>
      </div>
      <div class="sliders">
        <label>
          <span>水平拉力 F = {{ stackF.toFixed(2) }} μmg</span>
          <input v-model.number="stackF" type="range" min="0" :max="STACK_FMAX" step="0.05" />
        </label>
        <label>
          <span>时间 t = {{ stackT.toFixed(2) }} s</span>
          <input v-model.number="stackT" type="range" min="0" :max="STACK_T_END" step="0.02" />
        </label>
      </div>

      <div class="formula">
        先隔离 B：a_B,max = (2μmg − 1.5μmg)/m = 0.5μg → 临界时对整体求 F临 = 3μmg；整体静止临界 F = 1.5μmg；滑动后 a_B 保持 0.5μg
      </div>

      <div class="analysis-head">答案解析</div>
      <div class="row" :class="stackC.checked ? (stackC.ok ? 'ok' : 'bad') : ''">
        <b>答案</b>
        <span>BCD。</span>
      </div>
      <div class="row">
        <b>① B 的加速度上限</b>
        <span>先算各接触面的最大静摩擦：地面对 B 的最大静摩擦 f地,max = μ地·(2m + m)g = (1/2 μ)·3mg = 1.5μmg（方向向左），A、B 间的最大静摩擦 f_AB,max = μ·2mg = 2μmg（A 对 B 向右）。F 作用在 A 上，B 在水平方向只受这两个摩擦力，所以 B 的加速度最大出现在 f_AB 达到 2μmg、f地 达到 1.5μmg 时：隔离 B，由牛顿第二定律 2μmg − 1.5μmg = m·a_B,max，得 a_B,max = 0.5μg。只要 A、B 间是静摩擦（f_AB ≤ 2μmg）或相对滑动时 f_AB 等于 2μmg，B 的加速度都不会超过 0.5μg。</span>
      </div>
      <div class="row">
        <b>② 临界力 F临 = 3μmg</b>
        <span>当 F 增大到使 A、B 刚要相对滑动时，A、B 间静摩擦恰好达到最大 2μmg，此时 B 的加速度也恰好达到它的上限 a_B,max = 0.5μg；临界瞬间 A、B 仍一起运动，a_A = a_B = 0.5μg。对 A、B 整体（总质量 3m），水平方向受拉力 F临 和地面对 B 向左的最大静摩擦 1.5μmg：F临 − 1.5μmg = 3m·a = 3m×0.5μg = 1.5μmg，解得 F临 = 3μmg，这是 A、B 刚要相对滑动的临界力。</span>
      </div>
      <div class="row">
        <b>③ 静止临界与一起加速</b>
        <span>整体相对地面静止时，地面对 B 的静摩擦与 F 平衡，受 f地 ≤ 1.5μmg 限制，故 F ≤ 1.5μmg 时 A、B 都静止（此时 f_AB = F ≤ 1.5μmg &lt; 2μmg）。当 F &gt; 1.5μmg 时，地面对 B 达到最大静摩擦 1.5μmg，若 A、B 仍一起向右加速，对整体：F − 1.5μmg = 3ma，得 a = (F − 1.5μmg)/(3m)；要求一起加速需 a ≤ a_B,max = 0.5μg，由此得 F ≤ 3μmg。当 F = 5/2 μmg 时，a = (2.5μmg − 1.5μmg)/(3m) = (1/3)μg，此时隔离 B 可验证 f_AB = 1.5μmg + ma = (F + 3μmg)/3 = 11/6 μmg ≤ 2μmg，与“一起加速”相符。</span>
      </div>
      <div class="row">
        <b>④ 相对滑动</b>
        <span>当 F &gt; 3μmg 时，A、B 间静摩擦不足以维持一起加速，A 相对 B 向右滑动，A、B 间变为滑动摩擦力 2μmg。隔离 A：F − 2μmg = 2m a_A，得 a_A = (F − 2μmg)/(2m)；隔离 B：A 对 B 的滑动摩擦力 2μmg 向右、地面对 B 的滑动摩擦力 1.5μmg 向左，故 2μmg − 1.5μmg = m a_B，得 a_B = 0.5μg，正好是 B 的加速度上限且不再随 F 变化。F &gt; 3μmg 时 a_A = (F − 2μmg)/(2m) &gt; (3 − 2)μg/2 = 0.5μg = a_B，A 的加速度大于 B，A 相对 B 向右滑动。</span>
      </div>
      <div class="row">
        <b>⑤ 选项判断</b>
        <span>A：当 1.5μmg &lt; F &lt; 2μmg 时地面对 B 的静摩擦已不够，A、B 会一起加速，并非都静止，错误；B：F = 5/2 μmg 时 a = 1/3 μg，正确；C：F &gt; 3μmg 时 A 相对 B 向右滑动，正确；D：B 的加速度上限为 a_B,max = 0.5μg，无论 F 为何值都不会超过，正确。答案 BCD。</span>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>叠放体临界问题按“先找下方物体加速度上限 → 再用上限反推相对滑动临界力 → 最后分段”处理：①先算各接触面最大静摩擦（这里地面对 B 为 1.5μmg，A、B 间为 2μmg）；②隔离下方物体 B，它只受上下两个摩擦力，加速度上限 a_B,max = (f_AB,max − f地,max)/m = (2 − 1.5)μmg/m = 0.5μg；③A、B 刚要相对滑动时，A、B 间静摩擦恰达最大、B 的加速度恰达上限，对整体列 F临 − f地,max = (2m + m)a_B,max，直接得 F临 = 3μmg；④再与整体刚开始滑动的临界 F = f地,max = 1.5μmg 比较，分成静止 / 一起加速 / 相对滑动三段；⑤相对滑动后分别隔离，B 的加速度保持上限 0.5μg，A 的加速度随 F 线性增大。</span>
      </div>
    </template>

    <!-- ============ 例 8：倾斜传送带双向多过程 ============ -->
    <template v-if="tab === 'incline'">
      <div class="qbox">
        <div class="qtitle">
          <b>例 8（倾斜传送带双向模型）</b>如图所示，倾角为 37°、长为 L = 16 m 的传送带，转动速度为 v = 10 m/s。在传送带顶端 A 处无初速度地释放一个质量为 m = 0.5 kg 的物体（可视为质点）。已知物体与传送带间的动摩擦因数 μ = 0.5，sin37° = 0.6，cos37° = 0.8，g 取 10 m/s²。求：<br />
          （1）传送带顺时针转动时，物体从顶端 A 滑到底端 B 的时间；<br />
          （2）传送带逆时针转动时，物体从顶端 A 滑到底端 B 的时间；<br />
          拓展：画出（1）（2）问中物体从顶端 A 滑到底端 B 的 v-t 图像。
        </div>
        <div class="picks opts">
          <button
            v-for="o in incOptions"
            :key="o.key"
            :class="{ on: incC.sel.includes(o.key) }"
            @click="incC.pick(o.key)"
          >
            <b>{{ o.key }}.</b> {{ o.text }}
          </button>
        </div>
        <div class="picks">
          <button @click="incC.submit">提交答案</button>
          <span v-if="incC.checked" class="verdict" :class="incC.ok ? 'ok' : 'bad'">
            {{ incC.ok ? '回答正确：AB（（1）4 s；（2）2 s）' : '再想一想：先判断带面运动方向与相对滑动方向，再检查共速后 μ 与 tanθ 的关系' }}
          </span>
        </div>
      </div>

      <svg viewBox="0 0 640 340" role="img" aria-label="倾斜传送带双向转动与物块下滑动画">
        <line x1="40" y1="290" x2="610" y2="290" class="nl-ground" stroke="#475569" stroke-width="2" />
        <path :d="incWedge" class="nl-soft" fill="#1e293b" stroke="#334155" stroke-width="1.5" />
        <g :transform="`translate(70 290) rotate(-37)`">
          <line x1="0" y1="0" x2="360" y2="0" class="nl-belt" stroke="#475569" stroke-width="18" stroke-linecap="round" />
          <line x1="0" y1="0" x2="360" y2="0" class="nl-belt-top" stroke="#94a3b8" stroke-width="2" />
          <line
            v-for="(mx, i) in incBeltMarks"
            :key="i"
            :x1="mx"
            y1="-8"
            :x2="mx"
            y2="8"
            class="nl-belt-mark"
            stroke="#64748b"
            stroke-width="2"
          />
          <circle cx="0" cy="0" r="13" class="nl-pulley" fill="#334155" stroke="#94a3b8" stroke-width="2" />
          <circle cx="360" cy="0" r="13" class="nl-pulley" fill="#334155" stroke="#94a3b8" stroke-width="2" />
          <rect :x="incPosPx - 17" y="-38" width="34" height="26" rx="5" class="nl-block" fill="#3b82f6" stroke="#bfdbfe" stroke-width="1.5" />
          <text :x="incPosPx" y="-46" font-size="12" fill="#bfdbfe" text-anchor="middle">物块</text>
        </g>
        <text x="38" y="280" font-size="12" fill="#94a3b8" text-anchor="end">底端 B</text>
        <text :x="incTopX + 12" :y="incTopY - 8" font-size="12" fill="#94a3b8">顶端 A</text>
        <text x="48" y="318" font-size="12" fill="#94a3b8">倾角 θ = 37°；L = 16 m；v = 10 m/s；μ = 0.5；m = 0.5 kg</text>
        <text x="600" y="36" font-size="12" fill="#94a3b8" text-anchor="end">
          {{ incDir === 'cw' ? '顺时针转动：带面沿斜面向上' : '逆时针转动：带面沿斜面向下' }}
        </text>
      </svg>

      <div class="readout">
        <span>t = {{ incT.toFixed(2) }} s</span>
        <span>a = {{ incAAt(incT).toFixed(1) }} m/s²</span>
        <span>v = {{ incVAt(incT).toFixed(2) }} m/s</span>
        <span>位移 x = {{ incXAt(incT).toFixed(2) }} m</span>
        <span>全程 t = {{ incTEnd.toFixed(1) }} s</span>
      </div>
      <div class="picks">
        <button :class="{ on: incDir === 'cw' }" @click="incDir = 'cw'">顺时针转动</button>
        <button :class="{ on: incDir === 'ccw' }" @click="incDir = 'ccw'">逆时针转动</button>
        <button @click="incToggle">{{ incPlaying ? '⏸ 暂停' : '▶ 播放' }}</button>
        <button @click="incReset">↺ 重置</button>
        <PlaybackSpeedControl v-model="playbackSpeed" />
      </div>
      <div class="sliders">
        <label>
          <span>时间 t = {{ incT.toFixed(2) }} s（拖动查看 v-t 对应点）</span>
          <input v-model.number="incT" type="range" min="0" :max="incTEnd" step="0.02" />
        </label>
      </div>

      <div class="formula">
        顺时针：a₁ = g(sinθ − μcosθ) = 2 m/s²，全程匀加速，t = √(2L/a₁) = 4 s；v-t 由 (0,0) 到 (4 s, 8 m/s)<br />
        逆时针：a₁′ = g(sinθ + μcosθ) = 10 m/s² → 共速 10 m/s（t₁ = 1 s，x₁ = 5 m）→ a₂ = 2 m/s²，余 11 m 再用 t₂ = 1 s
      </div>
      <div class="note">{{ incPhaseText }}</div>

      <svg viewBox="0 0 640 250" role="img" aria-label="两种转动方向下物块下滑的 v-t 图像">
        <line x1="60" y1="210" x2="612" y2="210" class="nl-axis" stroke="#94a3b8" stroke-width="2" />
        <line x1="60" y1="210" x2="60" y2="24" class="nl-axis" stroke="#94a3b8" stroke-width="2" />
        <text x="634" y="234" font-size="11" fill="#94a3b8" text-anchor="end">t/s</text>
        <text x="46" y="32" font-size="11" fill="#94a3b8" text-anchor="end">v/(m/s)</text>
        <text x="52" y="226" font-size="11" fill="#94a3b8" text-anchor="end">0</text>
        <text :x="incGX(1)" y="228" font-size="11" fill="#fbbf24" text-anchor="middle">1</text>
        <text :x="incGX(2)" y="228" font-size="11" fill="#fbbf24" text-anchor="middle">2</text>
        <text :x="incGX(4)" y="228" font-size="11" fill="#93c5fd" text-anchor="middle">4</text>
        <text x="52" :y="incGY(10) + 4" font-size="11" fill="#94a3b8" text-anchor="end">10</text>
        <text x="52" :y="incGY(12) + 4" font-size="11" fill="#94a3b8" text-anchor="end">12</text>
        <text x="52" :y="incGY(8) + 4" font-size="11" fill="#94a3b8" text-anchor="end">8</text>
        <line
          x1="60"
          :y1="incGY(10)"
          x2="604"
          :y2="incGY(10)"
          class="nl-dash"
          stroke="#64748b"
          stroke-width="1.2"
          stroke-dasharray="4 4"
        />
        <text x="600" :y="incGY(10) - 5" font-size="10.5" fill="#94a3b8" text-anchor="end">带速 v = 10 m/s</text>
        <line
          :x1="incGX(1)"
          y1="210"
          :x2="incGX(1)"
          :y2="incGY(10)"
          class="nl-dash"
          stroke="#64748b"
          stroke-width="1.2"
          stroke-dasharray="4 4"
        />
        <polyline
          :points="incCwPoints"
          fill="none"
          :stroke="incDir === 'cw' ? '#38bdf8' : '#64748b'"
          :stroke-width="incDir === 'cw' ? 3 : 2"
          :stroke-dasharray="incDir === 'cw' ? 'none' : '5 4'"
          stroke-linejoin="round"
        />
        <polyline
          :points="incCcwPoints"
          fill="none"
          :stroke="incDir === 'ccw' ? '#fbbf24' : '#64748b'"
          :stroke-width="incDir === 'ccw' ? 3 : 2"
          :stroke-dasharray="incDir === 'ccw' ? 'none' : '5 4'"
          stroke-linejoin="round"
        />
        <text x="82" y="42" font-size="11" fill="#93c5fd">（1）顺时针：0~4 s，a = 2 m/s²，v：0 → 8 m/s</text>
        <text x="82" y="59" font-size="11" fill="#fbbf24">（2）逆时针：0~1 s a₁ = 10 m/s²；1~2 s a₂ = 2 m/s²，v：10 → 12 m/s</text>
        <line
          :x1="incGX(incT)"
          y1="210"
          :x2="incGX(incT)"
          :y2="incGY(incVAt(incT))"
          class="nl-dash"
          stroke="#64748b"
          stroke-width="1"
          stroke-dasharray="3 3"
        />
        <circle :cx="incGX(incT)" :cy="incGY(incVAt(incT))" r="5.5" class="nl-dot" fill="#fbbf24" stroke="#ffffff" stroke-width="1.5" />
      </svg>

      <div class="analysis-head">答案解析</div>
      <div class="row" :class="incC.checked ? (incC.ok ? 'ok' : 'bad') : ''">
        <b>答案</b>
        <span>AB。（1）4 s；（2）2 s。拓展 v-t 图像见上方两条折线。</span>
      </div>
      <div class="row">
        <b>（1）顺时针</b>
        <span>带面上表面沿斜面向上运动。物体从顶端由静止释放，相对带面向下运动，滑动摩擦力沿斜面向上。垂直斜面：N = mg cos37° = 0.5×10×0.8 = 4 N，f = μN = 0.5×4 = 2 N（也等于 μmg cos37°）。沿斜面方向：mg sin37° − f = ma₁，即 0.5×10×0.6 − 2 = 0.5a₁，得 a₁ = 2 m/s²，方向沿斜面向下。物体一直沿斜面下滑，与带面运动方向相反，不会与带面共速，全程匀加速：L = ½a₁t₁²，即 16 = ½×2×t₁²，解得 t₁ = 4 s（到达底端速度 v_B = a₁t₁ = 8 m/s，方向沿斜面向下）。（1）的 v-t 图为过原点的直线，从 (0, 0) 到 (4 s, 8 m/s)。</span>
      </div>
      <div class="row">
        <b>（2）逆时针①</b>
        <span>带面上表面沿斜面向下运动。释放瞬间物体速度为零，相对带面沿斜面向上滑动，滑动摩擦力沿斜面向下。沿斜面方向：mg sin37° + μmg cos37° = ma₁′，得 a₁′ = g(sin37° + μcos37°) = 10×(0.6 + 0.5×0.8) = 10 m/s²。经过 t₁ = v/a₁′ = 10/10 = 1 s 速度达到带速 10 m/s，此阶段位移 x₁ = ½a₁′t₁² = ½×10×1² = 5 m &lt; 16 m。</span>
      </div>
      <div class="row">
        <b>（2）逆时针②</b>
        <span>共速后比较 μ 与 tan37°：μ = 0.5 &lt; tan37° = 0.75，最大静摩擦力 μmg cos37° = 2 N 小于重力沿斜面向下的分力 mg sin37° = 3 N，物体不能随带匀速，而是相对带面向下滑动，滑动摩擦力反向沿斜面向上。沿斜面方向：mg sin37° − μmg cos37° = ma₂，得 a₂ = g(sin37° − μcos37°) = 2 m/s²。余下位移 x₂ = 16 − 5 = 11 m，由 x₂ = v t₂ + ½a₂t₂² 得 11 = 10t₂ + t₂²，即 t₂² + 10t₂ − 11 = 0，解得 t₂ = 1 s（另一根 −11 s 舍去）。总时间 t = t₁ + t₂ = 1 + 1 = 2 s。到达底端速度 v_B′ = 10 + 2×1 = 12 m/s。（2）的 v-t 图像为折线：0~1 s 由 (0, 0) 到 (1 s, 10 m/s)，1~2 s 由 (1 s, 10 m/s) 到 (2 s, 12 m/s)；两段面积之和 5 m + 11 m = 16 m，与带长一致。</span>
      </div>
      <div class="row">
        <b>选项判断</b>
        <span>A：顺时针时确实全程以 2 m/s² 匀加速下滑、用时 4 s，正确；B：逆时针时先以 10 m/s² 加速到 10 m/s（1 s、5 m），再以 2 m/s² 走完余下 11 m（1 s），总时间 2 s，正确；C：逆向共速后因 μ = 0.5 &lt; tan37° = 0.75，最大静摩擦力 2 N 小于重力沿斜面向下的分力 3 N，不能随带匀速，而是继续加速下滑，错误；D：顺时针时带面向上运动，物块一直相对带面向下滑动，摩擦力始终向上，不会与带共速，全程以 2 m/s² 匀加速到 8 m/s，错误。答案 AB。</span>
      </div>
      <div class="row">
        <b>方法提炼</b>
        <span>倾斜传送带“双向”问题先确定带面（上表面）的运动方向，再以物块相对带面的速度方向判断滑动摩擦力方向：顺时针时带面向上，物体下滑始终相对带面向下，摩擦力一直向上，全程 a = g(sinθ − μcosθ)；逆时针时带面向下，先相对带面向上（f 向下，a₁′ = g(sinθ + μcosθ)），共速后用 μ 与 tanθ 判断：μ &lt; tanθ 时继续相对带面向下滑动、f 反向，a₂ = g(sinθ − μcosθ)。共速只是转折点，不是终点；列位移方程时注意用余下长度 L − x₁，最后可用 v-t 图面积等于 L 检验。</span>
      </div>
    </template>
  </div>
</template>

<style scoped>
.player {
  background: #1e293b;
  border: 1px solid #334155;
  border-radius: 16px;
  padding: 16px;
  margin: 20px 0;
}
.head {
  display: flex;
  align-items: baseline;
  gap: 12px;
  flex-wrap: wrap;
  margin-bottom: 6px;
}
.title {
  font-weight: 700;
  color: #93c5fd;
  font-size: 15px;
}
.sub {
  font-size: 12px;
  color: #94a3b8;
}
.tabs {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  margin: 8px 0;
}
.tabs button {
  background: #0b1220;
  border: 1px solid #334155;
  color: #94a3b8;
  border-radius: 999px;
  padding: 5px 12px;
  font-size: 12px;
  cursor: pointer;
}
.tabs button.on {
  background: #172554;
  border-color: #3b82f6;
  color: #bfdbfe;
  font-weight: 700;
}
.qbox {
  margin: 8px 0 10px;
  padding: 10px 12px;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 10px;
}
.qtitle {
  font-size: 13px;
  line-height: 1.75;
  color: #e2e8f0;
  margin-bottom: 8px;
}
.formula {
  margin-top: 10px;
  font-family: Consolas, 'Courier New', monospace;
  font-size: 15px;
  color: #fbbf24;
  line-height: 1.65;
}
.analysis-head {
  margin-top: 16px;
  padding-left: 8px;
  border-left: 3px solid #f59e0b;
  font-size: 13.5px;
  font-weight: 700;
  color: #fbbf24;
  letter-spacing: 0.5px;
}
.row {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  align-items: baseline;
  margin-top: 8px;
  padding: 8px 10px;
  background: #0f172a;
  border: 1px solid #334155;
  border-radius: 10px;
  font-size: 12.5px;
  color: #cbd5e1;
  line-height: 1.7;
}
.row b {
  color: #93c5fd;
  flex-shrink: 0;
}
.row.ok {
  border-color: #22c55e;
  background: #052e16;
  color: #bbf7d0;
}
.row.ok b {
  color: #86efac;
}
.row.bad {
  border-color: #ef4444;
  background: #450a0a;
  color: #fecaca;
}
.row.bad b {
  color: #fca5a5;
}
.readout {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 10px;
}
.readout span {
  background: #0b1220;
  border: 1px solid #334155;
  border-radius: 8px;
  padding: 5px 10px;
  font-size: 12px;
  color: #cbd5e1;
  font-family: Consolas, 'Courier New', monospace;
}
.readout span.ok-text {
  border-color: #22c55e;
  color: #86efac;
}
.picks {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
  align-items: center;
  margin-top: 8px;
}
.picks button {
  background: #0b1220;
  border: 1px solid #334155;
  color: #94a3b8;
  border-radius: 999px;
  padding: 5px 12px;
  font-size: 12px;
  cursor: pointer;
}
.picks button.on {
  background: #172554;
  border-color: #3b82f6;
  color: #bfdbfe;
  font-weight: 700;
}
.picks.opts {
  flex-direction: column;
  align-items: stretch;
  gap: 6px;
}
.picks.opts button {
  text-align: left;
  border-radius: 10px;
  padding: 8px 12px;
  font-size: 12.5px;
  line-height: 1.6;
  white-space: normal;
}
.picks.opts button b {
  color: #93c5fd;
}
.picks.opts button.on b {
  color: #dbeafe;
}
.verdict {
  font-size: 12px;
  line-height: 1.6;
}
.verdict.ok {
  color: #86efac;
}
.verdict.bad {
  color: #fca5a5;
}
svg {
  width: 100%;
  height: auto;
  display: block;
  background: #0b1220;
  border-radius: 12px;
  margin-top: 8px;
}
.sliders {
  display: grid;
  gap: 8px;
  margin-top: 10px;
}
.sliders label {
  display: grid;
  grid-template-columns: 240px 1fr;
  gap: 10px;
  align-items: center;
  font-size: 12.5px;
  color: #cbd5e1;
  font-family: Consolas, 'Courier New', monospace;
}
input[type='range'] {
  accent-color: #3b82f6;
}
.note {
  margin-top: 10px;
  font-size: 12.5px;
  color: #94a3b8;
  line-height: 1.7;
}
.nl-stack-panel {
  fill: #0f172a;
  stroke: #334155;
}
.nl-stack-txt {
  fill: #cbd5e1;
}
.nl-stack-accent {
  fill: #fbbf24;
}
.nl-stack-ok {
  fill: #86efac;
}
.nl-stack-ground-force {
  stroke: #34d399;
}
@media (max-width: 640px) {
  .tabs button {
    padding: 4px 10px;
    font-size: 11.5px;
  }
  .sliders label {
    grid-template-columns: 1fr;
    gap: 4px;
  }
  .row {
    flex-direction: column;
    gap: 4px;
  }
}
</style>
