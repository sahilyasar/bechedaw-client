import { DashboardTable } from "@/components/dashboard-table";

import { Card } from "@/components/ui/card";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { InputGroup } from "@/components/ui/input-group";
import { Screen, Box, Text, Action, Field } from "@/components/market";
import { Sidebar } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={1050} background="#f6f8f4">
        <Sidebar role="ADMIN" active="Manage Orders" height={1050} />
        <Box x={248} width={1192} height={76} background="#ffffff">
          <Text x={24} y={28} size={14} line={20} weight={500} color="#66786d">
            {"Admin  /  Manage Orders"}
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
        <Box x={284} y={104} width={1120} height={553}>
          <Box width={1120} height={66}>
            <Text size={34} line={39} weight={700} heading color="#102d25">
              Manage Orders
            </Text>
            <Text y={44} size={15} line={22} color="#66786d">
              Monitor all purchases, shipping progress and refund requests.
            </Text>
          </Box>
          <Box y={86} width={1120} height={48}>
            <Box as={InputGroup} y={1} width={538} height={46} background="#ffffff" radius={8} border="#dfe7de">
              <Field
                x={13}
                y={13}
                width={510}
                height={20}
                label="Search"
                placeholder="Search order ID or user"
                size={14}
                color="#66786d"
              />
            </Box>
            <Action x={550} y={2} width={185} height={44} background="#dfe7de" color="#14533f">
              Status ▾
            </Action>
            <Action x={747} y={2} width={185} height={44} background="#dfe7de" color="#14533f">
              Payment status ▾
            </Action>
            <Action x={944} y={2} width={185} height={44} background="#dfe7de" color="#14533f">
              Date range ▾
            </Action>
          </Box>
          <Box as={Card} y={154} width={1120} height={399} background="#ffffff" radius={12} border="#dfe7de">
            <Box x={21} y={21} width={1080} height={29}>
              <Text size={20} line={29} weight={700} color="#182923">
                All marketplace orders
              </Text>
            </Box>
            <DashboardTable
              title="All marketplace orders"
              top={64}
              columns={["Order ID", "Buyer", "Seller", "Amount", "Payment", "Status", "Action"]}
              widths={[135, 160, 160, 146, 130, 160, 189]}
              rows={[
                [
                  "#BD-1048",
                  "Ayesha R.",
                  "Tanvir H.",
                  "৳ 38,500",
                  { status: "Paid", tone: "green", width: 45 },
                  { status: "Shipped", tone: "blue", width: 68 },
                  { action: "View", href: "/dashboard/admin/orders/details" },
                ],
                [
                  "#BD-1046",
                  "Rafi A.",
                  "Tanvir H.",
                  "৳ 56,000",
                  { status: "Paid", tone: "green", width: 45 },
                  { status: "Confirmed", tone: "blue", width: 82 },
                  { action: "View" },
                ],
                [
                  "#BD-1031",
                  "Ayesha R.",
                  "Nabila S.",
                  "৳ 7,500",
                  { status: "Paid", tone: "green", width: 45 },
                  { status: "Delivered", tone: "green", width: 75 },
                  { action: "View" },
                ],
                [
                  "#BD-1018",
                  "Maliha S.",
                  "Rafi A.",
                  "৳ 4,200",
                  { status: "Refunded", tone: "red", width: 76 },
                  { status: "Refunded", tone: "red", width: 76 },
                  { action: "View" },
                ],
              ]}
            />
          </Box>
        </Box>
      </Screen>
    </>
  );
}
