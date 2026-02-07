export const generateWeatherChart = (data: number[], height: number, itemWidth: number) => {
  if (data.length === 0) return { curvePath: '', points: [] }

  const minTemp = Math.min(...data)
  const maxTemp = Math.max(...data)
  const range = maxTemp - minTemp || 5 // 기온 차가 없을 때를 대비한 기본값 5

  const points = data.map((temp, i) => ({
    // 각 아이템의 중앙(28px)에 점이 오도록 계산
    x: i * itemWidth + 28,
    // 높이의 10%~90% 사이에서만 움직이도록 여백(padding) 부여
    y: height * 0.9 - ((temp - minTemp) / range) * (height * 0.8)
  }))

  const curvePath = points.reduce((acc, point, i) => {
    if (i === 0) return `M ${point.x},${point.y}`
    return `${acc} L ${point.x},${point.y}`
  }, '')

  return { curvePath, points }
}
