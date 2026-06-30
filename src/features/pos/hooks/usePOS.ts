import { useMemo } from "react";
import { useCart } from "./useCart";

export function usePOS() {
  const cart = useCart();

  return useMemo(
    () => ({
      cart,
      canCheckout: cart.items.length > 0 && cart.totals.totalIncludingVat > 0,
    }),
    [cart],
  );
}
