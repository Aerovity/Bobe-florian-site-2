"use client";

import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { Dialog as DialogPrimitive } from "radix-ui";
import { X } from "lucide-react";
import {
  COACHING_DETAILS,
  type CoachingProductId,
  type CoachingTabId,
} from "@/lib/coaching-details";
import { TAB_ICONS } from "@/components/icons/TabIcons";

type Props = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  productId: CoachingProductId | null;
};

const NAV_ITEM_HEIGHT = 48;
const NAV_GAP = 6;
const CLOSE_BUTTON_HEIGHT = 56;
const SIDEBAR_PADDING_TOP = 16;

export default function CoachingDetailsModal({
  open,
  onOpenChange,
  productId,
}: Props) {
  const [lockedProductId, setLockedProductId] = useState<CoachingProductId | null>(
    productId
  );
  const [activeId, setActiveId] = useState<CoachingTabId>("tarifs");
  const [displayIndex, setDisplayIndex] = useState(0);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [contentKey, setContentKey] = useState(0);
  const navRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const detail = lockedProductId ? COACHING_DETAILS[lockedProductId] : null;
  const tabs = detail?.tabs ?? [];
  const activeItem = tabs[activeIndex];

  useEffect(() => {
    if (open) {
      setLockedProductId(productId);
      setActiveId("tarifs");
      setActiveIndex(0);
      setDisplayIndex(0);
      setContentKey((k) => k + 1);
    }
  }, [open, productId]);

  const handleNavClick = (id: CoachingTabId, index: number) => {
    if (id === activeId || isTransitioning) return;
    setDisplayIndex(index);
    setIsTransitioning(true);
    setActiveId(id);
    setActiveIndex(index);
    setContentKey((prev) => prev + 1);
    setTimeout(() => setIsTransitioning(false), 300);
  };

  const onTabKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (!["ArrowUp", "ArrowDown", "Home", "End"].includes(e.key)) return;
    e.preventDefault();
    let next = activeIndex;
    if (e.key === "ArrowUp") next = (activeIndex - 1 + tabs.length) % tabs.length;
    if (e.key === "ArrowDown") next = (activeIndex + 1) % tabs.length;
    if (e.key === "Home") next = 0;
    if (e.key === "End") next = tabs.length - 1;
    handleNavClick(tabs[next].id, next);
    navRefs.current[next]?.focus();
  };

  const activeTabTop =
    SIDEBAR_PADDING_TOP +
    CLOSE_BUTTON_HEIGHT +
    displayIndex * (NAV_ITEM_HEIGHT + NAV_GAP);

  if (!detail) return null;

  return (
    <DialogPrimitive.Root open={open} onOpenChange={onOpenChange}>
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay className="fixed inset-0 z-50 bg-black/30 backdrop-blur-[3px] data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 duration-200" />
        <DialogPrimitive.Content
          aria-describedby={undefined}
          onOpenAutoFocus={(e) => {
            e.preventDefault();
            navRefs.current[0]?.focus();
          }}
          className="fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 focus:outline-none"
        >
          <DialogPrimitive.Title className="sr-only">
            {detail.title} — détails de la formule
          </DialogPrimitive.Title>

          <div className="relative flex">
            {/* Layer 1: Glass sidebar (behind) */}
            <div className="relative z-10">
              <div
                className="relative w-[220px] rounded-3xl border border-white/25 overflow-hidden"
                style={{
                  background:
                    "linear-gradient(160deg, rgba(148, 163, 224, 0.55) 0%, rgba(117, 132, 214, 0.65) 50%, rgba(94, 109, 191, 0.75) 100%)",
                  backdropFilter: "blur(24px)",
                  WebkitBackdropFilter: "blur(24px)",
                  boxShadow:
                    "0 8px 32px rgba(58, 61, 110, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.25), inset 0 -1px 0 rgba(0, 0, 0, 0.08)",
                  padding: `${SIDEBAR_PADDING_TOP}px 16px 24px 16px`,
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-b from-white/15 via-transparent to-transparent pointer-events-none" />

                <div
                  className="relative mb-4 flex justify-start"
                  style={{ height: CLOSE_BUTTON_HEIGHT - 16 }}
                >
                  <DialogPrimitive.Close
                    aria-label="Fermer"
                    className="group relative flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/15 transition-all duration-300 hover:bg-white/25 hover:scale-110 active:scale-95 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                    style={{
                      backdropFilter: "blur(8px)",
                      boxShadow: "0 4px 12px rgba(0, 0, 0, 0.15)",
                    }}
                  >
                    <X
                      className="h-5 w-5 text-white transition-transform duration-300 group-hover:rotate-90"
                      strokeWidth={1.8}
                    />
                  </DialogPrimitive.Close>
                </div>

                <nav
                  role="tablist"
                  aria-orientation="vertical"
                  aria-label={`${detail.title} sections`}
                  className="relative flex flex-col"
                  style={{ gap: `${NAV_GAP}px` }}
                >
                  {tabs.map((tab, index) => {
                    const Icon = TAB_ICONS[tab.iconName];
                    const isHidden = index === displayIndex;

                    return (
                      <button
                        key={tab.id}
                        ref={(el) => {
                          navRefs.current[index] = el;
                        }}
                        id={`coaching-tab-${tab.id}`}
                        role="tab"
                        type="button"
                        aria-selected={tab.id === activeId}
                        aria-controls="coaching-tabpanel"
                        tabIndex={tab.id === activeId ? 0 : -1}
                        onClick={() => handleNavClick(tab.id, index)}
                        onKeyDown={onTabKeyDown}
                        className={`group relative flex items-center gap-3 rounded-xl px-4 text-left transition-colors duration-200 cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${
                          isHidden ? "invisible" : "visible"
                        }`}
                        style={{ height: `${NAV_ITEM_HEIGHT}px` }}
                      >
                        <div className="absolute inset-0 rounded-xl bg-white/15 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                        <div className="relative z-10 flex h-6 w-6 items-center justify-center">
                          <Icon className="h-5 w-5 text-white/90 transition-all duration-300 group-hover:text-white group-hover:scale-110" />
                        </div>

                        <span className="relative z-10 text-sm font-medium text-white/90 transition-colors duration-300 group-hover:text-white">
                          {tab.label}
                        </span>
                      </button>
                    );
                  })}
                </nav>
              </div>
            </div>

            {/* Layer 2: White content panel */}
            <div
              className="relative z-20"
              style={{ marginLeft: "-12px" }}
            >
              <div
                id="coaching-tabpanel"
                role="tabpanel"
                aria-labelledby={`coaching-tab-${activeId}`}
                tabIndex={0}
                className="relative w-[min(560px,78vw)] min-h-[420px] max-h-[min(560px,80dvh)] overflow-hidden rounded-3xl bg-white focus:outline-none"
                style={{
                  boxShadow:
                    "0 25px 80px rgba(58, 61, 110, 0.28), 0 10px 30px rgba(58, 61, 110, 0.12)",
                }}
              >
                <div className="absolute inset-0 bg-gradient-to-br from-white via-white to-primary/5 pointer-events-none" />

                <div className="relative h-full max-h-[inherit] overflow-y-auto p-10 pl-14">
                  <div
                    key={contentKey}
                    className={`transition-all duration-300 ease-out ${
                      isTransitioning
                        ? "translate-y-3 opacity-0"
                        : "translate-y-0 opacity-100"
                    }`}
                  >
                    {activeItem && (
                      <>
                        <h2
                          className="mb-5 text-2xl text-primary"
                          style={{ fontFamily: "var(--font-zodiak)" }}
                        >
                          {activeItem.label.replace("& ", "et ")}
                        </h2>
                        <div className="font-[family-name:var(--font-satoshi)] text-[15px] leading-relaxed text-neutral-700">
                          {activeItem.render()}
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Layer 3: Active tab bridge — floats on top, connects sidebar to content */}
            <div
              className="absolute z-30 left-4 transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] pointer-events-none"
              style={{
                top: `${activeTabTop}px`,
                width: "calc(220px - 16px + 28px)",
              }}
            >
              <div
                className="relative flex items-center gap-3 px-4 bg-white"
                style={{
                  height: `${NAV_ITEM_HEIGHT}px`,
                  borderRadius: "24px 0 0 24px",
                }}
              >
                {(() => {
                  const displayTab = tabs[displayIndex];
                  if (!displayTab) return null;
                  const BridgeIcon = TAB_ICONS[displayTab.iconName];
                  return (
                    <>
                      <div className="flex h-6 w-6 items-center justify-center">
                        <BridgeIcon className="h-5 w-5 text-primary" />
                      </div>
                      <span className="text-sm font-semibold text-primary-dark">
                        {displayTab.label}
                      </span>
                    </>
                  );
                })()}
              </div>
            </div>
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  );
}
