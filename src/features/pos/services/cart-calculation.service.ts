import { DEFAULT_CURRENCY } from "../../../shared/constants/saudi";
import { calculateVatAmount, roundMoney } from "../../invoices/services/vat.service";
import type {
  CartItem,
  CartLineTotals,
  CartTotals,
} from "../types/cart.types";

export function calculateCartLine(item: CartItem): CartLineTotals {
  const subtotalExcludingVat = roundMoney(
    item.unitPriceExcludingVat * item.quantity,
  );
  const discountAmount = roundMoney(item.discountAmount);
  const taxableAmount = Math.max(
    0,
    roundMoney(subtotalExcludingVat - discountAmount),
  );
  const vatAmount = calculateVatAmount(taxableAmount, item.vatRate);
  const totalIncludingVat = roundMoney(taxableAmount + vatAmount);

  return {
    subtotalExcludingVat,
    discountAmount,
    taxableAmount,
    vatAmount,
    totalIncludingVat,
  };
}

export function calculateCartTotals(items: CartItem[]): CartTotals {
  const totals = items.reduce<CartTotals>(
    (currentTotals, item) => {
      const line = calculateCartLine(item);

      return {
        currency: DEFAULT_CURRENCY,
        itemCount: currentTotals.itemCount + item.quantity,
        subtotalExcludingVat: roundMoney(
          currentTotals.subtotalExcludingVat + line.subtotalExcludingVat,
        ),
        discountAmount: roundMoney(
          currentTotals.discountAmount + line.discountAmount,
        ),
        taxableAmount: roundMoney(
          currentTotals.taxableAmount + line.taxableAmount,
        ),
        vatAmount: roundMoney(currentTotals.vatAmount + line.vatAmount),
        totalIncludingVat: roundMoney(
          currentTotals.totalIncludingVat + line.totalIncludingVat,
        ),
      };
    },
    {
      currency: DEFAULT_CURRENCY,
      discountAmount: 0,
      itemCount: 0,
      subtotalExcludingVat: 0,
      taxableAmount: 0,
      totalIncludingVat: 0,
      vatAmount: 0,
    },
  );

  return totals;
}
