import type { Meta, StoryObj } from '@storybook/react';
import { Legend } from './Legend';
import type { LegendScaleName } from './Legend.types';

const SCALES: LegendScaleName[] = ['waveHeight', 'windSpeed', 'seaSurfaceTemperature'];

const meta: Meta<typeof Legend> = {
  title: 'Components/Legend',
  component: Legend,
  parameters: { layout: 'centered' },
  tags: ['autodocs'],
  args: {
    scale: 'waveHeight',
    direction: 'horizontal',
    size: 'default',
    surface: 'card',
    scaleType: 'stepped',
    showTitle: true,
    showUnit: true,
    showTicks: true,
    showLabels: true,
  },
  argTypes: {
    scale: {
      control: 'radio',
      options: SCALES,
      description: 'Figma `Part/Color Scale` 의 **Preset** 축입니다. 색과 구간은 이 값이 정합니다.',
    },
    direction: { control: 'radio', options: ['horizontal', 'vertical'], description: 'Figma 의 **Direction** 축입니다. vertical 은 높은 값이 위입니다.' },
    size: { control: 'radio', options: ['default', 'compact'], description: 'Figma 의 **Size** 축입니다.' },
    surface: { control: 'radio', options: ['card', 'bare'], description: 'Figma 의 **Surface** 축입니다.' },
    scaleType: { control: 'radio', options: ['stepped', 'continuous'], description: 'Figma 의 **Scale** 축입니다.' },
  },
};

export default meta;
type Story = StoryObj<typeof Legend>;

export const Playground: Story = {};

export const WaveHeight: Story = { args: { scale: 'waveHeight', description: '풍랑특보 기준 3m·5m 반영' } };

export const WindSpeed: Story = { args: { scale: 'windSpeed', description: '풍랑특보 기준 14·21m/s 참고' } };

export const SeaSurfaceTemperature: Story = { args: { scale: 'seaSurfaceTemperature', description: '고수온 영역 구간 세분화' } };

export const Vertical: Story = { args: { direction: 'vertical' } };

export const Compact: Story = { args: { size: 'compact' } };

export const Bare: Story = { args: { surface: 'bare' } };

export const Continuous: Story = { args: { scaleType: 'continuous', scale: 'seaSurfaceTemperature' } };

export const AllScales: Story = {
  parameters: { layout: 'padded' },
  render: (args) => (
    <div className={'koast-flex koast-flex-col koast-gap-4'}>
      {SCALES.map((scale) => (
        <Legend key={scale} {...args} scale={scale} />
      ))}
    </div>
  ),
};
