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
        <Sidebar role="SELLER" active="My Listings" height={1050} />
        <Box x={248} width={1192} height={76} background="#ffffff">
          <Text x={24} y={28} size={14} line={20} weight={500} color="#66786d">
            {"Seller  /  My Listings"}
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
        <Box x={284} y={104} width={1120} height={621}>
          <Box width={1120} height={66}>
            <Text size={34} line={39} weight={700} heading color="#102d25">
              My Listings
            </Text>
            <Text y={44} size={15} line={22} color="#66786d">
              Create, edit and monitor the status of your products.
            </Text>
          </Box>
          <Box y={86} width={1120} height={48}>
            <Box as={InputGroup} y={1} width={600} height={46} background="#ffffff" radius={8} border="#dfe7de">
              <Field
                x={13}
                y={13}
                width={570}
                height={20}
                label="Search"
                placeholder="Search your listings"
                size={14}
                color="#66786d"
              />
            </Box>
            <Action x={616} y={2} width={220} height={44} background="#dfe7de" color="#14533f">
              All statuses ▾
            </Action>
            <Action
              x={852}
              y={2}
              width={250}
              height={44}
              background="#14533f"
              color="#ffffff"
              href="/dashboard/seller/listings/create"
            >
              + Create listing
            </Action>
          </Box>
          <Box as={Card} y={154} width={1120} height={467} background="#ffffff" radius={12} border="#dfe7de">
            <Box x={21} y={21} width={1080} height={29}>
              <Text size={20} line={29} weight={700} color="#182923">
                Your listings
              </Text>
            </Box>
            <DashboardTable
              title="Your listings"
              top={64}
              columns={["Listing", "Price", "Status", "Views", "Created", "Action"]}
              widths={[280, 150, 168, 120, 140, 222]}
              rows={[
                [
                  "iPhone 13 · 128GB",
                  "৳ 38,500",
                  { status: "Sold", tone: "green", width: 46 },
                  "245",
                  "22 Dec",
                  { action: "View · Edit", href: "/dashboard/seller/listings/edit" },
                ],
                [
                  "MacBook Air M1",
                  "৳ 56,000",
                  { status: "Approved", tone: "green", width: 77 },
                  "180",
                  "21 Dec",
                  { action: "Edit · Delete", href: "/dashboard/seller/listings/edit" },
                ],
                [
                  "Mirrorless camera",
                  "৳ 29,000",
                  { status: "Pending", tone: "yellow", width: 67 },
                  "0",
                  "26 Dec",
                  { action: "Edit · Delete" },
                ],
                [
                  "Wireless headphones",
                  "৳ 4,200",
                  { status: "Rejected", tone: "red", width: 72 },
                  "0",
                  "25 Dec",
                  { action: "Edit · Delete" },
                ],
                [
                  "City commuter bicycle",
                  "৳ 12,500",
                  { status: "Approved", tone: "green", width: 77 },
                  "96",
                  "24 Dec",
                  { action: "Edit · Delete" },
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
          <Badge className="status absolute" style={{ left: 0, top: 0, width: 53, background: "#e8f1e8", color: "#14533f" }}>
            Seller
          </Badge>
          <Text y={36} size={27} line={39} weight={700} color="#102d25">
            My listings
          </Text>
          <Box as={Card} y={82} width={358} height={92} background="#ffffff" radius={12} border="#dfe7de">
            <Text x={15} y={15} size={14} line={20} color="#66786d">
              Total listings
            </Text>
            <Text x={15} y={41} size={27} line={39} weight={700} color="#102d25">
              12
            </Text>
          </Box>
          <Box as={Card} y={181} width={358} height={92} background="#ffffff" radius={12} border="#dfe7de">
            <Text x={15} y={15} size={14} line={20} color="#66786d">
              Sales revenue
            </Text>
            <Text x={15} y={41} size={27} line={39} weight={700} color="#102d25">
              ৳ 92,400
            </Text>
          </Box>
          <Text y={280} size={21} line={30} weight={700} color="#182923">
            Recent activity
          </Text>
          <Box as={Card} y={317} width={358} height={166} background="#ffffff" radius={12} border="#dfe7de">
            <Text x={15} y={15} size={16} line={23} weight={700} color="#182923">
              MacBook Air M1
            </Text>
            <Text x={15} y={45} size={13} line={19} color="#66786d">
              ৳ 56,000 · 180 views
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
          <Box as={Card} y={490} width={358} height={166} background="#ffffff" radius={12} border="#dfe7de">
            <Text x={15} y={15} size={16} line={23} weight={700} color="#182923">
              Mirrorless camera
            </Text>
            <Text x={15} y={45} size={13} line={19} color="#66786d">
              ৳ 29,000 · 0 views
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
        </Box>
      </Screen>
    </>
  );
}
