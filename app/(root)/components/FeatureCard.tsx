import type { ReactNode } from "react";
import { CardStack, type CardStackItem } from "@/components/kokonutui/card-stack";

export type FeatureItem = {
  id: string;
  title: string;
  highlight: string;
  description: string;
  preview: ReactNode;
  specs?: { label: string; value: string }[];
};

export function FeatureCard({ items }: { items: FeatureItem[] }) {
  const cards: CardStackItem[] = items.map((item) => ({
    id: item.id,
    title: item.title,
    subtitle: item.highlight,
    description: item.description,
    preview: item.preview,
    specs: item.specs,
  }));

  return <CardStack items={cards} />;
}
