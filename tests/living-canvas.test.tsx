import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { LivingSceneCanvas } from '@/components/scene/LivingSceneCanvas';
import { getSceneBySlug } from '@/data/scenes';

describe('LivingSceneCanvas', () => {
  it('renders interactive hotspots for objects and actions and fires onSelectHotspot', () => {
    const scene = getSceneBySlug('kitchen-vocabulary')!;
    const onSelect = vi.fn();
    render(
      <LivingSceneCanvas
        scene={scene}
        selectedId={null}
        masteredIds={new Set(['kitchen-counter'])}
        blindMode={false}
        showChinese={true}
        locale="zh-CN"
        onSelectHotspot={onSelect}
      />
    );
    const firstHotspot = screen.getByRole('button', { name: new RegExp(`^${scene.hotspots[0].badge}\\b`) });
    fireEvent.click(firstHotspot);
    expect(onSelect).toHaveBeenCalledWith(scene.hotspots[0]);
  });

  it('hides English and Chinese labels in blindMode while keeping interactive hit targets', () => {
    const scene = getSceneBySlug('kitchen-vocabulary')!;
    render(
      <LivingSceneCanvas
        scene={scene}
        selectedId={null}
        masteredIds={new Set()}
        blindMode={true}
        showChinese={true}
        locale="zh-CN"
        onSelectHotspot={() => {}}
      />
    );
    expect(screen.queryByText('refrigerator')).toBeNull();
    expect(screen.getAllByRole('button').length).toBeGreaterThanOrEqual(scene.hotspots.length);
  });
});
