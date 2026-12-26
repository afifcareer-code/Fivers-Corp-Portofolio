import React from 'react';
import { Brain, LineChart, Workflow, Wrench } from 'lucide-react';
import { TechnologyArea, TechnologyIconKey } from '@/types';

const TECH_ICONS: Record<
  TechnologyIconKey,
  React.ComponentType<{ className?: string }>
> = {
  ai: Brain,
  software: Wrench,
  automation: Workflow,
  data: LineChart,
};

interface TechnologyCardProps {
  area: TechnologyArea;
  exampleLabel: string;
}

export function TechnologyCard({ area, exampleLabel }: TechnologyCardProps) {
  const Icon = area.icon ? TECH_ICONS[area.icon] : Wrench;

  return (
    <article className="flex flex-col justify-between p-7 sm:p-8 rounded-lg surface-card surface-card-accent space-y-6">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <span className="w-10 h-10 rounded-md bg-accent-soft text-accent flex items-center justify-center shrink-0">
            <Icon className="w-5 h-5" />
          </span>
          <span className="font-mono text-xs text-ink-subtle tabular-nums tracking-[0.08em]">
            {area.number}
          </span>
        </div>

        <h3 className="text-xl sm:text-2xl font-semibold text-ink tracking-[-0.02em]">
          {area.title}
        </h3>

        <p className="text-sm sm:text-base text-ink-muted leading-relaxed">
          {area.summary}
        </p>
      </div>

      <div className="space-y-5">
        <ul className="pt-5 border-t border-line space-y-2.5">
          {area.points.map((point) => (
            <li
              key={point}
              className="flex items-start gap-3 text-sm text-ink/90"
            >
              <span
                aria-hidden="true"
                className="mt-2 w-1 h-1 rounded-[1px] bg-accent shrink-0"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        {!area.example.startsWith('[') && (
          <div className="pt-4 border-t border-line space-y-1">
            <p className="font-mono text-[11px] tracking-[0.06em] text-accent">
              {exampleLabel}
            </p>
            <p className="text-xs sm:text-sm text-ink-muted leading-relaxed">
              {area.example}
            </p>
          </div>
        )}
      </div>
    </article>
  );
}
