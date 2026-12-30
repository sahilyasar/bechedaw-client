import { DashboardScreen } from "@/components/dashboard-layout";
import { Heading } from "@/components/headings";
import { Card } from "@/components/ui/card";
import { Box, Text, Action, LabeledField } from "@/components/market";

export default function Page() {
  return (
    <DashboardScreen role="ADMIN" active="Manage Categories">
      <Heading
        variant="dashboard"
        title="Add / edit category"
        description="Create a category or update an existing category."
      />
      <Box as={Card} y={86} width={1120} height={606} background="#ffffff" radius={12} border="#dfe7de">
        <LabeledField id="field-1" x={25} y={25} width={1072} label="Category name" placeholder="Electronics" dark />
        <LabeledField
          id="field-2"
          x={25}
          y={115}
          width={1072}
          label="Description"
          placeholder="Phones, computers and cameras"
          multilineHeight={130}
        />
        <Box x={25} y={289} width={1072} height={128} background="#f6f8f4" radius={8} border="#dfe7de">
          <Text x={17} y={17} size={17} line={25} weight={700} color="#182923">
            Upload category image
          </Text>
          <Action x={17} y={52} width={190} height={44} background="#dfe7de" color="#14533f">
            Choose image
          </Action>
        </Box>
        <Box x={25} y={435} width={1072} height={22}>
          <Text size={15} line={22} weight={700} color="#14533f">
            {"●  Active category"}
          </Text>
        </Box>
        <Action
          x={25}
          y={475}
          width={180}
          height={44}
          background="#14533f"
          color="#ffffff"
          href="/dashboard/admin/categories"
        >
          Save category
        </Action>
        <Action
          x={25}
          y={537}
          width={180}
          height={44}
          background="#dfe7de"
          color="#14533f"
          href="/dashboard/admin/categories"
        >
          Cancel
        </Action>
      </Box>
    </DashboardScreen>
  );
}
