import React from 'react';

interface CenterSquareSlotProps {
  slotCode: string;
  activeLabel: string;
  confirmedFlash?: boolean;
  /**
   * Drop your custom React / Canvas / Three.js component here later.
   * When omitted, renders the clean 1:1 placeholder frame.
   */
  children?: React.ReactNode;
}

export const CenterSquareSlot: React.FC<CenterSquareSlotProps> = ({
  slotCode,
  activeLabel,
  confirmedFlash = false,
  children,
}) => {
  return (
    <div className="flex w-full items-center justify-center">
      {/*
        DEDICATED 1:1 SQUARE CONTAINER
        Replace or pass `children` into this square container when building the centerpiece.
      */}
      <div
        id="center-square-slot"
        data-testid="center-square-slot"
        data-slot-code={slotCode}
        className={`relative aspect-square w-full max-w-[320px] sm:max-w-[390px] lg:max-w-[440px] rounded-2xl p-2.5 sm:p-3 transition-transform duration-150 ${
          confirmedFlash ? 'scale-[1.015]' : 'scale-100'
        } bg-gradient-to-b from-[#d6852f] via-[#8b4718] to-[#522408] border-2 border-[#ffd452] shadow-[0_18px_48px_-10px_rgba(0,0,0,0.85),inset_0_2px_0_rgba(255,244,196,0.45)]`}
      >
        {/* Decorative Crash Crate Corner Braces */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1.5 left-1.5 h-3 w-3 rounded-sm border-2 border-[#3b1804] bg-[#ffb81c]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1.5 right-1.5 h-3 w-3 rounded-sm border-2 border-[#3b1804] bg-[#ffb81c]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-1.5 left-1.5 h-3 w-3 rounded-sm border-2 border-[#3b1804] bg-[#ffb81c]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-1.5 right-1.5 h-3 w-3 rounded-sm border-2 border-[#3b1804] bg-[#ffb81c]"
        />

        {/* Inner Clean 1:1 Drop-In Viewport */}
        <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-xl border-2 border-[#2a1204] bg-[#061325] shadow-[inset_0_0_32px_rgba(0,0,0,0.75)]">
          {children ? (
            children
          ) : (
            <>
              {/* Subtle Corner Framing Guides */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-4 rounded-lg border border-dashed border-[#38bdf8]/30"
              />

              {/* Top Slot Marker */}
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-[11px] font-mono font-semibold text-[#7dd3fc]/80">
                <span>{slotCode}</span>
                <span>1 : 1 SQUARE</span>
              </div>

              {/* Clean Minimal Placeholder Center Label */}
              <div className="relative z-10 flex flex-col items-center px-6 text-center">
                <div className="mb-3 flex h-14 w-14 items-center justify-center rounded-xl border-2 border-[#ffb81c]/55 bg-[#0c2342] font-display text-2xl text-[#ffd452] crash-label-shadow">
                  ?
                </div>
                <h3 className="font-display text-xl sm:text-2xl tracking-wide text-[#fff8ea] crash-label-shadow">
                  Center Stage
                </h3>
                <p className="mt-1.5 text-sm font-medium text-[#7dd3fc]">
                  {activeLabel}
                </p>
                <p className="mt-3 font-mono text-[11px] text-slate-400">
                  Reserved 1:1 Slot
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
