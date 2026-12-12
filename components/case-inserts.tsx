import { FixFlow } from "@/components/fix-flow";
import { DeliveryWalkthrough } from "@/components/delivery-walkthrough";
import { ProductImage } from "@/components/product-image";
import { caseFigures } from "@/lib/screens";

/** Figures and illustrations that belong inside one section of one case study. */
export function SectionInserts({ id, section }: { id: string; section: string }) {
  const figures = caseFigures[`${id}/${section}`] ?? [];
  return <>
    {id === "nightshift" && section === "approach" && <FixFlow />}
    {id === "nightshift" && section === "decisions" && <DeliveryWalkthrough />}
    {figures.map(figure => <ProductImage key={figure.src} {...figure} />)}
  </>;
}
