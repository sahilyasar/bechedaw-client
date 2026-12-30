import { DashboardScreen } from "@/components/dashboard-layout";
import { DashboardTable } from "@/components/dashboard-table";
import { Heading } from "@/components/headings";
import { Box, Text, Action, Field } from "@/components/market";
import { InputGroup } from "@/components/ui/input-group";

export default function Page() {
  return (
    <DashboardScreen role="ADMIN" active="Manage Categories">
      <Heading
        variant="dashboard"
        title="Manage Categories"
        description="Create, edit and organize the marketplace categories."
      />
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
      <DashboardTable
        title="Product categories"
        y={154}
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
      <Text y={709} size={13} line={19} color="#66786d">
        A category with existing listings cannot be deleted.
      </Text>
    </DashboardScreen>
  );
}
