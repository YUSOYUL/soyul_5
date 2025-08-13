import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/soyul_5/',        // 저장소 이름과 동일해야 함
  build: { outDir: 'docs' } // 빌드 결과를 docs에 생성
})
