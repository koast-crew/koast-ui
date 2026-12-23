/** Figma `Part/Color Scale` 의 **Preset** 축입니다. Wave Height / Wind Speed / Sea Surface Temperature 에 대응합니다. */
export type LegendScaleName = 'waveHeight' | 'windSpeed' | 'seaSurfaceTemperature';

/** Figma 의 **Direction** 축입니다. */
export type LegendDirection = 'horizontal' | 'vertical';

/** Figma 의 **Size** 축입니다. default 는 칩 32×14, compact 는 24×10 입니다(가로 기준). */
export type LegendSize = 'default' | 'compact';

/** Figma 의 **Surface** 축입니다. card 는 테두리·배경·안쪽 여백이 있고, bare 는 범례만 그립니다(지도·카드 위에 직접 올릴 때). */
export type LegendSurface = 'card' | 'bare';

/** Figma 의 **Scale** 축입니다. stepped 는 구간별 단색, continuous 는 같은 색 기준점을 이은 그라디언트입니다. */
export type LegendScaleType = 'stepped' | 'continuous';

export interface LegendProps {
  /**
   * 표시할 데이터 종류입니다. 색과 구간은 이 값으로 정해지며 직접 지정할 수 없습니다.
   */
  scale: LegendScaleName;

  /** 배치 방향입니다. vertical 은 높은 값이 위에 놓입니다. @default 'horizontal' */
  direction?: LegendDirection;

  /** 크기입니다. @default 'default' */
  size?: LegendSize;

  /** 바깥 면 처리입니다. @default 'card' */
  surface?: LegendSurface;

  /** 색 표현 방식입니다. @default 'stepped' */
  scaleType?: LegendScaleType;

  /** 제목을 바꿉니다. 생략하면 데이터 종류의 기본 제목(예: 유의파고)입니다. */
  title?: string;

  /** 제목 표시 여부입니다. @default true */
  showTitle?: boolean;

  /** 단위 표시 여부입니다. 단위 문구는 데이터 종류가 정합니다. @default true */
  showUnit?: boolean;

  /** 색 막대 아래에 놓일 보조 설명입니다. 생략하면 표시하지 않습니다. */
  description?: string;

  /** 경계 눈금 표시 여부입니다. @default true */
  showTicks?: boolean;

  /** 경계값 숫자 표시 여부입니다. @default true */
  showLabels?: boolean;

  /** 위치·너비 같은 레이아웃 조정용입니다. 색상은 지정할 수 없습니다. */
  className?: string;
}
