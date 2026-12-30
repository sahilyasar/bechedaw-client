import { DashboardTable } from "@/components/dashboard-table";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { InputGroup } from "@/components/ui/input-group";
import { Screen, Box, Text, Action, Field } from "@/components/market";
import { Sidebar } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={1050} background="#f6f8f4">
        <Sidebar role="ADMIN" active="Manage Sellers" height={1050} />
        <Box x={248} width={1192} height={76} background="#ffffff">
          <Text x={24} y={28} size={14} line={20} weight={500} color="#66786d">
            {"Admin  /  Manage Sellers"}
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
              Manage Sellers
            </Text>
            <Text y={44} size={15} line={22} color="#66786d">
              Review verification requests and manage approved sellers.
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
                placeholder="Search seller or business"
                size={14}
                color="#66786d"
              />
            </Box>
            <Action x={550} y={2} width={185} height={44} background="#dfe7de" color="#14533f">
              Seller status ▾
            </Action>
          </Box>
          <Box as={Card} y={154} width={1120} height={399} background="#ffffff" radius={12} border="#dfe7de">
            <Box x={21} y={21} width={1080} height={29}>
              <Text size={20} line={29} weight={700} color="#182923">
                Seller accounts
              </Text>
            </Box>
            <DashboardTable
              title="Seller accounts"
              top={64}
              columns={["Seller", "Business", "Sales", "Seller status", "Joined", "Action"]}
              widths={[182, 254, 85, 155, 125, 279]}
              rows={[
                [
                  "Tanvir Hasan",
                  "Tanvir's Secondhand",
                  "8",
                  { status: "Approved", tone: "green", width: 77 },
                  "12 Dec",
                  { action: "View · Suspend" },
                ],
                [
                  "Ayesha Rahman",
                  "Ayesha's Preloved Finds",
                  "0",
                  { status: "Pending", tone: "yellow", width: 67 },
                  "26 Dec",
                  { action: "Review", href: "/dashboard/admin/sellers/review" },
                ],
                [
                  "Nabila S.",
                  "Nabila Home Finds",
                  "4",
                  { status: "Approved", tone: "green", width: 77 },
                  "15 Dec",
                  { action: "View" },
                ],
                [
                  "Sami H.",
                  "Sami Gadget Shop",
                  "0",
                  { status: "Rejected", tone: "red", width: 72 },
                  "19 Dec",
                  { action: "View" },
                ],
              ]}
            />
          </Box>
        </Box>
      </Screen>
      <Screen width={390} height={1000} background="#f6f8f4">
        <Box width={390} height={62} background="#102d25">
          <Box x={14} y={13.5} width={166} height={35} href="/">
            <Text size={24} line={35} weight={700} color="#ffffff">
              bechedaw
            </Text>
            <Text x={127} y={6} size={16} line={23} weight={700} color="#ddefc5">
              .com
            </Text>
          </Box>
          <Action x={260} y={18} width={111} height={26} background="#dfe7de" color="#14533f" href="/menu">
            Menu ☰
          </Action>
        </Box>
        <Box x={16} y={92} width={358} height={656}>
          <Badge className="status absolute" style={{ left: 0, top: 0, width: 58, background: "#e8f1e8", color: "#14533f" }}>
            Admin
          </Badge>
          <Text y={36} size={27} line={39} weight={700} color="#102d25">
            Manage sellers
          </Text>
          <Box as={Card} y={82} width={358} height={92} background="#ffffff" radius={12} border="#dfe7de">
            <Text x={15} y={15} size={14} line={20} color="#66786d">
              Total sellers
            </Text>
            <Text x={15} y={41} size={27} line={39} weight={700} color="#102d25">
              182
            </Text>
          </Box>
          <Box as={Card} y={181} width={358} height={92} background="#ffffff" radius={12} border="#dfe7de">
            <Text x={15} y={15} size={14} line={20} color="#66786d">
              Pending applications
            </Text>
            <Text x={15} y={41} size={27} line={39} weight={700} color="#102d25">
              24
            </Text>
          </Box>
          <Text y={280} size={21} line={30} weight={700} color="#182923">
            Recent activity
          </Text>
          <Box as={Card} y={317} width={358} height={166} background="#ffffff" radius={12} border="#dfe7de">
            <Text x={15} y={15} size={16} line={23} weight={700} color="#182923">
              {"Ayesha's Preloved Finds"}
            </Text>
            <Text x={15} y={45} size={13} line={19} color="#66786d">
              Submitted 26 Dec 2026
            </Text>
            <Badge
              className="status absolute"
              style={{ left: 15, top: 71, width: 67, background: "#fff0c9", color: "#9b6107" }}
            >
              Pending
            </Badge>
            <Action x={15} y={107} width={330} height={44} background="#dfe7de" color="#14533f">
              View details
            </Action>
          </Box>
          <Box as={Card} y={490} width={358} height={166} background="#ffffff" radius={12} border="#dfe7de">
            <Text x={15} y={15} size={16} line={23} weight={700} color="#182923">
              {"Tanvir's Secondhand"}
            </Text>
            <Text x={15} y={45} size={13} line={19} color="#66786d">
              8 sales
            </Text>
            <Badge
              className="status absolute"
              style={{ left: 15, top: 71, width: 77, background: "#e8f1e8", color: "#14533f" }}
            >
              Approved
            </Badge>
            <Action x={15} y={107} width={330} height={44} background="#dfe7de" color="#14533f">
              View details
            </Action>
          </Box>
        </Box>
      </Screen>
    </>
  );
}
