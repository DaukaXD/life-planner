import React, { useState } from 'react';
import { Target, Network, GitFork } from 'lucide-react';
import { SegmentedControl } from '../components/ui/SegmentedControl';
import { GlassCard } from '../components/ui/GlassCard';
import { useAppStore } from '../stores/useAppStore';

type GoalsViewMode = 'list' | 'mindmap' | 'tree';

export const GoalsPage: React.FC = () => {
  const [viewMode, setViewMode] = useState<GoalsViewMode>('list');
  const { setQuickAddOpen } = useAppStore();
  const currentYear = new Date().getFullYear();

  return (
    <div className="space-y-4">
      <header className="flex items-center justify-between pt-1">
        <h1 className="text-2xl font-bold tracking-tight">Мои цели</h1>
        <span className="glass-pill rounded-full px-3 py-1 text-xs text-[var(--text-secondary)]">
          {currentYear}
        </span>
      </header>

      <SegmentedControl
        value={viewMode}
        onChange={setViewMode}
        options={[
          { value: 'list', label: 'Список' },
          { value: 'mindmap', label: 'Mind Map' },
          { value: 'tree', label: 'Дерево' },
        ]}
      />

      <GlassCard className="relative overflow-hidden">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[var(--accent-soft)] text-[var(--accent)]">
            {viewMode === 'list' && <Target className="h-6 w-6" />}
            {viewMode === 'mindmap' && <Network className="h-6 w-6" />}
            {viewMode === 'tree' && <GitFork className="h-6 w-6" />}
          </div>
          <div>
            <h2 className="text-base font-semibold">Большие цели начинаются с малого</h2>
            <p className="text-xs text-[var(--text-secondary)] mt-0.5">
              {currentYear} • 0 активных целей
            </p>
          </div>
        </div>
      </GlassCard>

      <GlassCard className="text-center py-8 space-y-3">
        <p className="text-sm font-medium text-[var(--text-primary)]">
          Режим отображения: {viewMode === 'list' ? 'Список' : viewMode === 'mindmap' ? 'Mind Map' : 'Дерево целей'}
        </p>
        <p className="text-xs text-[var(--text-secondary)] max-w-xs mx-auto leading-relaxed">
          Система годовых целей, неограниченных подцелей, интерактивный Mind Map и Дерево целей
          будут реализованы на Этапе 5.
        </p>
        <button
          type="button"
          onClick={() => setQuickAddOpen(true)}
          className="accent-button rounded-full px-5 py-2.5 text-sm font-semibold cursor-pointer"
        >
          + Новая цель
        </button>
      </GlassCard>
    </div>
  );
};