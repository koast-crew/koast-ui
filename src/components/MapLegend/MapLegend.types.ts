import React from 'react';
import type { LegendScaleName, LegendScaleType, LegendSize } from '../Legend/Legend.types';

/**
 * 바 형태 범례에 표시될 데이터 형식을 정의합니다.
 */
export interface BarLegendData {
  /**
   * 범례에 표시될 색상 배열입니다.
   */
  colors: string[];

  /**
   * 범례에 표시될 값 배열입니다.
   */
  values: string[];

  /**
   * 범례 색상의 투명도입니다.
   * @default 1
   */
  opacity?: number;
}

/**
 * 개별 범례 항목에 표시될 데이터 형식을 정의합니다.
 */
export interface CircleLegendData {
  /**
   * 범례 항목의 색상입니다.
   */
  color: string;

  /**
   * 범례 항목의 값입니다.
   */
  value: string;

  /**
   * 범례 항목 색상의 투명도입니다.
   * @default 1
   */
  opacity?: number;
}

/**
 * KOAST 해양기상 공통 범례(`Legend`)로 그릴 레이어의 데이터 형식입니다.
 * 색과 구간은 scale 프리셋이 정하므로 색을 넘기지 않습니다.
 */
export interface MarineLegendData {
  /**
   * 표시할 해양기상 범례 종류입니다.
   */
  scale: LegendScaleName;

  /**
   * 색 표현 방식입니다.
   * @default 'stepped'
   */
  scaleType?: LegendScaleType;

  /**
   * 범례 크기입니다. 지도 위 패널이라 기본은 compact 입니다.
   * @default 'compact'
   */
  size?: LegendSize;

  /**
   * 색 막대 아래에 놓일 보조 설명입니다.
   */
  description?: string;
}

/**
 * 범례 표시 타입을 정의합니다.
 */
export type LegendType = 'bar' | 'circle' | 'marine';

/**
 * 툴바 버튼 항목을 정의합니다.
 */
export interface ToolbarButton {
  /**
   * 버튼의 고유 식별자입니다.
   */
  id: string;

  /**
   * 버튼에 표시될 텍스트입니다.
   */
  label: string;

  /**
   * 버튼에 표시될 아이콘입니다.
   */
  icon?: React.ReactNode;
}

/**
 * MapLegend 컴포넌트의 속성을 정의하는 인터페이스입니다.
 */
export interface MapLegendProps {
  /**
   * 범례의 표시 여부를 결정합니다.
   * @default true
   */
  open?: boolean;

  /**
   * 범례 닫기 버튼 클릭 시 호출될 함수입니다.
   */
  onClose?: () => void;

  /**
   * 현재 선택된 레이어 ID입니다.
   */
  selectedLayerId: string;

  /**
   * 레이어 선택 시 호출될 함수입니다.
   */
  onLayerSelect?: (id: string) => void;

  /**
   * 툴바에 놓일 버튼 배열입니다. 배열 순서가 그대로 표시 순서입니다.
   */
  toolbarButtons: ToolbarButton[];

  /**
   * 범례 데이터를 포함하는 객체입니다.
   * 키는 레이어 ID와 일치해야 합니다.
   */
  legendData: Record<string, BarLegendData | CircleLegendData[] | MarineLegendData>;

  /**
   * 범례 컨테이너에 추가할 CSS 클래스명입니다.
   */
  className?: string;

  /**
   * 범례 제목입니다.
   * @default '범례'
   */
  title?: string;

  /**
   * 필터링할 버튼 ID 배열입니다.
   * 이 배열에 포함된 ID를 가진 버튼은 표시되지 않습니다.
   * @default []
   */
  excludeButtonIds?: string[];

  /**
   * 범례 표시 타입입니다.
   * 'bar': 연속된 색상 막대 형태로 표시합니다.
   * 'circle': 개별 항목을 원형과 텍스트로 표시합니다.
   * 'marine': KOAST 해양기상 공통 범례(유의파고·풍속·해수면온도)를 표시합니다. 데이터는 MarineLegendData 입니다.
   * @default 'bar'
   */
  legendType?: LegendType;
}
