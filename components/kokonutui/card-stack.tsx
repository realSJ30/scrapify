"use client";

/**
 * @author: @dorianbaffier
 * @description: Card Stack (adapted for Scrapyfi feature showcase)
 * @license: MIT
 * @website: https://kokonutui.com
 * @github: https://github.com/kokonut-labs/kokonutui
 */

import { motion } from "motion/react";
import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface CardStackSpec {
  label: string;
  value: string;
}

export interface CardStackItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  preview: ReactNode;
  specs?: CardStackSpec[];
}

interface CardProps {
  item: CardStackItem;
  index: number;
  totalCards: number;
  isExpanded: boolean;
}

const CARD_WIDTH = 320;
const CARD_OVERLAP = 240;

const Card = ({ item, index, totalCards, isExpanded }: CardProps) => {
  const centerOffset = (totalCards - 1) * 5;
  const defaultX = index * 10 - centerOffset;
  const defaultY = index * 2;
  const defaultRotate = index * 1.5;

  const totalExpandedWidth =
    CARD_WIDTH + (totalCards - 1) * (CARD_WIDTH - CARD_OVERLAP);
  const expandedCenterOffset = totalExpandedWidth / 2;

  const spreadX =
    index * (CARD_WIDTH - CARD_OVERLAP) -
    expandedCenterOffset +
    CARD_WIDTH / 2;
  const spreadRotate = index * 5 - (totalCards - 1) * 2.5;

  return (
    <motion.div
      animate={{
        x: isExpanded ? spreadX : defaultX,
        y: isExpanded ? 0 : defaultY,
        rotate: isExpanded ? spreadRotate : defaultRotate,
        scale: 1,
        zIndex: totalCards - index,
      }}
      initial={{
        x: defaultX,
        y: defaultY,
        rotate: defaultRotate,
        scale: 1,
      }}
      transition={{
        type: "spring",
        stiffness: 350,
        damping: 30,
        mass: 0.8,
        restDelta: 0.001,
        restSpeed: 0.001,
      }}
      style={{
        maxWidth: `${CARD_WIDTH}px`,
        transformStyle: "preserve-3d",
        perspective: "2000px",
        left: "50%",
        marginLeft: `-${CARD_WIDTH / 2}px`,
        zIndex: totalCards - index,
      }}
      className={cn(
        "absolute inset-0 w-full overflow-hidden rounded-2xl p-6",
        "bg-gradient-to-br from-surface-raised via-surface to-surface-muted",
        "border border-border",
        "shadow-[0_8px_24px_rgba(0,0,0,0.35)]",
        "hover:border-border-strong",
        "hover:shadow-[0_14px_40px_rgba(0,0,0,0.45)]",
        "transition-[border-color,box-shadow] duration-500 ease-out",
        "transform-gpu"
      )}
    >
      <div className="relative z-10 flex flex-col gap-4">
        {item.specs && item.specs.length > 0 && (
          <dl className="grid grid-cols-4 gap-2">
            {item.specs.map((spec) => (
              <div
                key={spec.label}
                className="flex flex-col items-start text-left text-[10px]"
              >
                <dd className="w-full font-medium text-fg-muted">
                  {spec.value}
                </dd>
                <dt className="mb-0.5 w-full uppercase tracking-wider text-fg-subtle">
                  {spec.label}
                </dt>
              </div>
            ))}
          </dl>
        )}

        <div className="aspect-[16/11] w-full overflow-hidden rounded-lg border border-border bg-surface p-3">
          {item.preview}
        </div>

        <div>
          <h3 className="text-left text-2xl font-bold tracking-tight text-fg">
            {item.title}
          </h3>
          <span className="block text-left text-xl font-semibold tracking-tight text-brand">
            {item.subtitle}
          </span>
          <p className="mt-2 text-left text-sm text-fg-muted">
            {item.description}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

interface CardStackProps {
  items: CardStackItem[];
  className?: string;
}

export function CardStack({ items, className }: CardStackProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <button
      type="button"
      aria-label={isExpanded ? "Collapse feature cards" : "Expand feature cards"}
      aria-expanded={isExpanded}
      onClick={() => setIsExpanded((v) => !v)}
      className={cn(
        "relative mx-auto flex cursor-pointer items-center justify-center",
        "min-h-[480px] w-full max-w-[90vw] md:max-w-[1200px]",
        "appearance-none border-0 bg-transparent p-0",
        className
      )}
    >
      {items.map((item, index) => (
        <Card
          key={item.id}
          item={item}
          index={index}
          totalCards={items.length}
          isExpanded={isExpanded}
        />
      ))}
    </button>
  );
}

export default CardStack;
