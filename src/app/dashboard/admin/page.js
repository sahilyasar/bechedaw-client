import { DashboardScreen } from "@/components/dashboard-layout";
import { MetricRow, DashboardCharts } from "@/components/dashboard-summary";
import { DashboardTable } from "@/components/dashboard-table";
import { Heading } from "@/components/headings";
import { Card } from "@/components/ui/card";
import { Box, Text } from "@/components/market";

export default function Page() {
  return (
    <DashboardScreen role="ADMIN" active="Overview" height={1567}>
      <Heading variant="dashboard" title="Overview" description="Monitor marketplace performance and pending approvals." />
      <MetricRow
        y={86}
        metrics={[
          { title: "Total users", value: "1,248", caption: "Registered accounts" },
          { title: "Total sellers", value: "182", caption: "24 pending" },
          { title: "Total listings", value: "456", caption: "78 pending" },
          { title: "Total orders", value: "320", caption: "All statuses" },
          { title: "Total revenue", value: "৳ 4.8L", caption: "Verified payments" },
        ]}
      />
      <DashboardCharts
        y={236}
        title="Monthly orders"
        heights={[46.55, 65.17, 83.79, 74.48, 104.74, 135]}
        breakdown={"Listings by status"}
        items={[
          { label: "Active", value: "290", valueX: 341.23, barWidth: 244.48 },
          { label: "Pending", value: "78", valueX: 351.72, barWidth: 64.94 },
          { label: "Sold", value: "88", valueX: 350.28, barWidth: 72.58 },
        ]}
      />
      <Box y={544} width={1120} height={288}>
        <Box as={Card} width={542} height={288} background="#ffffff" radius={12} border="#dfe7de">
          <Text x={19} y={19} size={20} line={29} weight={700} color="#182923">
            Monthly revenue
          </Text>
          <Text x={19} y={60} size={13} line={19} color="#66786d">
            Illustrative monthly data
          </Text>
          <Box x={19} y={91} width={506} height={190}>
            <Box x={12} y={108.18} width={70.33} height={36.82} background="#ddefc5" radius={5}></Box>
            <Text x={39.1} y={154} size={12} line={17} weight={500} color="#66786d">
              Jul
            </Text>
            <Box x={94.33} y={83.64} width={70.33} height={61.36} background="#ddefc5" radius={5}></Box>
            <Text x={118.51} y={154} size={12} line={17} weight={500} color="#66786d">
              Aug
            </Text>
            <Box x={176.67} y={100.82} width={70.33} height={44.18} background="#ddefc5" radius={5}></Box>
            <Text x={201.02} y={154} size={12} line={17} weight={500} color="#66786d">
              Sep
            </Text>
            <Box x={259} y={39.45} width={70.33} height={105.55} background="#ddefc5" radius={5}></Box>
            <Text x={283.66} y={154} size={12} line={17} weight={500} color="#66786d">
              Oct
            </Text>
            <Box x={341.33} y={66.45} width={70.33} height={78.55} background="#ddefc5" radius={5}></Box>
            <Text x={365.54} y={154} size={12} line={17} weight={500} color="#66786d">
              Nov
            </Text>
            <Box x={423.67} y={10} width={70.33} height={135} background="#14533f" radius={5}></Box>
            <Text x={447.75} y={154} size={12} line={17} weight={500} color="#66786d">
              Dec
            </Text>
          </Box>
        </Box>
        <Box as={Card} x={558} width={562} height={288} background="#ffffff" radius={12} border="#dfe7de">
          <Text x={19} y={19} size={20} line={29} weight={700} color="#182923">
            Popular categories
          </Text>
          <Text x={19} y={60} size={13} line={19} color="#66786d">
            Illustrative monthly data
          </Text>
          <Box x={19} y={91} width={526} height={190}>
            <Box x={12} y={10} width={90.8} height={135} background="#ddefc5" radius={5}></Box>
            <Text x={43.96} y={154} size={12} line={17} weight={500} color="#66786d">
              Tech
            </Text>
            <Box x={114.8} y={64.94} width={90.8} height={80.06} background="#ddefc5" radius={5}></Box>
            <Text x={143.56} y={154} size={12} line={17} weight={500} color="#66786d">
              Home
            </Text>
            <Box x={217.6} y={79.07} width={90.8} height={65.93} background="#ddefc5" radius={5}></Box>
            <Text x={239.28} y={154} size={12} line={17} weight={500} color="#66786d">
              Vehicles
            </Text>
            <Box x={320.4} y={102.62} width={90.8} height={42.38} background="#ddefc5" radius={5}></Box>
            <Text x={348.82} y={154} size={12} line={17} weight={500} color="#66786d">
              Books
            </Text>
            <Box x={423.2} y={115.17} width={90.8} height={29.83} background="#14533f" radius={5}></Box>
            <Text x={446.93} y={154} size={12} line={17} weight={500} color="#66786d">
              Fashion
            </Text>
          </Box>
        </Box>
      </Box>
      <DashboardTable
        title="Pending approvals"
        y={852}
        columns={["Type", "Name / listing", "Submitted", "Status", "Action"]}
        widths={[160, 370, 170, 180, 200]}
        rows={[
          [
            "Seller",
            "Ayesha's Preloved Finds",
            "26 Dec",
            { status: "Pending", tone: "yellow", width: 67 },
            { action: "Review", href: "/dashboard/admin/sellers/review" },
          ],
          [
            "Listing",
            "Mirrorless camera",
            "26 Dec",
            { status: "Pending", tone: "yellow", width: 67 },
            { action: "Review", href: "/dashboard/admin/listings/review" },
          ],
        ]}
      />
      <DashboardCharts
        y={1135}
        title="Seller application approvals"
        heights={[33.75, 54, 74.25, 94.5, 87.75, 135]}
        breakdown={"Application status"}
        items={[
          { label: "Approved", value: "158", valueX: 345.33, barWidth: 301.78 },
          { label: "Pending", value: "24", valueX: 350.91, barWidth: 61.12 },
          { label: "Rejected", value: "10", valueX: 353.04, barWidth: 19.1 },
        ]}
      />
    </DashboardScreen>
  );
}
