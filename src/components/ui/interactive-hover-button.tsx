"use client";

import React, { useState } from "react";
import { ArrowRight, Check } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/utils";

interface InteractiveHoverButtonProps {
  text?: string;
  loadingText?: string;
  successText?: string;
  className?: string;
  onClick?: () => void | Promise<void>;
  simulate?: boolean;
  type?: "button" | "submit" | "reset";
  "aria-label"?: string;
}

export default function InteractiveHoverButton({
  text = "Button",
  loadingText = "Envoi...",
  successText = "Envoyé !",
  className,
  onClick,
  simulate = false,
  type = "button",
  ...props
}: InteractiveHoverButtonProps) {
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  const isIdle = status === "idle";

  const handleClick = async () => {
    if (status !== "idle") return;

    if (simulate) {
      setStatus("loading");
      setTimeout(() => {
        setStatus("success");
        setTimeout(() => setStatus("idle"), 2500);
      }, 1600);
      return;
    }

    if (onClick) {
      try {
        const result = onClick();
        if (result instanceof Promise) {
          setStatus("loading");
          await result;
          setStatus("success");
          setTimeout(() => setStatus("idle"), 2500);
        }
      } catch {
        setStatus("idle");
      }
    }
  };

  return (
    <motion.button
      type={type}
      className={cn(
        "group relative flex min-w-44 items-center justify-center overflow-hidden rounded-full border border-primary/30 bg-white text-primary p-2 px-6 h-11 text-sm font-semibold cursor-pointer shadow-sm hover:shadow-md transition-shadow",
        status === "loading" && "px-2",
        className,
      )}
      onClick={handleClick}
      layout
      transition={{ type: "spring", stiffness: 400, damping: 30 }}
      {...props}
    >
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.div
          key="idle"
          className="flex items-center gap-2"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
        >
          <div
            className={cn(
              "bg-primary h-2 w-2 rounded-full transition-transform duration-500 group-hover:scale-[100]",
              !isIdle && "scale-[100]",
            )}
          />
          <span
            className={cn(
              "inline-block transition-all duration-500 group-hover:translate-x-20 group-hover:opacity-0",
              !isIdle && "translate-x-20 opacity-0",
            )}
          >
            {text}
          </span>
          <div
            className={cn(
              "absolute top-0 left-0 z-10 flex h-full w-full -translate-x-16 items-center justify-center gap-2 opacity-0 text-white transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100",
              !isIdle && "translate-x-0 opacity-100",
            )}
          >
            {status === "idle" ? (
              <>
                <span>{text}</span>
                <ArrowRight className="h-4 w-4" />
              </>
            ) : status === "loading" ? (
              <>
                <div className="border-white border-t-transparent h-4 w-4 animate-spin rounded-full border-2" />
                <span>{loadingText}</span>
              </>
            ) : (
              <>
                <Check className="h-4 w-4" />
                <span>{successText}</span>
              </>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
    </motion.button>
  );
}
