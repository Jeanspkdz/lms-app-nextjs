import { getAnalytics } from "@/actions/get-analytics";
import { auth } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";
import { DataCard } from "./_components/data-card";
import { Chart } from "./_components/chart";

export default async function AnalyticsPage() {
  const { userId } = await auth();
  if (!userId) redirect("/");

  const { data, totalRevenue, totalSales } = await getAnalytics(userId);
  console.log(data);

  return (
    <div className="p-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <DataCard label="Ventas totales" value={totalSales} />

        <DataCard label="Ingresos totales" value={totalRevenue} shouldFormat />
      </div>

      <Chart data={data} />
    </div>
  );
}
