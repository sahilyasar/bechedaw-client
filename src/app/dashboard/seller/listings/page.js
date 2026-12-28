import { Screen, Box, Text, Action, Field } from "@/components/market";
import { Sidebar } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={1050} background="#f6f8f4">
        <Sidebar role="SELLER" active="My Listings" height={1050} />
        <Box x={248} width={1192} height={76} background="#ffffff">
          <Text x={24} y={28} size={14} line={20} weight={500} color="#66786d">
            Seller  /  My Listings
          </Text>
          <Text x={694} y={28.5} size={13} line={19} weight={500} color="#66786d">
            Notifications
          </Text>
          <Box x={793} y={17} width={149} height={42} href="/dashboard/seller/menu">
            <Box y={2} width={38} height={38} background="#e8f1e8" radius={19}>
              <Text x={9.5} y={9} size={14} line={20} weight={700} color="#14533f">
                TH
              </Text>
            </Box>
            <Text x={48} y={11} size={14} line={20} weight={600} color="#182923">
              Tanvir Hasan  ▾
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
            <Box y={1} width={600} height={46} background="#ffffff" radius={8} border="#dfe7de">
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
          <Box y={154} width={1120} height={467} background="#ffffff" radius={12} border="#dfe7de">
            <Box x={21} y={21} width={1080} height={29}>
              <Text size={20} line={29} weight={700} color="#182923">
                Your listings
              </Text>
            </Box>
            <Box x={21} y={64} width={1080} height={42} background="#eef3ec" radius={8}>
              <Text x={8} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Listing
              </Text>
              <Text x={288} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Price
              </Text>
              <Text x={438} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Status
              </Text>
              <Text x={606} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Views
              </Text>
              <Text x={726} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Created
              </Text>
              <Text x={866} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Action
              </Text>
            </Box>
            <Box x={21} y={120} width={1080} height={54} radius={4}>
              <Box x={8} y={17.5} width={280} height={19}>
                <Text size={13} line={19} color="#182923">
                  iPhone 13 · 128GB
                </Text>
              </Box>
              <Box x={288} y={17.5} width={150} height={19}>
                <Text size={13} line={19} color="#182923">
                  ৳ 38,500
                </Text>
              </Box>
              <Box x={438} y={12.5} width={168} height={29}>
                <Box width={46} height={29} background="#e8f1e8" radius={6}>
                  <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                    Sold
                  </Text>
                </Box>
              </Box>
              <Box x={606} y={17.5} width={120} height={19}>
                <Text size={13} line={19} color="#182923">
                  245
                </Text>
              </Box>
              <Box x={726} y={17.5} width={140} height={19}>
                <Text size={13} line={19} color="#182923">
                  22 Dec
                </Text>
              </Box>
              <Box x={866} y={17.5} width={206} height={19}>
                <Text size={13} line={19} weight={700} color="#14533f" href="/dashboard/seller/listings/edit">
                  View · Edit
                </Text>
              </Box>
            </Box>
            <Box x={21} y={188} width={1080} height={54} background="#f6f8f4" radius={4}>
              <Box x={8} y={17.5} width={280} height={19}>
                <Text size={13} line={19} color="#182923">
                  MacBook Air M1
                </Text>
              </Box>
              <Box x={288} y={17.5} width={150} height={19}>
                <Text size={13} line={19} color="#182923">
                  ৳ 56,000
                </Text>
              </Box>
              <Box x={438} y={12.5} width={168} height={29}>
                <Box width={77} height={29} background="#e8f1e8" radius={6}>
                  <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                    Approved
                  </Text>
                </Box>
              </Box>
              <Box x={606} y={17.5} width={120} height={19}>
                <Text size={13} line={19} color="#182923">
                  180
                </Text>
              </Box>
              <Box x={726} y={17.5} width={140} height={19}>
                <Text size={13} line={19} color="#182923">
                  21 Dec
                </Text>
              </Box>
              <Box x={866} y={17.5} width={206} height={19}>
                <Text size={13} line={19} weight={700} color="#14533f" href="/dashboard/seller/listings/edit">
                  Edit · Delete
                </Text>
              </Box>
            </Box>
            <Box x={21} y={256} width={1080} height={54} radius={4}>
              <Box x={8} y={17.5} width={280} height={19}>
                <Text size={13} line={19} color="#182923">
                  Mirrorless camera
                </Text>
              </Box>
              <Box x={288} y={17.5} width={150} height={19}>
                <Text size={13} line={19} color="#182923">
                  ৳ 29,000
                </Text>
              </Box>
              <Box x={438} y={12.5} width={168} height={29}>
                <Box width={67} height={29} background="#fff0c9" radius={6}>
                  <Text x={10} y={6} size={12} line={17} weight={600} color="#9b6107">
                    Pending
                  </Text>
                </Box>
              </Box>
              <Box x={606} y={17.5} width={120} height={19}>
                <Text size={13} line={19} color="#182923">
                  0
                </Text>
              </Box>
              <Box x={726} y={17.5} width={140} height={19}>
                <Text size={13} line={19} color="#182923">
                  26 Dec
                </Text>
              </Box>
              <Box x={866} y={17.5} width={206} height={19}>
                <Text size={13} line={19} weight={700} color="#14533f">
                  Edit · Delete
                </Text>
              </Box>
            </Box>
            <Box x={21} y={324} width={1080} height={54} background="#f6f8f4" radius={4}>
              <Box x={8} y={17.5} width={280} height={19}>
                <Text size={13} line={19} color="#182923">
                  Wireless headphones
                </Text>
              </Box>
              <Box x={288} y={17.5} width={150} height={19}>
                <Text size={13} line={19} color="#182923">
                  ৳ 4,200
                </Text>
              </Box>
              <Box x={438} y={12.5} width={168} height={29}>
                <Box width={72} height={29} background="#fce8e7" radius={6}>
                  <Text x={10} y={6} size={12} line={17} weight={600} color="#b73839">
                    Rejected
                  </Text>
                </Box>
              </Box>
              <Box x={606} y={17.5} width={120} height={19}>
                <Text size={13} line={19} color="#182923">
                  0
                </Text>
              </Box>
              <Box x={726} y={17.5} width={140} height={19}>
                <Text size={13} line={19} color="#182923">
                  25 Dec
                </Text>
              </Box>
              <Box x={866} y={17.5} width={206} height={19}>
                <Text size={13} line={19} weight={700} color="#14533f">
                  Edit · Delete
                </Text>
              </Box>
            </Box>
            <Box x={21} y={392} width={1080} height={54} radius={4}>
              <Box x={8} y={17.5} width={280} height={19}>
                <Text size={13} line={19} color="#182923">
                  City commuter bicycle
                </Text>
              </Box>
              <Box x={288} y={17.5} width={150} height={19}>
                <Text size={13} line={19} color="#182923">
                  ৳ 12,500
                </Text>
              </Box>
              <Box x={438} y={12.5} width={168} height={29}>
                <Box width={77} height={29} background="#e8f1e8" radius={6}>
                  <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                    Approved
                  </Text>
                </Box>
              </Box>
              <Box x={606} y={17.5} width={120} height={19}>
                <Text size={13} line={19} color="#182923">
                  96
                </Text>
              </Box>
              <Box x={726} y={17.5} width={140} height={19}>
                <Text size={13} line={19} color="#182923">
                  24 Dec
                </Text>
              </Box>
              <Box x={866} y={17.5} width={206} height={19}>
                <Text size={13} line={19} weight={700} color="#14533f">
                  Edit · Delete
                </Text>
              </Box>
            </Box>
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
          <Box width={53} height={29} background="#e8f1e8" radius={6}>
            <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
              Seller
            </Text>
          </Box>
          <Text y={36} size={27} line={39} weight={700} color="#102d25">
            My listings
          </Text>
          <Box y={82} width={358} height={92} background="#ffffff" radius={12} border="#dfe7de">
            <Text x={15} y={15} size={14} line={20} color="#66786d">
              Total listings
            </Text>
            <Text x={15} y={41} size={27} line={39} weight={700} color="#102d25">
              12
            </Text>
          </Box>
          <Box y={181} width={358} height={92} background="#ffffff" radius={12} border="#dfe7de">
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
          <Box y={317} width={358} height={166} background="#ffffff" radius={12} border="#dfe7de">
            <Text x={15} y={15} size={16} line={23} weight={700} color="#182923">
              MacBook Air M1
            </Text>
            <Text x={15} y={45} size={13} line={19} color="#66786d">
              ৳ 56,000 · 180 views
            </Text>
            <Box x={15} y={71} width={77} height={29} background="#e8f1e8" radius={6}>
              <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                Approved
              </Text>
            </Box>
            <Action x={15} y={107} width={330} height={44} background="#dfe7de" color="#14533f">
              View details
            </Action>
          </Box>
          <Box y={490} width={358} height={166} background="#ffffff" radius={12} border="#dfe7de">
            <Text x={15} y={15} size={16} line={23} weight={700} color="#182923">
              Mirrorless camera
            </Text>
            <Text x={15} y={45} size={13} line={19} color="#66786d">
              ৳ 29,000 · 0 views
            </Text>
            <Box x={15} y={71} width={67} height={29} background="#fff0c9" radius={6}>
              <Text x={10} y={6} size={12} line={17} weight={600} color="#9b6107">
                Pending
              </Text>
            </Box>
            <Action x={15} y={107} width={330} height={44} background="#dfe7de" color="#14533f">
              View details
            </Action>
          </Box>
        </Box>
      </Screen>
    </>
  );
}
