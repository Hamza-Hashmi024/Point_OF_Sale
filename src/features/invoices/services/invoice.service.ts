import { DEFAULT_CURRENCY } from "../../../shared/constants/saudi";
import type { Payment } from "../../payments/types/payment.types";
import type { Sale } from "../../sales/types/sale.types";
import type { Invoice, InvoiceSnapshot } from "../types/invoice.types";

type SellerInvoiceProfile = {
  nameEn: string;
  nameAr?: string;
  vatNumber: string;
};

type CreateInvoiceInput = {
  id: string;
  invoiceNumber: string;
  sale: Sale;
  payments: Payment[];
  seller: SellerInvoiceProfile;
  issueDate: string;
  qrPayload?: string;
};

export function createInvoiceSnapshot({
  payments,
  sale,
  seller,
}: Pick<CreateInvoiceInput, "payments" | "sale" | "seller">): InvoiceSnapshot {
  return {
    sale,
    items: sale.items,
    payments,
    seller,
    totals: {
      currency: sale.currency,
      discountAmount: sale.discountAmount,
      subtotalExcludingVat: sale.subtotalExcludingVat,
      totalIncludingVat: sale.totalIncludingVat,
      vatAmount: sale.vatAmount,
    },
  };
}

export function createLocalInvoice(input: CreateInvoiceInput): Invoice {
  const snapshot = createInvoiceSnapshot(input);

  return {
    id: input.id,
    saleId: input.sale.id,
    invoiceNumber: input.invoiceNumber,
    issueDate: input.issueDate,
    currency: DEFAULT_CURRENCY,
    qrPayload: input.qrPayload,
    snapshot,
    totalIncludingVat: input.sale.totalIncludingVat,
    vatAmount: input.sale.vatAmount,
    zatcaStatus: "not_submitted",
  };
}
