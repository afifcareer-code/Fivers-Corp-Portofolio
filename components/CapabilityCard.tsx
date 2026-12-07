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
    <article className="animate-enter flex flex-col justify-between p-6 rounded-md border border-[#F5F7F4]/10 bg-[#151C17] hover:border-[#F5F7F4]/25 transition-colors duration-150 space-y-5 h-full">
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <div className="inline-flex items-center gap-2.5">
            <span className="w-8 h-8 rounded-sm border border-[#C5F03C]/30 bg-[#C5F03C]/10 text-[#C5F03C] flex items-center justify-center shrink-0">
              <Icon className="w-4 h-4" />
            </span>
            <span className="font-mono text-xs text-[#C5F03C] tabular-nums tracking-[0.08em]">
              {capability.number}
            </span>
          </div>
          <span className="text-xs text-[#A7B3A9] text-right">
            {capability.scope}
          </span>
        </div>

        <h3 className="text-lg font-semibold text-[#F5F7F4] tracking-tight">
          {capability.title}
        </h3>

        <p className="text-sm text-[#A7B3A9] leading-relaxed">
          {capability.description}
        </p>
      </div>
    </article>
  );
}
