import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  type ColumnDef,
} from "@tanstack/react-table";
import { PackagePlus } from "lucide-react";
import { EmptyState } from "../../../shared/components/feedback/EmptyState";
import { PageHeader } from "../../../shared/components/layout/PageHeader";
import { Badge } from "../../../shared/components/ui/badge";
import { Button } from "../../../shared/components/ui/button";
import { Card, CardContent } from "../../../shared/components/ui/card";
import { formatCurrency } from "../../../shared/lib/formatCurrency";
import type { Product } from "../types/product.types";

const columns: Array<ColumnDef<Product>> = [
  {
    accessorKey: "sku",
    header: "SKU",
  },
  {
    accessorKey: "nameEn",
    header: "English name",
  },
  {
    accessorKey: "nameAr",
    header: "Arabic name",
  },
  {
    accessorKey: "priceIncludingVat",
    cell: ({ getValue }) => formatCurrency(getValue<number>()),
    header: "Price",
  },
  {
    accessorKey: "stockOnHand",
    header: "Stock",
  },
];

const products: Product[] = [];

export function ProductsPage() {
  const table = useReactTable({
    columns,
    data: products,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="min-h-screen">
      <PageHeader
        eyebrow="Catalog"
        title="Products"
        description="Local catalog with English and Arabic names, VAT rates, barcodes, and Zood mappings."
        actions={
          <>
            <Badge tone="neutral">Local</Badge>
            <Button size="sm" type="button" variant="secondary">
              <PackagePlus className="h-4 w-4" aria-hidden="true" />
              Add product
            </Button>
          </>
        }
      />
      <div className="p-4">
        <Card>
          <CardContent>
            {products.length === 0 ? (
              <EmptyState
                icon={<PackagePlus className="h-8 w-8" aria-hidden="true" />}
                title="No products found"
                description="Products can be created locally or synced from Zood."
              />
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-sm">
                  <thead>
                    {table.getHeaderGroups().map((headerGroup) => (
                      <tr key={headerGroup.id} className="border-b border-stone-200">
                        {headerGroup.headers.map((header) => (
                          <th
                            key={header.id}
                            className="px-3 py-2 text-left font-semibold text-stone-700"
                          >
                            {header.isPlaceholder
                              ? null
                              : flexRender(
                                  header.column.columnDef.header,
                                  header.getContext(),
                                )}
                          </th>
                        ))}
                      </tr>
                    ))}
                  </thead>
                  <tbody>
                    {table.getRowModel().rows.map((row) => (
                      <tr key={row.id} className="border-b border-stone-100">
                        {row.getVisibleCells().map((cell) => (
                          <td key={cell.id} className="px-3 py-2 text-stone-700">
                            {flexRender(
                              cell.column.columnDef.cell,
                              cell.getContext(),
                            )}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
