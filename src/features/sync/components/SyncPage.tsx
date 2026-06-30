import { RefreshCw } from "lucide-react";
import { EmptyState } from "../../../shared/components/feedback/EmptyState";
import { PageHeader } from "../../../shared/components/layout/PageHeader";
import { Badge } from "../../../shared/components/ui/badge";
import { Card, CardContent } from "../../../shared/components/ui/card";

const syncStats = [
  { label: "Pending", value: 0, tone: "warning" },
  { label: "Processing", value: 0, tone: "info" },
  { label: "Failed", value: 0, tone: "danger" },
] as const;

export function SyncPage() {
  return (
    <div className="min-h-screen">
      <PageHeader
        eyebrow="Zood connector"
        title="Sync"
        description="Offline queue for products, sales, payments, invoices, and ZATCA status updates."
        actions={<Badge tone="warning">Disconnected</Badge>}
      />
      <div className="grid gap-4 p-4 lg:grid-cols-3">
        {syncStats.map((stat) => (
          <Card key={stat.label}>
            <CardContent>
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm text-stone-500">{stat.label}</p>
                <Badge tone={stat.tone}>{stat.label}</Badge>
              </div>
              <p className="mt-2 text-2xl font-semibold text-stone-950">
                {stat.value}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
      <div className="p-4 pt-0">
        <EmptyState
          icon={<RefreshCw className="h-8 w-8" aria-hidden="true" />}
          title="Queue is empty"
          description="Failed operations will retry without duplicating backend invoices."
        />
      </div>
    </div>
  );
}
