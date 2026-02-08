import path from 'path'
import fs from 'fs'

const RAW_JSON_PATH = path.join(process.cwd(), 'scripts/data/korea_districts.json')
const RAW_CSV_PATH = path.join(process.cwd(), 'scripts/data/coords.csv')
const OUTPUT_PATH = path.join(process.cwd(), 'public/data/korea_districts.json')

export function enrichData() {
  console.log('🚀 데이터 가공 시작...')

  const districts = JSON.parse(fs.readFileSync(RAW_JSON_PATH, 'utf-8'))
  const csvRaw = fs.readFileSync(RAW_CSV_PATH, 'utf-8').split('\n')

  const coordMap = {}
  const sigunguFallback = {} // 구 단위 중심점
  const sidoFallback = {} // 시/도 단위 중심점

  csvRaw.forEach((line, idx) => {
    if (idx === 0) return // 헤더 스킵
    const parts = line.split(',')
    if (parts.length < 15) return

    const [sido, sigungu, dong, lat, lon] = [
      parts[2]?.trim(),
      parts[3]?.trim(),
      parts[4]?.trim(),
      parseFloat(parts[14]), // 위도(초/100)
      parseFloat(parts[13]) // 경도(초/100)
    ]

    if (!isNaN(lat) && !isNaN(lon)) {
      const latFixed = parseFloat(lat.toFixed(4))
      const lonFixed = parseFloat(lon.toFixed(4))

      if (dong) coordMap[`${sido}-${sigungu}-${dong}`] = { lat: latFixed, lon: lonFixed }
      else if (sigungu) sigunguFallback[`${sido}-${sigungu}`] = { lat: latFixed, lon: lonFixed }
      else if (sido) sidoFallback[sido] = { lat: latFixed, lon: lonFixed }
    }
  })

  const result = districts
    .map((id) => {
      const parts = id.split('-')
      const sido = parts[0]
      const sigungu = parts[1] || ''
      const dong = parts[2] || ''

      const coords =
        coordMap[`${sido}-${sigungu}-${dong}`] ||
        sigunguFallback[`${sido}-${sigungu}`] ||
        sidoFallback[sido]

      if (!coords) return null
      return [id, coords.lat, coords.lon]
    })
    .filter(Boolean)

  // 디렉토리 생성
  const dir = path.dirname(OUTPUT_PATH)
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })

  // 공백 제거하여 용량 최소화
  fs.writeFileSync(OUTPUT_PATH, JSON.stringify(result))

  console.log(`✅ 가공 완료! 총 ${result.length}건이 저장되었습니다.`)
  console.log(`📍 위치: ${OUTPUT_PATH}`)
}
