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
        <Sidebar role="ADMIN" active="Manage Listings" height={1050} />
        <Box x={248} width={1192} height={76} background="#ffffff">
          <Text x={24} y={28} size={14} line={20} weight={500} color="#66786d">
            {"Admin  /  Manage Listings"}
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
        <Box x={284} y={104} width={1120} height={621}>
          <Box width={1120} height={66}>
            <Text size={34} line={39} weight={700} heading color="#102d25">
              Manage Listings
            </Text>
            <Text y={44} size={15} line={22} color="#66786d">
              Moderate listings and control what appears in the marketplace.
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
                placeholder="Search title, seller or category"
                size={14}
                color="#66786d"
              />
            </Box>
            <Action x={550} y={2} width={185} height={44} background="#dfe7de" color="#14533f">
              All statuses ▾
            </Action>
            <Action x={747} y={2} width={185} height={44} background="#dfe7de" color="#14533f">
              Sort by newest ▾
            </Action>
          </Box>
          <Box as={Card} y={154} width={1120} height={467} background="#ffffff" radius={12} border="#dfe7de">
            <Box x={21} y={21} width={1080} height={29}>
              <Text size={20} line={29} weight={700} color="#182923">
                Marketplace listings
              </Text>
            </Box>
            <DashboardTable
              title="Marketplace listings"
              top={64}
              columns={["Listing", "Seller", "Price", "Status", "Featured", "Action"]}
              widths={[248, 210, 154, 145, 125, 198]}
              rows={[
                [
                  "iPhone 13 · 128GB",
                  "Tanvir Hasan",
                  "৳ 38,500",
                  { status: "Sold", tone: "green", width: 46 },
                  "Yes",
                  { action: "View" },
                ],
                [
                  "MacBook Air M1",
                  "Tanvir Hasan",
                  "৳ 56,000",
                  { status: "Approved", tone: "green", width: 77 },
                  "Yes",
                  { action: "Unfeature" },
                ],
                [
                  "Mirrorless camera",
                  "Tanvir Hasan",
                  "৳ 29,000",
                  { status: "Pending", tone: "yellow", width: 67 },
                  "No",
                  { action: "Review", href: "/dashboard/admin/listings/review" },
                ],
                [
                  "Wireless headphones",
                  "Rafi Ahmed",
                  "৳ 4,200",
                  { status: "Rejected", tone: "red", width: 72 },
                  "No",
                  { action: "View" },
                ],
                [
                  "Accent lounge chair",
                  "Nabila S.",
                  "৳ 7,500",
                  { status: "Approved", tone: "green", width: 77 },
                  "Yes",
                  { action: "Unfeature" },
                ],
              ]}
            />
          </Box>
        </Box>
      </Screen>
    </>
  );
}
