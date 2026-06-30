import { PackageSearch } from "lucide-react";
import { EmptyState } from "../../../shared/components/feedback/EmptyState";
import { Card, CardContent, CardHeader } from "../../../shared/components/ui/card";
import type { Product } from "../../products/types/product.types";

type ProductGridProps = {
  products: Product[];
  onSelectProduct: (product: Product) => void;
};

export function ProductGrid({ onSelectProduct, products }: ProductGridProps) {
  return (
    <Card className="min-h-[26rem]">
      <CardHeader>
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-sm font-semibold text-stone-950">Products</h2>
          <span className="text-xs text-stone-500">{products.length} loaded</span>
        </div>
      </CardHeader>
      <CardContent>
        {products.length === 0 ? (
          <EmptyState
            icon={<PackageSearch className="h-8 w-8" aria-hidden="true" />}
            title="No products in local catalog"
            description="Connect Zood or add local products before opening a sale."
          />
        ) : (
          <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
            {products.map((product) => (
              <button
                key={product.id}
                className="min-h-28 rounded-md border border-stone-200 bg-stone-50 p-3 text-left transition-colors hover:border-emerald-700 hover:bg-white"
                type="button"
                onClick={() => onSelectProduct(product)}
              >
                <span className="block text-sm font-semibold text-stone-950">
                  {product.nameEn}
                </span>
                {product.nameAr ? (
                  <span className="mt-1 block text-xs text-stone-500">
                    {product.nameAr}
                  </span>
                ) : null}
                <span className="mt-3 block text-xs text-stone-500">
                  {product.sku}
                </span>
              </button>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
