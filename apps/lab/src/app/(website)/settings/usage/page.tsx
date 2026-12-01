import type { EngineTransaction } from "@/components/billing/types";
import { UsagePane } from "@/components/billing/usage-pane";
import { toTransaction } from "@/components/billing/utils";
import { ENGINE_PATHS } from "@/lib/engine/constants";
import { engineGet } from "@/lib/engine/data";

export const metadata = {
  title: "Usage",
};

export default async function Page() {
  const data = await engineGet<{ transactions: EngineTransaction[] }>(ENGINE_PATHS.transactions);

  return <UsagePane transactions={data?.transactions.map(toTransaction) ?? []} />;
}
