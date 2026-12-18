import React from 'react';
import { OrnateDivider } from './OrnateFrame';
import { HollowKnightIcon } from './HollowKnightIcon';

interface ScreenHeaderProps {
  title: string;
  backLabel: string;
  onBack: () => void;
  rightText?: string;
  rightAccent?: boolean;
}

export const ScreenHeader: React.FC<ScreenHeaderProps> = ({
  title,
  backLabel,
  onBack,
  rightText,
  rightAccent = false,
}) => {
  return (
    <header className="flex flex-col gap-gutter-sm">
      <div className="flex items-center justify-between gap-gutter-md">
        <button
          type="button"
          onClick={onBack}
          aria-label={backLabel}
          className="inline-flex items-center justify-center w-11 h-11 rounded-[8px] text-on-surface-variant transition-transform duration-150 hover:scale-105 hover:text-primary focus-visible:outline-2 focus-visible:outline-primary shrink-0 cursor-pointer"
        >
          <HollowKnightIcon name="pointer-left" className="w-7 h-7 drop-shadow-[0_2px_4px_rgba(0,0,0,0.6)]" />
        </button>

        <h1 className="font-headline text-[22px] leading-[28px] tracking-[0.4px] font-semibold text-on-surface truncate">
          {title}
        </h1>

        {rightText ? (
          <span
            className={`font-label text-[12px] leading-[16px] tracking-[0.6px] font-medium tabular-nums whitespace-nowrap shrink-0 min-w-[44px] text-right ${
              rightAccent ? 'text-primary' : 'text-outline'
            }`}
          >
            {rightText}
          </span>
        ) : (
          <span className="w-11 shrink-0" aria-hidden="true" />
        )}
      </div>

      <OrnateDivider />
    </header>
  );
};
