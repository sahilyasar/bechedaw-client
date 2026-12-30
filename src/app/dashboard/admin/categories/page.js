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
        <Sidebar role="ADMIN" active="Manage Categories" height={1050} />
        <Box x={248} width={1192} height={76} background="#ffffff">
          <Text x={24} y={28} size={14} line={20} weight={500} color="#66786d">
            {"Admin  /  Manage Categories"}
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
        <Box x={284} y={104} width={1120} height={728}>
          <Box width={1120} height={66}>
            <Text size={34} line={39} weight={700} heading color="#102d25">
              Manage Categories
            </Text>
            <Text y={44} size={15} line={22} color="#66786d">
              Create, edit and organize the marketplace categories.
            </Text>
          </Box>
          <Box y={86} width={1120} height={48}>
            <Box as={InputGroup} y={1} width={812} height={46} background="#ffffff" radius={8} border="#dfe7de">
              <Field
                x={13}
                y={13}
                width={784}
                height={20}
                label="Search"
                placeholder="Search category"
                size={14}
                color="#66786d"
              />
            </Box>
            <Action
              x={828}
              y={2}
              width={292}
              height={44}
              background="#14533f"
              color="#ffffff"
              href="/dashboard/admin/categories/edit"
            >
              + Add category
            </Action>
          </Box>
          <Box as={Card} y={154} width={1120} height={535} background="#ffffff" radius={12} border="#dfe7de">
            <Box x={21} y={21} width={1080} height={29}>
              <Text size={20} line={29} weight={700} color="#182923">
                Product categories
              </Text>
            </Box>
            <DashboardTable
              title="Product categories"
              top={64}
              columns={["Category", "Description", "Listings", "Status", "Action"]}
              widths={[220, 410, 145, 130, 175]}
              rows={[
                [
                  "Electronics",
                  "Phones, computers, cameras",
                  "86",
                  { status: "Active", tone: "green", width: 58 },
                  { action: "Edit · Delete", href: "/dashboard/admin/categories/edit" },
                ],
                [
                  "Furniture",
                  "Home and office furniture",
                  "51",
                  { status: "Active", tone: "green", width: 58 },
                  { action: "Edit · Delete" },
                ],
                [
                  "Vehicles",
                  "Bicycles and more",
                  "42",
                  { status: "Active", tone: "green", width: 58 },
                  { action: "Edit · Delete" },
                ],
                [
                  "Books",
                  "Educational and fiction",
                  "27",
                  { status: "Active", tone: "green", width: 58 },
                  { action: "Edit · Delete" },
                ],
                [
                  "Fashion",
                  "Clothes and accessories",
                  "19",
                  { status: "Active", tone: "green", width: 58 },
                  { action: "Edit · Delete" },
                ],
                [
                  "Home Appliances",
                  "Household equipment",
                  "16",
                  { status: "Active", tone: "green", width: 58 },
                  { action: "Edit · Delete" },
                ],
              ]}
            />
          </Box>
          <Text y={709} size={13} line={19} color="#66786d">
            A category with existing listings cannot be deleted.
          </Text>
        </Box>
      </Screen>
    </>
  );
}
