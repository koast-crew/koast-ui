import type { LegendScaleName } from './Legend.types';

/** 범례 한 종류의 색·경계값 정의입니다. 소비자가 바꿀 수 없는 내부 상수입니다. */
export interface LegendScaleDefinition {
  /** 기본 제목입니다. */
  title: string;
  /** 단위입니다. 괄호 없이 적습니다. */
  unit: string;
  /** 구간 경계값입니다. 항상 `colors.length - 1` 개입니다. 낮은 값부터 오름차순입니다. */
  edges: number[];
  /** 구간 색상입니다. 낮은 값 구간부터 높은 값 구간 순서입니다. */
  colors: string[];
}

/**
 * KOAST 해양기상 공통 범례 표준안 v0.1 입니다.
 * 색은 Figma `Data Visualization` 변수와 같은 값입니다. 구간은 `[이상, 미만)` 이고
 * 첫 구간 아래와 마지막 구간 위는 각각 열려 있습니다.
 *
 * - 유의파고: 3m · 5m 를 풍랑특보 기준 수치를 참고해 경계로 둡니다.
 * - 풍속: 14 · 21 m/s 를 풍랑특보 기준 수치를 참고해 경계로 둡니다. 특보 발효 판단에는 지속시간 등 추가 조건이 있어 이 값만으로는 판단할 수 없습니다.
 * - 해수면온도: 25℃ 이상의 고수온 영역을 28 · 30 · 33℃ 로 세분합니다(자체 제안).
 */
export const LEGEND_SCALES: Record<LegendScaleName, LegendScaleDefinition> = {
  waveHeight: {
    title: '유의파고',
    unit: 'm',
    edges: [0.5, 1, 1.5, 2, 2.5, 3, 4, 5, 6, 9],
    colors: [
      '#E4F5FC', '#BDE7F6', '#8ED4EC', '#58BCDD', '#269FC9', '#1284B4',
      '#15659D', '#254C89', '#303675', '#302259', '#1E133C',
    ],
  },
  windSpeed: {
    title: '풍속',
    unit: 'm/s',
    edges: [2, 4, 6, 8, 10, 14, 17, 21, 25, 30],
    colors: [
      '#E1F6F1', '#BAE8DE', '#88D5C8', '#55BDB6', '#2AA2A4', '#15878F',
      '#106B79', '#105265', '#113D50', '#102B3F', '#0A192D',
    ],
  },
  seaSurfaceTemperature: {
    title: '해수면온도',
    unit: '°C',
    edges: [0, 5, 10, 15, 20, 25, 28, 30, 33],
    colors: [
      '#25336E', '#21528F', '#1976AB', '#2D99BA', '#5CB7C1',
      '#94D1CC', '#F6E8B9', '#E8A16B', '#D36C48', '#A43832',
    ],
  },
};
