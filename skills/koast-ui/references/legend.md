# Legend

Legend(해양기상 범례) 컴포넌트입니다. 유의파고·풍속·해수면온도의 KOAST 공통 색 범례를 가로·세로로 그립니다. 색과 구간은 데이터 종류(`scale`)가 정하므로 소비자가 색을 지정할 수 없습니다. 숫자는 칩 가운데가 아니라 색 구간의 **경계**에 놓입니다.

```tsx
import { Legend } from '@koast/ui';
```

## 사용 예

```tsx
<Legend scale="waveHeight" />

<Legend scale="windSpeed" direction="vertical" size="compact" surface="bare" />

<Legend scale="seaSurfaceTemperature" scaleType="continuous" description="고수온 영역 세분화" />
```

## Props

### `LegendProps`

| prop | 타입 | 기본값 | 설명 |
| :-- | :-- | :-- | :-- |
| `scale` *(필수)* | `LegendScaleName` | — | 표시할 데이터 종류입니다. 색과 구간은 이 값으로 정해지며 직접 지정할 수 없습니다. |
| `direction` | `LegendDirection` | `'horizontal'` | 배치 방향입니다. vertical 은 높은 값이 위에 놓입니다. |
| `size` | `LegendSize` | `'default'` | 크기입니다. |
| `surface` | `LegendSurface` | `'card'` | 바깥 면 처리입니다. |
| `scaleType` | `LegendScaleType` | `'stepped'` | 색 표현 방식입니다. |
| `title` | `string` | — | 제목을 바꿉니다. 생략하면 데이터 종류의 기본 제목(예: 유의파고)입니다. |
| `showTitle` | `boolean` | `true` | 제목 표시 여부입니다. |
| `showUnit` | `boolean` | `true` | 단위 표시 여부입니다. 단위 문구는 데이터 종류가 정합니다. |
| `description` | `string` | — | 색 막대 아래에 놓일 보조 설명입니다. 생략하면 표시하지 않습니다. |
| `showTicks` | `boolean` | `true` | 경계 눈금 표시 여부입니다. |
| `showLabels` | `boolean` | `true` | 경계값 숫자 표시 여부입니다. |
| `className` | `string` | — | 위치·너비 같은 레이아웃 조정용입니다. 색상은 지정할 수 없습니다. |

## 타입

| 이름 | 값 | 설명 |
| :-- | :-- | :-- |
| `LegendScaleName` | `'waveHeight' \| 'windSpeed' \| 'seaSurfaceTemperature'` | Figma `Part/Color Scale` 의 **Preset** 축입니다. Wave Height / Wind Speed / Sea Surface Temperature 에 대응합니다. |
| `LegendDirection` | `'horizontal' \| 'vertical'` | Figma 의 **Direction** 축입니다. |
| `LegendSize` | `'default' \| 'compact'` | Figma 의 **Size** 축입니다. default 는 칩 32×14, compact 는 24×10 입니다(가로 기준). |
| `LegendSurface` | `'card' \| 'bare'` | Figma 의 **Surface** 축입니다. card 는 테두리·배경·안쪽 여백이 있고, bare 는 범례만 그립니다(지도·카드 위에 직접 올릴 때). |
| `LegendScaleType` | `'stepped' \| 'continuous'` | Figma 의 **Scale** 축입니다. stepped 는 구간별 단색, continuous 는 같은 색 기준점을 이은 그라디언트입니다. |

## 규칙

- 색은 `color` / `status` / `variant` 같은 정해진 intent 로만 지정합니다. `className` 으로 색 클래스를 넣지 마세요.
- `className` 은 너비·여백·정렬 같은 레이아웃 조정에만 씁니다.

