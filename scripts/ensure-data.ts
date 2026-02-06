import fs from 'fs'
import path from 'path'
import { enrichData } from './lib/enrich-data.ts'

const TARGET_PATH = path.join(process.cwd(), 'public/data/korea_districts.json')

if (!fs.existsSync(TARGET_PATH)) {
  console.log('🚚 데이터 파일이 없네요! 초기 생성을 시작합니다...')
  enrichData()
}
