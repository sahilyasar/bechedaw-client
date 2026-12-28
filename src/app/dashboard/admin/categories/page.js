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
            <Box y={1} width={812} height={46} background="#ffffff" radius={8} border="#dfe7de">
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
          <Box y={154} width={1120} height={535} background="#ffffff" radius={12} border="#dfe7de">
            <Box x={21} y={21} width={1080} height={29}>
              <Text size={20} line={29} weight={700} color="#182923">
                Product categories
              </Text>
            </Box>
            <Box x={21} y={64} width={1080} height={42} background="#eef3ec" radius={8}>
              <Text x={8} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Category
              </Text>
              <Text x={228} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Description
              </Text>
              <Text x={638} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Listings
              </Text>
              <Text x={783} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Status
              </Text>
              <Text x={913} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Action
              </Text>
            </Box>
            <Box x={21} y={120} width={1080} height={54} radius={4}>
              <Box x={8} y={17.5} width={220} height={19}>
                <Text size={13} line={19} color="#182923">
                  Electronics
                </Text>
              </Box>
              <Box x={228} y={17.5} width={410} height={19}>
                <Text size={13} line={19} color="#182923">
                  Phones, computers, cameras
                </Text>
              </Box>
              <Box x={638} y={17.5} width={145} height={19}>
                <Text size={13} line={19} color="#182923">
                  86
                </Text>
              </Box>
              <Box x={783} y={12.5} width={130} height={29}>
                <Box width={58} height={29} background="#e8f1e8" radius={6}>
                  <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                    Active
                  </Text>
                </Box>
              </Box>
              <Box x={913} y={17.5} width={159} height={19}>
                <Text size={13} line={19} weight={700} color="#14533f" href="/dashboard/admin/categories/edit">
                  Edit · Delete
                </Text>
              </Box>
            </Box>
            <Box x={21} y={188} width={1080} height={54} background="#f6f8f4" radius={4}>
              <Box x={8} y={17.5} width={220} height={19}>
                <Text size={13} line={19} color="#182923">
                  Furniture
                </Text>
              </Box>
              <Box x={228} y={17.5} width={410} height={19}>
                <Text size={13} line={19} color="#182923">
                  Home and office furniture
                </Text>
              </Box>
              <Box x={638} y={17.5} width={145} height={19}>
                <Text size={13} line={19} color="#182923">
                  51
                </Text>
              </Box>
              <Box x={783} y={12.5} width={130} height={29}>
                <Box width={58} height={29} background="#e8f1e8" radius={6}>
                  <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                    Active
                  </Text>
                </Box>
              </Box>
              <Box x={913} y={17.5} width={159} height={19}>
                <Text size={13} line={19} weight={700} color="#14533f">
                  Edit · Delete
                </Text>
              </Box>
            </Box>
            <Box x={21} y={256} width={1080} height={54} radius={4}>
              <Box x={8} y={17.5} width={220} height={19}>
                <Text size={13} line={19} color="#182923">
                  Vehicles
                </Text>
              </Box>
              <Box x={228} y={17.5} width={410} height={19}>
                <Text size={13} line={19} color="#182923">
                  Bicycles and more
                </Text>
              </Box>
              <Box x={638} y={17.5} width={145} height={19}>
                <Text size={13} line={19} color="#182923">
                  42
                </Text>
              </Box>
              <Box x={783} y={12.5} width={130} height={29}>
                <Box width={58} height={29} background="#e8f1e8" radius={6}>
                  <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                    Active
                  </Text>
                </Box>
              </Box>
              <Box x={913} y={17.5} width={159} height={19}>
                <Text size={13} line={19} weight={700} color="#14533f">
                  Edit · Delete
                </Text>
              </Box>
            </Box>
            <Box x={21} y={324} width={1080} height={54} background="#f6f8f4" radius={4}>
              <Box x={8} y={17.5} width={220} height={19}>
                <Text size={13} line={19} color="#182923">
                  Books
                </Text>
              </Box>
              <Box x={228} y={17.5} width={410} height={19}>
                <Text size={13} line={19} color="#182923">
                  Educational and fiction
                </Text>
              </Box>
              <Box x={638} y={17.5} width={145} height={19}>
                <Text size={13} line={19} color="#182923">
                  27
                </Text>
              </Box>
              <Box x={783} y={12.5} width={130} height={29}>
                <Box width={58} height={29} background="#e8f1e8" radius={6}>
                  <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                    Active
                  </Text>
                </Box>
              </Box>
              <Box x={913} y={17.5} width={159} height={19}>
                <Text size={13} line={19} weight={700} color="#14533f">
                  Edit · Delete
                </Text>
              </Box>
            </Box>
            <Box x={21} y={392} width={1080} height={54} radius={4}>
              <Box x={8} y={17.5} width={220} height={19}>
                <Text size={13} line={19} color="#182923">
                  Fashion
                </Text>
              </Box>
              <Box x={228} y={17.5} width={410} height={19}>
                <Text size={13} line={19} color="#182923">
                  Clothes and accessories
                </Text>
              </Box>
              <Box x={638} y={17.5} width={145} height={19}>
                <Text size={13} line={19} color="#182923">
                  19
                </Text>
              </Box>
              <Box x={783} y={12.5} width={130} height={29}>
                <Box width={58} height={29} background="#e8f1e8" radius={6}>
                  <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                    Active
                  </Text>
                </Box>
              </Box>
              <Box x={913} y={17.5} width={159} height={19}>
                <Text size={13} line={19} weight={700} color="#14533f">
                  Edit · Delete
                </Text>
              </Box>
            </Box>
            <Box x={21} y={460} width={1080} height={54} background="#f6f8f4" radius={4}>
              <Box x={8} y={17.5} width={220} height={19}>
                <Text size={13} line={19} color="#182923">
                  Home Appliances
                </Text>
              </Box>
              <Box x={228} y={17.5} width={410} height={19}>
                <Text size={13} line={19} color="#182923">
                  Household equipment
                </Text>
              </Box>
              <Box x={638} y={17.5} width={145} height={19}>
                <Text size={13} line={19} color="#182923">
                  16
                </Text>
              </Box>
              <Box x={783} y={12.5} width={130} height={29}>
                <Box width={58} height={29} background="#e8f1e8" radius={6}>
                  <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                    Active
                  </Text>
                </Box>
              </Box>
              <Box x={913} y={17.5} width={159} height={19}>
                <Text size={13} line={19} weight={700} color="#14533f">
                  Edit · Delete
                </Text>
              </Box>
            </Box>
          </Box>
          <Text y={709} size={13} line={19} color="#66786d">
            A category with existing listings cannot be deleted.
          </Text>
        </Box>
      </Screen>
    </>
  );
}
