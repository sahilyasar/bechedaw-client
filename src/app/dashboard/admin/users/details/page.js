import { DashboardTable } from "@/components/dashboard-table";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Screen, Box, Text, Action } from "@/components/market";
import { Sidebar } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={1050} background="#f6f8f4">
        <Sidebar role="ADMIN" active="Manage Users" height={1050} />
        <Box x={248} width={1192} height={76} background="#ffffff">
          <Text x={24} y={28} size={14} line={20} weight={500} color="#66786d">
            {"Admin  /  Manage Users"}
          </Text>
          <Text x={694} y={28.5} size={13} line={19} weight={500} color="#66786d">
            Notifications
          </Text>
          <Box x={793} y={17} width={106} height={42} href="/dashboard/admin/menu">
            <Box as={Avatar} y={2} width={38} height={38} background="#e8f1e8" radius={19}>
              <AvatarFallback className="bg-transparent">
                <Text x={14} y={9} size={14} line={20} weight={700} color="#14533f">
                  A
                </Text>
              </AvatarFallback>
            </Box>
            <Text x={48} y={11} size={14} line={20} weight={600} color="#182923">
              {"Admin  ▾"}
            </Text>
          </Box>
        </Box>
        <Box x={284} y={104} width={1120} height={662}>
          <Box width={1120} height={66}>
            <Text size={34} line={39} weight={700} heading color="#102d25">
              User details · Ayesha Rahman
            </Text>
            <Text y={44} size={15} line={22} color="#66786d">
              Inspect user information, order history and account status.
            </Text>
          </Box>
          <Box as={Card} y={86} width={1120} height={225} background="#ffffff" radius={12} border="#dfe7de">
            <Text x={25} y={25} size={26} line={38} weight={700} color="#182923">
              Ayesha Rahman
            </Text>
            <Text x={25} y={77} size={15} line={22} color="#66786d">
              {"ayesha@example.com  •  Joined 12 Dec 2026"}
            </Text>
            <Badge
              className="status absolute"
              style={{ left: 25, top: 113, width: 58, background: "#e8f1e8", color: "#14533f" }}
            >
              Active
            </Badge>
            <Box x={25} y={156} width={1072} height={44}>
              <Action width={180} height={44} background="#14533f" color="#ffffff" href="/dashboard/admin/sellers">
                Promote to Seller
              </Action>
              <Action x={192} width={138} height={44} background="#b73839" color="#ffffff" href="/dashboard/admin/users">
                Ban user
              </Action>
            </Box>
          </Box>
          <Box as={Card} y={331} width={1120} height={331} background="#ffffff" radius={12} border="#dfe7de">
            <Box x={21} y={21} width={1080} height={29}>
              <Text size={20} line={29} weight={700} color="#182923">
                Orders placed
              </Text>
            </Box>
            <DashboardTable
              title="Orders placed"
              top={64}
              columns={["Order ID", "Listing", "Amount", "Payment", "Order status", "Action"]}
              widths={[145, 236, 165, 140, 164, 230]}
              rows={[
                [
                  "#BD-1048",
                  "iPhone 13",
                  "৳ 38,500",
                  { status: "Paid", tone: "green", width: 45 },
                  { status: "Shipped", tone: "blue", width: 68 },
                  { action: "View order" },
                ],
                [
                  "#BD-1031",
                  "Accent chair",
                  "৳ 7,500",
                  { status: "Paid", tone: "green", width: 45 },
                  { status: "Delivered", tone: "green", width: 75 },
                  { action: "View order" },
                ],
                [
                  "#BD-1019",
                  "Wireless headphones",
                  "৳ 4,200",
                  { status: "Paid", tone: "green", width: 45 },
                  { status: "Delivered", tone: "green", width: 75 },
                  { action: "View order" },
                ],
              ]}
            />
          </Box>
        </Box>
      </Screen>
    </>
  );
}
