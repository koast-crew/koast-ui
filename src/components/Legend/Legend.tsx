import React from 'react';
import { LEGEND_SCALES } from './Legend.scales';
import type { LegendProps } from './Legend.types';
import {
  DESCRIPTION,
  SIZE_METRICS,
  TICK_AREA,
  TICK_LENGTH,
  TITLE_ROW,
  getLabelStyles,
  getLegendRootStyles,
  getTitleStyles,
  getUnitStyles,
} from './Legend.styles';

/**
 * @koast/ui Legend(해양기상 범례) 컴포넌트입니다.
 * 유의파고·풍속·해수면온도의 KOAST 공통 색 범례를 가로·세로로 그립니다.
 * 색과 구간은 데이터 종류(`scale`)가 정하므로 소비자가 색을 지정할 수 없습니다.
 * 숫자는 칩 가운데가 아니라 색 구간의 **경계**에 놓입니다.
 *
 * @param {'waveHeight' | 'windSpeed' | 'seaSurfaceTemperature'} props.scale - 데이터 종류 : 'waveHeight' | 'windSpeed' | 'seaSurfaceTemperature'
 * @param {'horizontal' | 'vertical'} [props.direction='horizontal'] - 배치 방향 : 'horizontal' | 'vertical'
 * @param {'default' | 'compact'} [props.size='default'] - 크기 : 'default' | 'compact'
 * @param {'card' | 'bare'} [props.surface='card'] - 바깥 면 처리 : 'card' | 'bare'
 * @param {'stepped' | 'continuous'} [props.scaleType='stepped'] - 구간별 단색 / 연속 그라디언트 : 'stepped' | 'continuous'
 * @param {string} [props.title] - 제목 (생략하면 기본 제목) : string
 * @param {boolean} [props.showTitle=true] - 제목 표시 여부 : boolean
 * @param {boolean} [props.showUnit=true] - 단위 표시 여부 : boolean
 * @param {string} [props.description] - 보조 설명 : string
 * @param {boolean} [props.showTicks=true] - 경계 눈금 표시 여부 : boolean
 * @param {boolean} [props.showLabels=true] - 경계값 숫자 표시 여부 : boolean
 * @param {string} [props.className] - 레이아웃 조정용 CSS 클래스 (색상 지정 불가) : string
 *
 * @example
 * ```tsx
 * <Legend scale="waveHeight" />
 *
 * <Legend scale="windSpeed" direction="vertical" size="compact" surface="bare" />
 *
 * <Legend scale="seaSurfaceTemperature" scaleType="continuous" description="고수온 영역 세분화" />
 * ```
 */
export const Legend = ({
  scale,
  direction = 'horizontal',
  size = 'default',
  surface = 'card',
  scaleType = 'stepped',
  title,
  showTitle = true,
  showUnit = true,
  description,
  showTicks = true,
  showLabels = true,
  className = '',
}: LegendProps) => {
  const def = LEGEND_SCALES[scale];
  const vertical = direction === 'vertical';
  const { thick, long: longBy } = SIZE_METRICS[size];
  const long = longBy[direction];
  const count = def.colors.length;
  const heading = title ?? def.title;

  // 세로는 높은 값이 위입니다. 색·눈금·숫자를 같은 순서로 뒤집습니다.
  const colors = vertical ? [...def.colors].reverse() : def.colors;
  const edges = vertical ? [...def.edges].reverse() : def.edges;

  const barStyle: React.CSSProperties = vertical
    ? { width: thick, height: long * count }
    : { width: long * count, height: thick };

  const gradient = `linear-gradient(${ vertical ? 'to top' : 'to right' }, ${ def.colors.join(', ') })`;

  // 경계 위에 놓이도록 첫 칸을 칩 반 개만큼 밀고, 각 칸을 칩 하나 크기로 둡니다.
  const edgeTrackStyle = (thickness: number): React.CSSProperties =>
    vertical
      ? { width: thickness, height: long * count, paddingTop: long / 2, boxSizing: 'border-box' }
      : { height: thickness, width: long * count, paddingLeft: long / 2, boxSizing: 'border-box' };

  const cellStyle: React.CSSProperties = vertical
    ? { height: long, flexShrink: 0 }
    : { width: long, flexShrink: 0 };

  const showUnitText = showUnit && def.unit;

  return (
    <figure
      role={'group'}
      aria-label={`${ heading }${ showUnitText ? ` (${ def.unit })` : '' } 범례`}
      className={getLegendRootStyles(size, surface, className)}
    >
      {(showTitle || showUnitText) && (
        <figcaption className={TITLE_ROW}>
          {showTitle && <span className={getTitleStyles(size)}>{heading}</span>}
          {showUnitText && (
            <span className={getUnitStyles(size)}>{`(${ def.unit })`}</span>
          )}
        </figcaption>
      )}

      <div
        className={vertical ? 'koast-flex koast-flex-row' : 'koast-flex koast-flex-col'}
      >
        <div
          className={vertical ? 'koast-flex koast-flex-col' : 'koast-flex'}
          style={{
            ...barStyle,
            borderRadius: 3,
            overflow: 'hidden',
            ...(scaleType === 'continuous' ? { backgroundImage: gradient } : {}),
          }}
          aria-hidden
        >
          {scaleType === 'stepped'
          && colors.map((color) => (
            <span
              key={color}
              style={{
                ...cellStyle,
                ...(vertical ? { width: thick } : { height: thick }),
                backgroundColor: color,
              }}
            />
          ))}
        </div>

        {showTicks && (
          <div
            className={vertical ? 'koast-flex koast-flex-col' : 'koast-flex'}
            style={edgeTrackStyle(TICK_AREA)}
            aria-hidden
          >
            {edges.map((edge) => (
              <span
                key={edge}
                className={'koast-flex'}
                style={{
                  ...cellStyle,
                  ...(vertical
                    ? { alignItems: 'center', justifyContent: 'flex-start' }
                    : { justifyContent: 'center', alignItems: 'flex-start' }),
                }}
              >
                <span
                  className={'koast-block koast-bg-inverse-bolder'}
                  style={
                    vertical
                      ? { width: TICK_LENGTH, height: 1 }
                      : { width: 1, height: TICK_LENGTH }
                  }
                />
              </span>
            ))}
          </div>
        )}

        {showLabels && (
          <div
            className={vertical ? 'koast-flex koast-flex-col' : 'koast-flex'}
            style={{
              boxSizing: 'border-box',
              ...(vertical
                ? { height: long * count, paddingTop: long / 2, paddingLeft: showTicks ? 4 : 8 }
                : { width: long * count, paddingLeft: long / 2, paddingTop: 2 }),
            }}
          >
            {edges.map((edge) => (
              <span
                key={edge}
                className={getLabelStyles(size)}
                style={{
                  ...cellStyle,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: vertical ? 'flex-start' : 'center',
                }}
              >
                {edge}
              </span>
            ))}
          </div>
        )}
      </div>

      {description && <figcaption className={DESCRIPTION}>{description}</figcaption>}
    </figure>
  );
};

export default Legend;
