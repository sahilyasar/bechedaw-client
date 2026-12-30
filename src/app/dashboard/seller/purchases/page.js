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
        <Sidebar role="SELLER" active="My Purchases" height={1050} />
        <Box x={248} width={1192} height={76} background="#ffffff">
          <Text x={24} y={28} size={14} line={20} weight={500} color="#66786d">
            {"Seller  /  My Purchases"}
          </Text>
          <Text x={694} y={28.5} size={13} line={19} weight={500} color="#66786d">
            Notifications
          </Text>
          <Box x={793} y={17} width={149} height={42} href="/dashboard/seller/menu">
            <Box as={Avatar} y={2} width={38} height={38} background="#e8f1e8" radius={19}>
              <AvatarFallback className="bg-transparent">
                <Text x={9.5} y={9} size={14} line={20} weight={700} color="#14533f">
                  TH
                </Text>
              </AvatarFallback>
            </Box>
            <Text x={48} y={11} size={14} line={20} weight={600} color="#182923">
              {"Tanvir Hasan  ▾"}
            </Text>
          </Box>
        </Box>
        <Box x={284} y={104} width={1120} height={417}>
          <Box width={1120} height={66}>
            <Text size={34} line={39} weight={700} heading color="#102d25">
              My Purchases
            </Text>
            <Text y={44} size={15} line={22} color="#66786d">
              Manage products you purchased as a buyer.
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
                placeholder="Search order ID or item"
                size={14}
                color="#66786d"
              />
            </Box>
            <Action x={550} y={2} width={185} height={44} background="#dfe7de" color="#14533f">
              All statuses ▾
            </Action>
          </Box>
          <Box as={Card} y={154} width={1120} height={263} background="#ffffff" radius={12} border="#dfe7de">
            <Box x={21} y={21} width={1080} height={29}>
              <Text size={20} line={29} weight={700} color="#182923">
                My purchase orders
              </Text>
            </Box>
            <DashboardTable
              title="My purchase orders"
              top={64}
              columns={["Order ID", "Listing", "Amount", "Payment", "Order status", "Action"]}
              widths={[145, 236, 165, 140, 164, 230]}
              rows={[
                [
                  "#BD-1039",
                  "Accent chair",
                  "৳ 7,500",
                  { status: "Paid", tone: "green", width: 45 },
                  { status: "Delivered", tone: "green", width: 75 },
                  { action: "View order", href: "/dashboard/user/orders/1048" },
                ],
                [
                  "#BD-1020",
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
