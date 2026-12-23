import React from 'react';
import {
  MapLegendProps,
  BarLegendData,
  CircleLegendData,
  MarineLegendData,
} from './MapLegend.types';
import Legend from '../Legend';
import {
  getLegendContainerStyles,
  getLegendButtonStyles,
  getLegendColorItemStyles,
} from './MapLegend.styles';
import { twMerge } from '../../utils/twMerge';

/**
 * 범례 바 컴포넌트입니다.
 */
const LegendBar = ({ legendData }: { legendData: BarLegendData }) => {
  return (
    <>
      <div className={twMerge('koast-flex koast-w-full koast-px-[18px]')}>
        {legendData.colors.map((color, index) => (
          <span
            key={`${ color }-${ index }`}
            className={getLegendColorItemStyles(
              index === 0,
              index === legendData.colors.length - 1,
            )}
            style={{
              backgroundColor: color,
              opacity: legendData.opacity ?? 1,
            }}
          />
        ))}
      </div>
      <div className={twMerge('koast-flex koast-w-full koast-justify-between')}>
        {legendData.values.map((value, index) => (
          <span
            key={`${ value }-${ index }`}
            className={twMerge(
              'koast-w-10 koast-text-center koast-text-[12px]',
            )}
          >
            {value}
          </span>
        ))}
      </div>
    </>
  );
};

/**
 * 개별 범례 항목 컴포넌트입니다.
 */
const LegendItems = ({ legendItems }: { legendItems: CircleLegendData[] }) => {
  return (
    <div className={twMerge('koast-flex koast-items-center')}>
      {legendItems.map((item, index) => (
        <div
          key={`${ item.color }-${ index }`}
          className={twMerge(
            'koast-flex koast-flex-1 koast-items-center koast-gap-1',
          )}
        >
          <span
            className={twMerge('koast-size-5 koast-rounded-full')}
            style={{
              backgroundColor: item.color,
              opacity: item.opacity ?? 1,
            }}
          />
          <span className={twMerge('koast-shrink-0')}>{item.value}</span>
        </div>
      ))}
    </div>
  );
};

/**
 * @koast/ui MapLegend(지도 범례) 컴포넌트입니다.
 * 지도 위에 띄우는 레이어 선택 툴바와 범례 패널입니다. 연속값은 bar, 분류값은 circle 로 표시합니다.
 *
 * @param {ToolbarButton[]} props.toolbarButtons - 레이어 선택 버튼 목록 : ToolbarButton[]
 * @param {string} props.selectedLayerId - 현재 선택된 레이어 id : string
 * @param {Record<string, BarLegendData | CircleLegendData[] | MarineLegendData>} props.legendData - 레이어 id 를 키로 하는 범례 데이터 : Record
 * @param {(id: string) => void} [props.onLayerSelect] - 레이어를 고를 때 : (id) => void
 * @param {'bar' | 'circle' | 'marine'} [props.legendType='bar'] - 범례 표시 방식 : 'bar' | 'circle' | 'marine'
 * @param {boolean} [props.open=true] - 범례 표시 여부 : boolean
 * @param {() => void} [props.onClose] - 닫기 버튼 클릭 핸들러 : () => void
 * @param {string} [props.title] - 범례 제목 : string
 * @param {string[]} [props.excludeButtonIds] - 범례를 띄우지 않을 버튼 id 목록 : string[]
 * @param {string} [props.className] - 레이아웃 조정용 CSS 클래스 : string
 *
 * @example
 * ```tsx
 * <MapLegend
 *   selectedLayerId={layerId}
 *   onLayerSelect={setLayerId}
 *   toolbarButtons={[{ id: 'sst', label: '수온', icon: <Thermometer /> }]}
 *   legendData={{ sst: { colors: ['#2563eb', '#ef4444'], values: ['0', '30'] } }}
 * />
 *
 * // 해양기상 공통 범례 (색·구간은 scale 이 정함)
 * <MapLegend
 *   legendType="marine"
 *   selectedLayerId="hs"
 *   toolbarButtons={[{ id: 'hs', label: '유의파고' }]}
 *   legendData={{ hs: { scale: 'waveHeight' } }}
 * />
 *
 * // 분류값 범례
 * <MapLegend
 *   legendType="circle"
 *   selectedLayerId="grade"
 *   toolbarButtons={[{ id: 'grade', label: '등급' }]}
 *   legendData={{ grade: [{ color: '#16a34a', value: '양호' }] }}
 * />
 * ```
 */
