import React from 'react';
import {
  Brain,
  Briefcase,
  Code2,
  Film,
  Landmark,
  LineChart,
  Rocket,
} from 'lucide-react';
import { Capability, CapabilityIconKey } from '@/types';

const CAPABILITY_ICONS: Record<
  CapabilityIconKey,
  React.ComponentType<{ className?: string }>
> = {
  engineering: Code2,
  ai: Brain,
  commercial: Briefcase,
  media: Film,
  data: LineChart,
  capital: Landmark,
  venture: Rocket,
};

interface CapabilityCardProps {
  capability: Capability;
}

export function CapabilityCard({ capability }: CapabilityCardProps) {
  const Icon = capability.icon ? CAPABILITY_ICONS[capability.icon] : Code2;

  return (
    <article className="flex flex-col justify-between p-6 sm:p-7 rounded-lg surface-card surface-card-interactive space-y-5 h-full">
      <div className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-md bg-accent-soft text-accent flex items-center justify-center shrink-0">
              <Icon className="w-4 h-4" />
            </span>
            <span className="font-mono text-xs text-ink-subtle tabular-nums tracking-[0.06em]">
              {capability.number}
            </span>
          </div>
          <span className="text-xs text-ink-subtle text-right">
            {capability.scope}
          </span>
        </div>

        <h3 className="text-lg font-semibold text-ink tracking-[-0.015em]">
          {capability.title}
        </h3>

        <p className="text-sm text-ink-muted leading-relaxed">
          {capability.description}
        </p>
      </div>
    </article>
  );
}
