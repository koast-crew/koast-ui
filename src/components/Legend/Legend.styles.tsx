import { twMerge } from '../../utils/twMerge';
import type { LegendSize, LegendSurface } from './Legend.types';

/** Figma `Legend / Marine Weather` 의 치수입니다. long 은 색 막대 진행 방향 칩 길이, thick 은 막대 두께입니다. */
export const SIZE_METRICS: Record<
  LegendSize,
  { long: { horizontal: number; vertical: number }; thick: number }
> = {
  default: { long: { horizontal: 32, vertical: 24 }, thick: 14 },
  compact: { long: { horizontal: 24, vertical: 18 }, thick: 10 },
};

/** 눈금 영역 두께(6px) 안에서 눈금 길이는 4px 입니다. */
export const TICK_AREA = 6;
export const TICK_LENGTH = 4;

const ROOT_BASE = 'koast-m-0 koast-inline-flex koast-flex-col koast-box-border';

const ROOT_SIZES: Record<LegendSize, string> = {
  default: 'koast-gap-3',
  compact: 'koast-gap-2',
};

const ROOT_SURFACES: Record<LegendSurface, Record<LegendSize, string>> = {
  card: {
    default: 'koast-rounded-lg koast-bg-primary koast-p-4 koast-ring-1 koast-ring-inset koast-ring-secondary',
    compact: 'koast-rounded-lg koast-bg-primary koast-p-3 koast-ring-1 koast-ring-inset koast-ring-secondary',
  },
  bare: { default: '', compact: '' },
};

export const getLegendRootStyles = (
  size: LegendSize,
  surface: LegendSurface,
  className: string = '',
) => twMerge(ROOT_BASE, ROOT_SIZES[size], ROOT_SURFACES[surface][size], className);

export const TITLE_ROW = 'koast-flex koast-items-center koast-gap-1';

export const getTitleStyles = (size: LegendSize) =>
  twMerge(
    'koast-font-semibold koast-text-primary',
    size === 'default' ? 'koast-text-base koast-leading-6' : 'koast-text-sm koast-leading-5',
  );

export const getUnitStyles = (size: LegendSize) =>
  twMerge(
    'koast-font-normal koast-text-secondary',
    size === 'default' ? 'koast-text-sm koast-leading-5' : 'koast-text-xs koast-leading-4',
  );

export const getLabelStyles = (size: LegendSize) =>
  twMerge(
    'koast-font-medium koast-text-primary koast-whitespace-nowrap',
    size === 'default' ? 'koast-text-sm koast-leading-5' : 'koast-text-xs koast-leading-4',
  );

export const DESCRIPTION = 'koast-text-xs koast-leading-[17px] koast-text-tertiary';
