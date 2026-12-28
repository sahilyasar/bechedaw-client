import { Screen, Box, Text, Action } from "@/components/market";
import { Sidebar } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={1050} background="#f6f8f4">
        <Sidebar role="ADMIN" active="Manage Sellers" height={1050} />
        <Box x={248} width={1192} height={76} background="#ffffff">
          <Text x={24} y={28} size={14} line={20} weight={500} color="#66786d">
            Admin  /  Manage Sellers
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
        <Box x={284} y={104} width={1120} height={506}>
          <Box width={1120} height={66}>
            <Text size={34} line={39} weight={700} heading color="#102d25">
              Seller verification · Review
            </Text>
            <Text y={44} size={15} line={22} color="#66786d">
              Validate the pending application before approving seller access.
            </Text>
          </Box>
          <Box y={86} width={1120} height={420}>
            <Box width={662} height={420} background="#ffffff" radius={12} border="#dfe7de">
              <Box x={25} y={25} width={67} height={29} background="#fff0c9" radius={6}>
                <Text x={10} y={6} size={12} line={17} weight={600} color="#9b6107">
                  Pending
                </Text>
              </Box>
              <Text x={25} y={70} size={26} line={38} weight={700} color="#182923">
                Ayesha Rahman
              </Text>
              <Text x={25} y={124} size={14} line={20} color="#66786d">
                Business name
              </Text>
              <Text x={25} y={160} size={17} line={25} weight={700} color="#182923">
                {"Ayesha's Preloved Finds"}
              </Text>
              <Text x={25} y={201} size={14} line={20} color="#66786d">
                Business description
              </Text>
              <Text x={25} y={237} size={16} line={23} color="#182923">
                I plan to sell carefully maintained furniture, books and electronics.
              </Text>
              <Box x={25} y={276} width={614} height={1} background="#dfe7de"></Box>
              <Text x={25} y={293} size={18} line={26} weight={700} color="#182923">
                Verification document
              </Text>
              <Box x={25} y={335} width={614} height={60} background="#f6f8f4" radius={8} border="#dfe7de">
                <Text x={13} y={20} size={14} line={20} weight={500} color="#182923">
                  verification_document.pdf
                </Text>
                <Action x={415} y={8} width={176} height={44} background="#dfe7de" color="#14533f">
                  View document
                </Action>
              </Box>
            </Box>
            <Box x={680} width={440} height={399} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={25} y={25} size={22} line={32} weight={700} color="#182923">
                Decision
              </Text>
              <Box x={25} y={71} width={392} height={154}>
                <Text size={13} line={19} weight={600} color="#182923">
                  Review note (optional)
                </Text>
                <Box y={26} width={392} height={128} background="#ffffff" radius={8} border="#dfe7de">
                  <Text x={13} y={13} size={14} line={20} color="#66786d">
                    Add an internal note or rejection reason.
                  </Text>
                </Box>
              </Box>
              <Action
                x={25}
                y={239}
                width={392}
                height={44}
                background="#14533f"
                color="#ffffff"
                href="/dashboard/admin/sellers"
              >
                Approve seller
              </Action>
              <Action
                x={25}
                y={297}
                width={392}
                height={44}
                background="#b73839"
                color="#ffffff"
                href="/dashboard/admin/sellers"
              >
                Reject application
              </Action>
              <Text x={25} y={355} size={13} line={19} color="#66786d">
                Approval enables the account to create product listings.
              </Text>
            </Box>
          </Box>
        </Box>
      </Screen>
    </>
  );
}
