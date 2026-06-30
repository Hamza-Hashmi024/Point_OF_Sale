import { create } from "zustand";
import { DEFAULT_CURRENCY } from "../../../shared/constants/saudi";
import type { Product } from "../../products/types/product.types";
import { calculateCartTotals } from "../services/cart-calculation.service";
import type { CartItem, CartTotals } from "../types/cart.types";

type CartState = {
  items: CartItem[];
  totals: CartTotals;
  addProduct: (product: Product, quantity?: number) => void;
  updateQuantity: (localId: string, quantity: number) => void;
  removeItem: (localId: string) => void;
  clearCart: () => void;
};

const emptyTotals: CartTotals = {
  currency: DEFAULT_CURRENCY,
  discountAmount: 0,
  itemCount: 0,
  subtotalExcludingVat: 0,
  taxableAmount: 0,
  totalIncludingVat: 0,
  vatAmount: 0,
};

function createCartItem(product: Product, quantity: number): CartItem {
  return {
    localId: crypto.randomUUID(),
    barcode: product.barcode,
    discountAmount: 0,
    nameAr: product.nameAr,
    nameEn: product.nameEn,
    productId: product.id,
    quantity,
    sku: product.sku,
    unitPriceExcludingVat: product.priceExcludingVat,
    vatRate: product.vatRate,
  };
}

function withTotals(items: CartItem[]) {
  return {
    items,
    totals: items.length > 0 ? calculateCartTotals(items) : emptyTotals,
  };
}

export const useCartStore = create<CartState>((set) => ({
  items: [],
  totals: emptyTotals,
  addProduct: (product, quantity = 1) => {
    set((state) => {
      const existingItem = state.items.find((item) => item.productId === product.id);

      if (existingItem) {
        return withTotals(
          state.items.map((item) =>
            item.localId === existingItem.localId
              ? { ...item, quantity: item.quantity + quantity }
              : item,
          ),
        );
      }

      return withTotals([...state.items, createCartItem(product, quantity)]);
    });
  },
  clearCart: () => ({ items: [], totals: emptyTotals }),
  removeItem: (localId) => {
    set((state) => withTotals(state.items.filter((item) => item.localId !== localId)));
  },
  updateQuantity: (localId, quantity) => {
    set((state) => {
      if (quantity <= 0) {
        return withTotals(state.items.filter((item) => item.localId !== localId));
      }

      return withTotals(
        state.items.map((item) =>
          item.localId === localId ? { ...item, quantity } : item,
        ),
      );
    });
  },
}));
