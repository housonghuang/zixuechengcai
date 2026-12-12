import { computed, ref } from 'vue'

export function useViewport(
  baseX: () => [number, number],
  baseY: () => [number, number],
  minZoom = 0.25,
  maxZoom = 8
) {
  const zoom = ref(1)

  const centerX = computed(() => {
    const [a, b] = baseX()
    return (a + b) / 2
  })
  const centerY = computed(() => {
    const [a, b] = baseY()
    return (a + b) / 2
  })
  const spanX = computed(() => {
    const [a, b] = baseX()
    return b - a
  })
  const spanY = computed(() => {
    const [a, b] = baseY()
    return b - a
  })

  const xMin = computed(() => centerX.value - spanX.value / (2 * zoom.value))
  const xMax = computed(() => centerX.value + spanX.value / (2 * zoom.value))
  const yMin = computed(() => centerY.value - spanY.value / (2 * zoom.value))
  const yMax = computed(() => centerY.value + spanY.value / (2 * zoom.value))

  function zoomIn() {
    zoom.value = Math.min(maxZoom, +(zoom.value * 1.25).toFixed(2))
  }
  function zoomOut() {
    zoom.value = Math.max(minZoom, +(zoom.value / 1.25).toFixed(2))
  }
  function reset() {
    zoom.value = 1
  }
  function onWheel(e: WheelEvent) {
    if (e.deltaY < 0) zoomIn()
    else zoomOut()
  }

  return { zoom, xMin, xMax, yMin, yMax, zoomIn, zoomOut, reset, onWheel }
}
