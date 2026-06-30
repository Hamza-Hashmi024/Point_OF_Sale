import { Banknote, CreditCard, Smartphone } from "lucide-react";
import { Button } from "../../../shared/components/ui/button";
import { PAYMENT_METHOD_LABELS } from "../../../shared/constants/saudi";
import type { PaymentMethod } from "../../payments/types/payment.types";

type PaymentPanelProps = {
  disabled: boolean;
};

const paymentMethods: Array<{
  method: PaymentMethod;
  icon: typeof CreditCard;
}> = [
  { method: "cash", icon: Banknote },
  { method: "mada", icon: CreditCard },
  { method: "card", icon: CreditCard },
  { method: "apple_pay", icon: Smartphone },
  { method: "stc_pay", icon: Smartphone },
];

export function PaymentPanel({ disabled }: PaymentPanelProps) {
  return (
    <div className="grid grid-cols-2 gap-2">
      {paymentMethods.map((item) => {
        const Icon = item.icon;

        return (
          <Button
            key={item.method}
            className="h-14 justify-start"
            disabled={disabled}
            type="button"
            variant={item.method === "cash" ? "primary" : "secondary"}
          >
            <Icon className="h-5 w-5" aria-hidden="true" />
            <span>{PAYMENT_METHOD_LABELS[item.method]}</span>
          </Button>
        );
      })}
    </div>
  );
}
