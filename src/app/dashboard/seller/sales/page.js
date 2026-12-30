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
        <Sidebar role="SELLER" active="My Sales" height={1050} />
        <Box x={248} width={1192} height={76} background="#ffffff">
          <Text x={24} y={28} size={14} line={20} weight={500} color="#66786d">
            {"Seller  /  My Sales"}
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
        <Box x={284} y={104} width={1120} height={485}>
          <Box width={1120} height={66}>
            <Text size={34} line={39} weight={700} heading color="#102d25">
              My Sales
            </Text>
            <Text y={44} size={15} line={22} color="#66786d">
              Manage incoming orders and delivery progress.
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
                placeholder="Search order ID or buyer"
                size={14}
                color="#66786d"
              />
            </Box>
            <Action x={550} y={2} width={185} height={44} background="#dfe7de" color="#14533f">
              All order statuses ▾
            </Action>
            <Action x={747} y={2} width={185} height={44} background="#dfe7de" color="#14533f">
              Payment status ▾
            </Action>
          </Box>
          <Box as={Card} y={154} width={1120} height={331} background="#ffffff" radius={12} border="#dfe7de">
            <Box x={21} y={21} width={1080} height={29}>
              <Text size={20} line={29} weight={700} color="#182923">
                Received sales
              </Text>
            </Box>
            <DashboardTable
              title="Received sales"
              top={64}
              columns={["Order ID", "Buyer", "Listing", "Amount", "Payment", "Status", "Action"]}
              widths={[126, 170, 174, 145, 125, 160, 180]}
              rows={[
                [
                  "#BD-1048",
                  "Ayesha Rahman",
                  "iPhone 13",
                  "৳ 38,500",
                  { status: "Paid", tone: "green", width: 45 },
                  { status: "Shipped", tone: "blue", width: 68 },
                  { action: "View sale", href: "/dashboard/seller/sales/1046" },
                ],
                [
                  "#BD-1046",
                  "Rafi Ahmed",
                  "MacBook Air",
                  "৳ 56,000",
                  { status: "Paid", tone: "green", width: 45 },
                  { status: "Confirmed", tone: "blue", width: 82 },
                  { action: "Mark shipped", href: "/dashboard/seller/sales/1046" },
                ],
                [
                  "#BD-1029",
                  "Maliha S.",
                  "Camera",
                  "৳ 29,000",
                  { status: "Paid", tone: "green", width: 45 },
                  { status: "Delivered", tone: "green", width: 75 },
                  { action: "View sale" },
                ],
              ]}
            />
          </Box>
        </Box>
      </Screen>
    </>
  );
}
