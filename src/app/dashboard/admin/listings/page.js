import { Screen, Box, Text, Action, Field } from "@/components/market";
import { Sidebar } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={1050} background="#f6f8f4">
        <Sidebar role="ADMIN" active="Manage Listings" height={1050} />
        <Box x={248} width={1192} height={76} background="#ffffff">
          <Text x={24} y={28} size={14} line={20} weight={500} color="#66786d">
            Admin  /  Manage Listings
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
            <Box y={1} width={538} height={46} background="#ffffff" radius={8} border="#dfe7de">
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
          <Box y={154} width={1120} height={467} background="#ffffff" radius={12} border="#dfe7de">
            <Box x={21} y={21} width={1080} height={29}>
              <Text size={20} line={29} weight={700} color="#182923">
                Marketplace listings
              </Text>
            </Box>
            <Box x={21} y={64} width={1080} height={42} background="#eef3ec" radius={8}>
              <Text x={8} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Listing
              </Text>
              <Text x={256} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Seller
              </Text>
              <Text x={466} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Price
              </Text>
              <Text x={620} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Status
              </Text>
              <Text x={765} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Featured
              </Text>
              <Text x={890} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Action
              </Text>
            </Box>
            <Box x={21} y={120} width={1080} height={54} radius={4}>
              <Box x={8} y={17.5} width={248} height={19}>
                <Text size={13} line={19} color="#182923">
                  iPhone 13 · 128GB
                </Text>
              </Box>
              <Box x={256} y={17.5} width={210} height={19}>
                <Text size={13} line={19} color="#182923">
                  Tanvir Hasan
                </Text>
              </Box>
              <Box x={466} y={17.5} width={154} height={19}>
                <Text size={13} line={19} color="#182923">
                  ৳ 38,500
                </Text>
              </Box>
              <Box x={620} y={12.5} width={145} height={29}>
                <Box width={46} height={29} background="#e8f1e8" radius={6}>
                  <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                    Sold
                  </Text>
                </Box>
              </Box>
              <Box x={765} y={17.5} width={125} height={19}>
                <Text size={13} line={19} color="#182923">
                  Yes
                </Text>
              </Box>
              <Box x={890} y={17.5} width={182} height={19}>
                <Text size={13} line={19} weight={700} color="#14533f">
                  View
                </Text>
              </Box>
            </Box>
            <Box x={21} y={188} width={1080} height={54} background="#f6f8f4" radius={4}>
              <Box x={8} y={17.5} width={248} height={19}>
                <Text size={13} line={19} color="#182923">
                  MacBook Air M1
                </Text>
              </Box>
              <Box x={256} y={17.5} width={210} height={19}>
                <Text size={13} line={19} color="#182923">
                  Tanvir Hasan
                </Text>
              </Box>
              <Box x={466} y={17.5} width={154} height={19}>
                <Text size={13} line={19} color="#182923">
                  ৳ 56,000
                </Text>
              </Box>
              <Box x={620} y={12.5} width={145} height={29}>
                <Box width={77} height={29} background="#e8f1e8" radius={6}>
                  <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                    Approved
                  </Text>
                </Box>
              </Box>
              <Box x={765} y={17.5} width={125} height={19}>
                <Text size={13} line={19} color="#182923">
                  Yes
                </Text>
              </Box>
              <Box x={890} y={17.5} width={182} height={19}>
                <Text size={13} line={19} weight={700} color="#14533f">
                  Unfeature
                </Text>
              </Box>
            </Box>
            <Box x={21} y={256} width={1080} height={54} radius={4}>
              <Box x={8} y={17.5} width={248} height={19}>
                <Text size={13} line={19} color="#182923">
                  Mirrorless camera
                </Text>
              </Box>
              <Box x={256} y={17.5} width={210} height={19}>
                <Text size={13} line={19} color="#182923">
                  Tanvir Hasan
                </Text>
              </Box>
              <Box x={466} y={17.5} width={154} height={19}>
                <Text size={13} line={19} color="#182923">
                  ৳ 29,000
                </Text>
              </Box>
              <Box x={620} y={12.5} width={145} height={29}>
                <Box width={67} height={29} background="#fff0c9" radius={6}>
                  <Text x={10} y={6} size={12} line={17} weight={600} color="#9b6107">
                    Pending
                  </Text>
                </Box>
              </Box>
              <Box x={765} y={17.5} width={125} height={19}>
                <Text size={13} line={19} color="#182923">
                  No
                </Text>
              </Box>
              <Box x={890} y={17.5} width={182} height={19}>
                <Text size={13} line={19} weight={700} color="#14533f" href="/dashboard/admin/listings/review">
                  Review
                </Text>
              </Box>
            </Box>
            <Box x={21} y={324} width={1080} height={54} background="#f6f8f4" radius={4}>
              <Box x={8} y={17.5} width={248} height={19}>
                <Text size={13} line={19} color="#182923">
                  Wireless headphones
                </Text>
              </Box>
              <Box x={256} y={17.5} width={210} height={19}>
                <Text size={13} line={19} color="#182923">
                  Rafi Ahmed
                </Text>
              </Box>
              <Box x={466} y={17.5} width={154} height={19}>
                <Text size={13} line={19} color="#182923">
                  ৳ 4,200
                </Text>
              </Box>
              <Box x={620} y={12.5} width={145} height={29}>
                <Box width={72} height={29} background="#fce8e7" radius={6}>
                  <Text x={10} y={6} size={12} line={17} weight={600} color="#b73839">
                    Rejected
                  </Text>
                </Box>
              </Box>
              <Box x={765} y={17.5} width={125} height={19}>
                <Text size={13} line={19} color="#182923">
                  No
                </Text>
              </Box>
              <Box x={890} y={17.5} width={182} height={19}>
                <Text size={13} line={19} weight={700} color="#14533f">
                  View
                </Text>
              </Box>
            </Box>
            <Box x={21} y={392} width={1080} height={54} radius={4}>
              <Box x={8} y={17.5} width={248} height={19}>
                <Text size={13} line={19} color="#182923">
                  Accent lounge chair
                </Text>
              </Box>
              <Box x={256} y={17.5} width={210} height={19}>
                <Text size={13} line={19} color="#182923">
                  Nabila S.
                </Text>
              </Box>
              <Box x={466} y={17.5} width={154} height={19}>
                <Text size={13} line={19} color="#182923">
                  ৳ 7,500
                </Text>
              </Box>
              <Box x={620} y={12.5} width={145} height={29}>
                <Box width={77} height={29} background="#e8f1e8" radius={6}>
                  <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                    Approved
                  </Text>
                </Box>
              </Box>
              <Box x={765} y={17.5} width={125} height={19}>
                <Text size={13} line={19} color="#182923">
                  Yes
                </Text>
              </Box>
              <Box x={890} y={17.5} width={182} height={19}>
                <Text size={13} line={19} weight={700} color="#14533f">
                  Unfeature
                </Text>
              </Box>
            </Box>
          </Box>
        </Box>
      </Screen>
    </>
  );
}
