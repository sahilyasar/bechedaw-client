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
        <Sidebar role="ADMIN" active="Transactions" height={1050} />
        <Box x={248} width={1192} height={76} background="#ffffff">
          <Text x={24} y={28} size={14} line={20} weight={500} color="#66786d">
            {"Admin  /  Transactions"}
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
        <Box x={284} y={104} width={1120} height={635}>
          <Box width={1120} height={66}>
            <Text size={34} line={39} weight={700} heading color="#102d25">
              Transactions
            </Text>
            <Text y={44} size={15} line={22} color="#66786d">
              Monitor payment activity and verified revenue.
            </Text>
          </Box>
          <Box y={86} width={1120} height={130}>
            <Box as={Card} width={362.67} height={130} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={19} y={19} size={14} line={20} weight={500} color="#66786d">
                Total revenue
              </Text>
              <Text x={19} y={47} size={32} line={37} weight={700} heading color="#102d25">
                ৳ 4.8L
              </Text>
              <Text x={19} y={92} size={12} line={17} weight={500} color="#14533f">
                All successful payments
              </Text>
            </Box>
            <Box as={Card} x={378.67} width={362.67} height={130} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={19} y={19} size={14} line={20} weight={500} color="#66786d">
                Paid transactions
              </Text>
              <Text x={19} y={47} size={32} line={37} weight={700} heading color="#102d25">
                284
              </Text>
              <Text x={19} y={92} size={12} line={17} weight={500} color="#14533f">
                Verified
              </Text>
            </Box>
            <Box as={Card} x={757.33} width={362.67} height={130} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={19} y={19} size={14} line={20} weight={500} color="#66786d">
                Refunded amount
              </Text>
              <Text x={19} y={47} size={32} line={37} weight={700} heading color="#102d25">
                ৳ 12,300
              </Text>
              <Text x={19} y={92} size={12} line={17} weight={500} color="#14533f">
                Sample data
              </Text>
            </Box>
          </Box>
          <Box y={236} width={1120} height={48}>
            <Box as={InputGroup} y={1} width={538} height={46} background="#ffffff" radius={8} border="#dfe7de">
              <Field
                x={13}
                y={13}
                width={510}
                height={20}
                label="Search"
                placeholder="Search transaction ID"
                size={14}
                color="#66786d"
              />
            </Box>
            <Action x={550} y={2} width={185} height={44} background="#dfe7de" color="#14533f">
              Payment status ▾
            </Action>
            <Action x={747} y={2} width={185} height={44} background="#dfe7de" color="#14533f">
              Method ▾
            </Action>
          </Box>
          <Box as={Card} y={304} width={1120} height={331} background="#ffffff" radius={12} border="#dfe7de">
            <Box x={21} y={21} width={1080} height={29}>
              <Text size={20} line={29} weight={700} color="#182923">
                Payment transactions
              </Text>
            </Box>
            <DashboardTable
              title="Payment transactions"
              top={64}
              columns={["Transaction ID", "Order", "Buyer", "Seller", "Amount", "Method", "Status"]}
              widths={[170, 145, 145, 145, 155, 130, 190]}
              rows={[
                [
                  "TXN-1048",
                  "#BD-1048",
                  "Ayesha R.",
                  "Tanvir H.",
                  "৳ 38,500",
                  "Stripe",
                  { status: "Paid", tone: "green", width: 45 },
                ],
                [
                  "TXN-1046",
                  "#BD-1046",
                  "Rafi A.",
                  "Tanvir H.",
                  "৳ 56,000",
                  "Stripe",
                  { status: "Paid", tone: "green", width: 45 },
                ],
                [
                  "TXN-1018",
                  "#BD-1018",
                  "Maliha S.",
                  "Rafi A.",
                  "৳ 4,200",
                  "Stripe",
                  { status: "Refunded", tone: "red", width: 76 },
                ],
              ]}
            />
          </Box>
        </Box>
      </Screen>
    </>
  );
}
