import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useAppStore } from '../stores/useAppStore';
import { GlassCard } from '../components/ui/GlassCard';

interface PlaceholderOverlayPageProps {
  title: string;
  description: string;
}

export const PlaceholderOverlayPage: React.FC<PlaceholderOverlayPageProps> = ({
  title,
  description,
}) => {
  const { closeOverlay } = useAppStore();

  return (
    <div className="space-y-4">
      <header className="flex items-center gap-3 pt-1">
        <button
          type="button"
          onClick={closeOverlay}
          className="glass-card flex h-10 w-10 items-center justify-center rounded-full cursor-pointer"
          aria-label="Назад"
        >
          <ArrowLeft className="h-5 w-5" />
        </button>
        <h1 className="text-2xl font-bold tracking-tight">{title}</h1>
      </header>

      <GlassCard className="py-8 text-center space-y-2">
        <p className="text-sm font-medium">{title}</p>
        <p className="text-xs text-[var(--text-secondary)] max-w-xs mx-auto leading-relaxed">
          {description}
        </p>
      </GlassCard>
    </div>
  );
};