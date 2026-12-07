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
    <article className="animate-enter flex flex-col justify-between p-6 sm:p-8 rounded-md border border-[#F5F7F4]/12 bg-[#151C17] space-y-6">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <span className="w-10 h-10 rounded-sm border border-[#C5F03C]/30 bg-[#C5F03C]/10 text-[#C5F03C] flex items-center justify-center shrink-0">
            <Icon className="w-5 h-5" />
          </span>
          <span className="font-mono text-xs text-[#C5F03C] tabular-nums tracking-[0.08em]">
            {area.number}
          </span>
        </div>

        <h3 className="text-xl sm:text-2xl font-semibold text-[#F5F7F4] tracking-tight">
          {area.title}
        </h3>

        <p className="text-sm sm:text-base text-[#A7B3A9] leading-relaxed">
          {area.summary}
        </p>
      </div>

      <div className="space-y-4">
        <ul className="pt-5 border-t border-[#F5F7F4]/10 space-y-2.5">
          {area.points.map((point) => (
            <li
              key={point}
              className="flex items-start gap-3 text-sm text-[#F5F7F4]/90"
            >
              <span
                aria-hidden="true"
                className="mt-2 w-1.5 h-1.5 bg-[#C5F03C] shrink-0"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>

        <div className="p-3.5 rounded-sm border border-[#F5F7F4]/10 bg-[#0D120F] space-y-1">
          <p className="font-mono text-[11px] tracking-[0.08em] text-[#C5F03C]">
            {exampleLabel}
          </p>
          <p className="text-xs sm:text-sm text-[#A7B3A9] leading-relaxed">
            {area.example}
          </p>
        </div>
      </div>
    </article>
  );
}
