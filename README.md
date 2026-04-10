# Temperature Charts Gallery

다양한 스타일의 온도 차트 20종류를 보여주는 Gallery 페이지입니다.

## Overview

- **데이터**: 24시간 (00:00-23:00) 시간별 온도 + 체감온도
- **배경**: 깔끔한 블랙 (#0a0a0a)
- **프레임워크**: React + Vite + Recharts

## Charts List

### Line Charts (1-10)

| # | Chart Type | Style | Colors |
|---|-----------|------|--------|
| 1 | Simple Line | 기본 선 그래프 | Ocean Blue |
| 2 | Smooth Area | 부드러운 영역 채움 | Sunset |
| 3 | Gradient Area | 그라데이션 영역 | Forest |
| 4 | Dashed Line | 점선 스타일 | Berry |
| 5 | Step Line | 계단형 선 | Coral |
| 6 | Multi-line | 다중 선 (온도+체감) | Mint |
| 7 | Line with Points | 점 포함 선 | Lavender |
| 8 | Curved Spline | 곡선 보간 | Slate |
| 9 | stacked Area | 누적 영역 | Peach |
| 10 | Baseline Area | 중첩 영역 | Teal |

### Pie/Radial Charts (11-20)

| # | Chart Type | Style | Colors |
|---|-----------|------|--------|
| 11 | Simple Pie | 기본 파이 | Rose |
| 12 | Donut | 도넛 형태 (구멍 있음) | Amber |
| 13 | Donut with Center | 중앙 텍스트 포함 | Violet |
| 14 | Half Pie | 반원 파이 | Sky |
| 15 | Half Donut | 반원 도넛 | Emerald |
| 16 | Radial Bar | 방사형 막대 | Crimson |
| 17 | Nested Donut | 중첩 도넛 | Sand |
| 18 | Gauge | 게이지 형태 | Onyx |
| 19 | Horizontal Bar | 가로 막대 | Gold |
| 20 | Column Bar | 세로 막대 | Aqua |

## Features

- **마우스 오버 효과**: 파이 차트 조각 위에 마우스를 올리면 해당 조각이 살짝 튀어 나옴 (scale 1.06)
- **애니메이션**: 각 카드 로드 시 페이드인 효과
- **반응형**: 화면 크기에 따라 4 → 3 → 2 → 1 열 그리드

## Color Palettes

각 차트마다 고유한 원색 팔레트 사용:

```
Ocean:     #0077b6, #00b4d8, #90e0ef
Sunset:    #f77f00, #fcbf49, #ea560d
Forest:   #2d6a4f, #40916c, #52b788
Berry:    #7b2cbf, #9d4edd, #c77dff
Coral:    #ff6b6b, #ee5a5a, #ff8e8e
Mint:     #06d6a0, #118ab2, #06efac
Lavender: #8338ec, #3a86ff, #ff006e
Slate:    #64748b, #94a3b8, #cbd5e1
Peach:    #ffbe0b, #fb5607, #ff006e
Teal:     #0d9488, #14b8a6, #2dd4bf
Rose:     #f43f5e, #fb7185, #fda4af
Amber:    #f59e0b, #fbbf24, #fcd34d
Violet:   #7c3aed, #8b5cf6, #a78bfa
Sky:      #0ea5e9, #38bdf8, #7dd3fc
Emerald:  #059669, #10b981, #34d399
Crimson:  #dc2626, #ef4444, #f87171
Sand:     #78716c, #a8a29e, #d6d3d1
Onyx:     #374151, #4b5563, #6b7280
Gold:     #eab308, #facc15, #fde047
Aqua:     #0891b2, #22d3ee, #67e8f9
```

## Run

```bash
cd temp-charts
npm install
npm run dev
```

브라우저에서 `http://localhost:5173` 열기

## Build

```bash
npm run build
```

`dist/` 폴더에 프로덕션 빌드 생성