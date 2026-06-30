import { Minus, Plus, Trash2 } from "lucide-react";
import { Button } from "../../../shared/components/ui/button";
import { formatCurrency } from "../../../shared/lib/formatCurrency";
import { calculateCartLine } from "../services/cart-calculation.service";
import type { CartItem as CartItemType } from "../types/cart.types";

type CartItemProps = {
  item: CartItemType;
  onRemove: (localId: string) => void;
  onUpdateQuantity: (localId: string, quantity: number) => void;
};

export function CartItem({
  item,
  onRemove,
  onUpdateQuantity,
}: CartItemProps) {
  const line = calculateCartLine(item);

  return (
    <li className="flex gap-3 border-b border-stone-200 py-3 last:border-b-0">
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-stone-950">
              {item.nameEn}
            </p>
            {item.nameAr ? (
              <p className="truncate text-xs text-stone-500">{item.nameAr}</p>
            ) : null}
          </div>
          <p className="shrink-0 text-sm font-semibold text-stone-950">
            {formatCurrency(line.totalIncludingVat)}
          </p>
        </div>
        <div className="mt-3 flex items-center justify-between gap-3">
          <div className="flex items-center rounded-md border border-stone-300">
            <Button
              aria-label="Decrease quantity"
              size="icon"
              title="Decrease quantity"
              type="button"
              variant="ghost"
              onClick={() => onUpdateQuantity(item.localId, item.quantity - 1)}
            >
              <Minus className="h-4 w-4" aria-hidden="true" />
            </Button>
            <span className="w-10 text-center text-sm font-medium">
              {item.quantity}
            </span>
            <Button
              aria-label="Increase quantity"
              size="icon"
              title="Increase quantity"
              type="button"
              variant="ghost"
              onClick={() => onUpdateQuantity(item.localId, item.quantity + 1)}
            >
              <Plus className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
          <Button
            aria-label="Remove item"
            size="icon"
            title="Remove item"
            type="button"
            variant="ghost"
            onClick={() => onRemove(item.localId)}
          >
            <Trash2 className="h-4 w-4 text-red-600" aria-hidden="true" />
          </Button>
        </div>
      </div>
    </li>
  );
}
