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
        <Box x={284} y={104} width={1120} height={553}>
          <Box width={1120} height={66}>
            <Text size={34} line={39} weight={700} heading color="#102d25">
              Manage Users
            </Text>
            <Text y={44} size={15} line={22} color="#66786d">
              Search, inspect, ban/unban or promote user accounts.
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
                placeholder="Search by name or email"
                size={14}
                color="#66786d"
              />
            </Box>
            <Action x={550} y={2} width={185} height={44} background="#dfe7de" color="#14533f">
              Account status ▾
            </Action>
          </Box>
          <Box as={Card} y={154} width={1120} height={399} background="#ffffff" radius={12} border="#dfe7de">
            <Box x={21} y={21} width={1080} height={29}>
              <Text size={20} line={29} weight={700} color="#182923">
                Registered users
              </Text>
            </Box>
            <DashboardTable
              title="Registered users"
              top={64}
              columns={["Name", "Email", "Orders", "Account", "Joined", "Action"]}
              widths={[188, 294, 110, 145, 140, 203]}
              rows={[
                [
                  "Ayesha Rahman",
                  "ayesha@example.com",
                  "4",
                  { status: "Active", tone: "green", width: 58 },
                  "12 Dec",
                  { action: "View · Ban", href: "/dashboard/admin/users/details" },
                ],
                [
                  "Rafi Ahmed",
                  "rafi@example.com",
                  "2",
                  { status: "Active", tone: "green", width: 58 },
                  "16 Dec",
                  { action: "View · Promote", href: "/dashboard/admin/users/details" },
                ],
                [
                  "Maliha S.",
                  "maliha@example.com",
                  "1",
                  { status: "Active", tone: "green", width: 58 },
                  "17 Dec",
                  { action: "View · Ban" },
                ],
                [
                  "Sami H.",
                  "sami@example.com",
                  "0",
                  { status: "Banned", tone: "red", width: 64 },
                  "19 Dec",
                  { action: "View · Unban", href: "/dashboard/admin/users/details" },
                ],
              ]}
            />
          </Box>
        </Box>
      </Screen>
    </>
  );
}
