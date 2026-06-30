import { useState } from "react";
import { PageHeader } from "../../../shared/components/layout/PageHeader";
import { Badge } from "../../../shared/components/ui/badge";
import type { Product } from "../../products/types/product.types";
import { useCart } from "../hooks/useCart";
import { CartPanel } from "./CartPanel";
import { ProductGrid } from "./ProductGrid";
import { ProductSearch } from "./ProductSearch";

const localProducts: Product[] = [];

export function POSPage() {
  const [search, setSearch] = useState("");
  const { addProduct } = useCart();

  return (
    <div className="min-h-screen">
      <PageHeader
        eyebrow="Terminal"
        title="Point of Sale"
        description="SAR totals, 15% VAT, local-first sales, Arabic-ready invoice snapshots."
        actions={<Badge tone="warning">Standalone</Badge>}
      />
      <div className="grid gap-4 p-4 xl:grid-cols-[minmax(0,1fr)_26rem]">
        <div className="space-y-4">
          <ProductSearch value={search} onChange={setSearch} />
          <ProductGrid products={localProducts} onSelectProduct={addProduct} />
        </div>
        <CartPanel />
      </div>
    </div>
  );
}
