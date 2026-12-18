import React, { useState } from 'react';
import { askTheKnight, HK_IMAGES, KnightRouteReply, ScreenId } from '../data/companionData';
import { ResilientImage } from './ResilientImage';

interface KnightCompanionProps {
  fallbackScreen?: ScreenId;
  onNavigate: (screen: ScreenId, pinId?: string) => void;
  onInteract?: () => void;
}

export const KnightCompanion: React.FC<KnightCompanionProps> = ({
  fallbackScreen = 'game-map',
  onNavigate,
  onInteract,
}) => {
  const [query, setQuery] = useState('');
  const [reply, setReply] = useState<KnightRouteReply | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    onInteract?.();
    const result = askTheKnight(trimmed, fallbackScreen);
    setReply(result);
  };

  return (
    <section aria-label="Ask the Knight" className="mt-auto pt-gutter-sm">
      <div className="relative flex flex-col gap-gutter-sm">
        <div className="relative flex items-end pt-gutter-xl">
          <div className="relative z-10 w-24 h-24 -mr-10 shrink-0 pointer-events-none hk-knight-float">
            <ResilientImage
              src={HK_IMAGES.knightHead}
              alt="The Knight"
              fallbackKind="knightHead"
              className="w-full h-full object-contain block"
            />
          </div>

          <form
            onSubmit={handleSubmit}
            className="relative z-0 flex-1 flex items-center gap-gutter-xs min-w-0 pl-12 pr-gutter-sm py-gutter-xs rounded-[12px] bg-surface-container-low border border-outline-variant focus-within:border-primary transition-colors duration-150"
          >
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Ask the Knight where to find something"
              placeholder="Ask the Knight..."
              className="flex-1 min-w-0 rounded bg-transparent border-0 px-gutter-xs py-2 font-body text-[15px] leading-[22px] text-on-surface placeholder:text-outline focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Ask the Knight"
              className="inline-flex items-center justify-center w-10 h-10 rounded-[8px] bg-surface-container border border-outline-variant text-primary transition-colors duration-150 hover:border-primary focus-visible:outline-2 focus-visible:outline-primary shrink-0 cursor-pointer"
            >
              <span className="material-symbols-outlined text-[18px]">send</span>
            </button>
          </form>
        </div>

        {reply && (
          <div className="p-gutter-md rounded-[12px] bg-surface-container-low border border-outline-variant flex items-center justify-between gap-gutter-sm">
            <p className="font-body text-[15px] leading-[22px] text-on-surface-variant flex-1">
              {reply.answer}
            </p>
            <button
              type="button"
              onClick={() => onNavigate(reply.screen, reply.pinId)}
              className="font-label text-[12px] leading-[16px] tracking-[0.6px] font-medium text-primary uppercase shrink-0 whitespace-nowrap py-2 px-2 hover:underline cursor-pointer"
            >
              {reply.label} →
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
