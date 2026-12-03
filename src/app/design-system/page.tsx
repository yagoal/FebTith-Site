import type { Metadata } from "next";
import { DesignSystemShowcase } from "@/components/design-system/DesignSystemShowcase";

export const metadata: Metadata = {
  title: "Design System — FebTith",
  description:
    "Tokens visuais, tipografia, componentes reutilizáveis, motion e cenas 3D WebGL de FebTith.",
};

export default function DesignSystemPage() {
  return <DesignSystemShowcase />;
}
