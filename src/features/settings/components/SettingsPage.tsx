import { Receipt, WifiOff } from "lucide-react";
import { appConfig } from "../../../app/config/app.config";
import { PageHeader } from "../../../shared/components/layout/PageHeader";
import { Badge } from "../../../shared/components/ui/badge";
import { Card, CardContent, CardHeader } from "../../../shared/components/ui/card";
import { TenantSettingsCard } from "../../tenancy/components/TenantSettingsCard";
import { useTenant } from "../../tenancy/hooks/useTenant";

export function SettingsPage() {
  const { activeTenant } = useTenant();

  const settingsSections = [
    {
      title: "Invoice",
      value: `${appConfig.defaultVatRate * 100}% VAT, ${appConfig.currency}`,
      icon: Receipt,
    },
    {
      title: "Connection",
      value:
        activeTenant.connectionMode === "nathmny_connected"
          ? "Nathmny connected mode"
          : "Standalone mode",
      icon: WifiOff,
    },
  ];

  return (
    <div className="min-h-screen">
      <PageHeader
        eyebrow="Terminal"
        title="Settings"
        description="Business, receipt, tax, register, and Nathmny connection settings."
        actions={<Badge tone="neutral">{appConfig.countryCode}</Badge>}
      />

      <div className="grid gap-4 p-4 lg:grid-cols-3">
        <TenantSettingsCard />

        {settingsSections.map((section) => {
          const Icon = section.icon;

          return (
            <Card key={section.title}>
              <CardHeader>
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-md bg-emerald-100 text-emerald-800">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="text-sm font-semibold text-stone-950">
                    {section.title}
                  </h2>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-stone-600">{section.value}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}