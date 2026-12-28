import { Screen, Box, Text, Action, Field } from "@/components/market";
import { Sidebar } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={1050} background="#f6f8f4">
        <Sidebar role="ADMIN" active="Manage Categories" height={1050} />
        <Box x={248} width={1192} height={76} background="#ffffff">
          <Text x={24} y={28} size={14} line={20} weight={500} color="#66786d">
            Admin  /  Manage Categories
          </Text>
          <Text x={694} y={28.5} size={13} line={19} weight={500} color="#66786d">
            Notifications
          </Text>
          <Box x={793} y={17} width={106} height={42} href="/dashboard/admin/menu">
            <Box y={2} width={38} height={38} background="#e8f1e8" radius={19}>
              <Text x={14} y={9} size={14} line={20} weight={700} color="#14533f">
                A
              </Text>
            </Box>
            <Text x={48} y={11} size={14} line={20} weight={600} color="#182923">
              Admin  ▾
            </Text>
          </Box>
        </Box>
        <Box x={284} y={104} width={1120} height={692}>
          <Box width={1120} height={66}>
            <Text size={34} line={39} weight={700} heading color="#102d25">
              Add / edit category
            </Text>
            <Text y={44} size={15} line={22} color="#66786d">
              Create a category or update an existing category.
            </Text>
          </Box>
          <Box y={86} width={1120} height={606} background="#ffffff" radius={12} border="#dfe7de">
            <Box x={25} y={25} width={1072} height={72}>
              <Text size={13} line={19} weight={600} color="#182923">
                Category name
              </Text>
              <Box y={26} width={1072} height={46} background="#ffffff" radius={8} border="#dfe7de">
                <Field
                  x={13}
                  y={1}
                  width={1048}
                  height={44}
                  label="Category name"
                  placeholder="Electronics"
                  size={14}
                  color="#182923"
                />
              </Box>
            </Box>
            <Box x={25} y={115} width={1072} height={156}>
              <Text size={13} line={19} weight={600} color="#182923">
                Description
              </Text>
              <Box y={26} width={1072} height={130} background="#ffffff" radius={8} border="#dfe7de">
                <Text x={13} y={13} size={14} line={20} color="#66786d">
                  Phones, computers and cameras
                </Text>
              </Box>
            </Box>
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
                ●  Active category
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
        </Box>
      </Screen>
    </>
  );
}
