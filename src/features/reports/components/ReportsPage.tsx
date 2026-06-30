import { BarChart3 } from "lucide-react";
import { EmptyState } from "../../../shared/components/feedback/EmptyState";
import { PageHeader } from "../../../shared/components/layout/PageHeader";
import { Card, CardContent } from "../../../shared/components/ui/card";

export function ReportsPage() {
  return (
    <div className="min-h-screen">
      <PageHeader
        eyebrow="Insights"
        title="Reports"
        description="Sales, VAT, payment method, cashier session, and sync reconciliation views."
      />
      <div className="grid gap-4 p-4 lg:grid-cols-4">
        {["Gross sales", "VAT collected", "Cash payments", "Mada payments"].map(
          (label) => (
            <Card key={label}>
              <CardContent>
                <p className="text-sm text-stone-500">{label}</p>
                <p className="mt-2 text-2xl font-semibold text-stone-950">0</p>
              </CardContent>
            </Card>
          ),
        )}
      </div>
      <div className="p-4 pt-0">
        <EmptyState
          icon={<BarChart3 className="h-8 w-8" aria-hidden="true" />}
          title="No report data"
          description="Reports will read from local sales first and Zood when connected."
        />
      </div>
    </div>
  );
}
