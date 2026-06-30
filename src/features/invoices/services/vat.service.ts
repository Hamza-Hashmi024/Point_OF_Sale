import { DEFAULT_VAT_RATE } from "../../../shared/constants/saudi";

export function roundMoney(amount: number) {
  return Math.round((amount + Number.EPSILON) * 100) / 100;
}

export function calculateVatAmount(
  taxableAmount: number,
  vatRate = DEFAULT_VAT_RATE,
) {
  return roundMoney(taxableAmount * vatRate);
}

export function calculateTotalIncludingVat(
  taxableAmount: number,
  vatRate = DEFAULT_VAT_RATE,
) {
  return roundMoney(taxableAmount + calculateVatAmount(taxableAmount, vatRate));
}

export function splitInclusiveVatAmount(
  totalIncludingVat: number,
  vatRate = DEFAULT_VAT_RATE,
) {
  const taxableAmount = roundMoney(totalIncludingVat / (1 + vatRate));
  const vatAmount = roundMoney(totalIncludingVat - taxableAmount);

  return {
    taxableAmount,
    vatAmount,
  };
}