export const MapLegend = (props: MapLegendProps) => {
  const {
    title = '범례',
    toolbarButtons,
    legendData,
    selectedLayerId,
    legendType = 'bar',
    onLayerSelect,
    onClose,
    open = true,
    className = '',
    excludeButtonIds = [],
  } = props;
  // 범례가 보이지 않으면 null 반환
  if (!open) return null;

  // 제외할 버튼 ID 집합 생성
  const excludeSet = new Set(excludeButtonIds);

  // 현재 선택된 레이어의 범례 데이터
  const currentLegendData = legendData[selectedLayerId];

  // 범례 데이터 렌더링
  const renderLegend = () => {
    if (!currentLegendData) return null;

    if (
      legendType === 'bar'
      && 'colors' in currentLegendData
      && 'values' in currentLegendData
    ) {
      return <LegendBar legendData={currentLegendData as BarLegendData} />;
    } else if (legendType === 'circle' && Array.isArray(currentLegendData)) {
      return (
        <LegendItems legendItems={currentLegendData as CircleLegendData[]} />
      );
    }

    if (
      legendType === 'marine'
      && 'scale' in currentLegendData
    ) {
      const marine = currentLegendData as MarineLegendData;
      return (
        <Legend
          scale={marine.scale}
          scaleType={marine.scaleType}
          size={marine.size ?? 'compact'}
          description={marine.description}
          surface={'bare'}
          showTitle={false}
        />
      );
    }

    console.log('Legend type or data mismatch:', {
      legendType,
      currentLegendData,
    });
    return null;
  };

  return (
    <div className={getLegendContainerStyles(className)}>
      <div
        className={twMerge(
          'koast-flex koast-h-8 koast-w-full koast-items-center koast-justify-between koast-font-bold',
        )}
      >
        <span>{title}</span>
        {onClose && (
          <button type={'button'} onClick={onClose} aria-label={'Close legend'}>
            <svg
              xmlns={'http://www.w3.org/2000/svg'}
              width={'16'}
              height={'16'}
              viewBox={'0 0 24 24'}
              fill={'none'}
              stroke={'currentColor'}
              strokeWidth={'2'}
              strokeLinecap={'round'}
              strokeLinejoin={'round'}
            >
              <line x1={'18'} y1={'6'} x2={'6'} y2={'18'} />
              <line x1={'6'} y1={'6'} x2={'18'} y2={'18'} />
            </svg>
          </button>
        )}
      </div>
      <div
        className={twMerge(
          'koast-flex koast-flex-col koast-gap-2 koast-pt-2 koast-text-sm',
        )}
      >
        <div className={twMerge('koast-flex koast-flex-wrap koast-gap-2')}>
          {toolbarButtons
            .flat()
            .filter((btn) => !excludeSet.has(btn.id))
            .map((btn) => (
              <button
                key={btn.id}
                className={getLegendButtonStyles(selectedLayerId === btn.id)}
                onClick={() => onLayerSelect?.(btn.id)}
                aria-pressed={selectedLayerId === btn.id}
              >
                {btn.icon && (
                  <span className={twMerge('koast-inline-flex')}>
                    {btn.icon}
                  </span>
                )}
                <span>{btn.label}</span>
              </button>
            ))}
        </div>
        <div
          className={twMerge(
            'koast-mt-2 koast-flex koast-w-full koast-flex-col koast-gap-2',
          )}
        >
          {renderLegend()}
        </div>
      </div>
    </div>
  );
};

export default MapLegend;
