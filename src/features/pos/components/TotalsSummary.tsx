import { formatCurrency } from "../../../shared/lib/formatCurrency";
import type { CartTotals } from "../types/cart.types";

type TotalsSummaryProps = {
  totals: CartTotals;
};

export function TotalsSummary({ totals }: TotalsSummaryProps) {
  return (
    <dl className="space-y-2 text-sm">
      <div className="flex items-center justify-between gap-3">
        <dt className="text-stone-600">Subtotal</dt>
        <dd className="font-medium text-stone-950">
          {formatCurrency(totals.subtotalExcludingVat)}
        </dd>
      </div>
      <div className="flex items-center justify-between gap-3">
        <dt className="text-stone-600">VAT</dt>
        <dd className="font-medium text-stone-950">
          {formatCurrency(totals.vatAmount)}
        </dd>
      </div>
      <div className="flex items-center justify-between gap-3 border-t border-stone-200 pt-3 text-base">
        <dt className="font-semibold text-stone-950">Total</dt>
        <dd className="font-bold text-emerald-800">
          {formatCurrency(totals.totalIncludingVat)}
        </dd>
      </div>
    </dl>
  );
}
