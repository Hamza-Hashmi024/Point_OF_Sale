import { ReceiptText } from "lucide-react";
import { EmptyState } from "../../../shared/components/feedback/EmptyState";
import { PageHeader } from "../../../shared/components/layout/PageHeader";
import { Badge } from "../../../shared/components/ui/badge";
import { Card, CardContent } from "../../../shared/components/ui/card";

export function SalesPage() {
  return (
    <div className="min-h-screen">
      <PageHeader
        eyebrow="Transactions"
        title="Sales"
        description="Completed sales remain local first and sync to Zood through idempotent queue items."
        actions={<Badge tone="success">SQLite first</Badge>}
      />
      <div className="grid gap-4 p-4 lg:grid-cols-3">
        <Card>
          <CardContent>
            <p className="text-sm text-stone-500">Today</p>
            <p className="mt-2 text-2xl font-semibold text-stone-950">SAR 0.00</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent>
            <p className="text-sm text-stone-500">Invoices</p>
            <p className="mt-2 text-2xl font-semibold text-stone-950">0</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent>
            <p className="text-sm text-stone-500">Pending sync</p>
            <p className="mt-2 text-2xl font-semibold text-stone-950">0</p>
          </CardContent>
        </Card>
      </div>
      <div className="p-4 pt-0">
        <EmptyState
          icon={<ReceiptText className="h-8 w-8" aria-hidden="true" />}
          title="No sales recorded"
          description="Completed sales will appear here with invoice and sync status."
        />
      </div>
    </div>
  );
}
