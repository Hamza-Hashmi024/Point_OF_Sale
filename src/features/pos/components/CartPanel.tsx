import { ShoppingCart } from "lucide-react";
import { EmptyState } from "../../../shared/components/feedback/EmptyState";
import { Button } from "../../../shared/components/ui/button";
import { Card, CardContent, CardHeader } from "../../../shared/components/ui/card";
import { useCart } from "../hooks/useCart";
import { CartItem } from "./CartItem";
import { PaymentPanel } from "./PaymentPanel";
import { TotalsSummary } from "./TotalsSummary";

export function CartPanel() {
  const { clearCart, items, removeItem, totals, updateQuantity } = useCart();
  const hasItems = items.length > 0;

  return (
    <Card className="flex h-[calc(100vh-2rem)] min-h-[40rem] flex-col">
      <CardHeader>
        <div className="flex items-center justify-between gap-3">
          <div>
            <h2 className="text-sm font-semibold text-stone-950">Cart</h2>
            <p className="text-xs text-stone-500">{totals.itemCount} items</p>
          </div>
          <Button
            disabled={!hasItems}
            size="sm"
            type="button"
            variant="ghost"
            onClick={clearCart}
          >
            Clear
          </Button>
        </div>
      </CardHeader>
      <CardContent className="flex min-h-0 flex-1 flex-col p-0">
        <div className="min-h-0 flex-1 overflow-y-auto px-4">
          {hasItems ? (
            <ul>
              {items.map((item) => (
                <CartItem
                  key={item.localId}
                  item={item}
                  onRemove={removeItem}
                  onUpdateQuantity={updateQuantity}
                />
              ))}
            </ul>
          ) : (
            <div className="py-4">
              <EmptyState
                icon={<ShoppingCart className="h-8 w-8" aria-hidden="true" />}
                title="Cart is empty"
                description="Scan an item or choose a product to begin."
              />
            </div>
          )}
        </div>
        <div className="border-t border-stone-200 p-4">
          <TotalsSummary totals={totals} />
          <div className="mt-4">
            <PaymentPanel disabled={!hasItems} />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
