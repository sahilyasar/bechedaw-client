import { Screen, Box, Text, Action, Field } from "@/components/market";
import { Sidebar } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={1050} background="#f6f8f4">
        <Sidebar role="ADMIN" active="Manage Users" height={1050} />
        <Box x={248} width={1192} height={76} background="#ffffff">
          <Text x={24} y={28} size={14} line={20} weight={500} color="#66786d">
            Admin  /  Manage Users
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
            <Box y={1} width={538} height={46} background="#ffffff" radius={8} border="#dfe7de">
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
          <Box y={154} width={1120} height={399} background="#ffffff" radius={12} border="#dfe7de">
            <Box x={21} y={21} width={1080} height={29}>
              <Text size={20} line={29} weight={700} color="#182923">
                Registered users
              </Text>
            </Box>
            <Box x={21} y={64} width={1080} height={42} background="#eef3ec" radius={8}>
              <Text x={8} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Name
              </Text>
              <Text x={196} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Email
              </Text>
              <Text x={490} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Orders
              </Text>
              <Text x={600} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Account
              </Text>
              <Text x={745} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Joined
              </Text>
              <Text x={885} y={12.5} size={12} line={17} weight={700} color="#66786d">
                Action
              </Text>
            </Box>
            <Box x={21} y={120} width={1080} height={54} radius={4}>
              <Box x={8} y={17.5} width={188} height={19}>
                <Text size={13} line={19} color="#182923">
                  Ayesha Rahman
                </Text>
              </Box>
              <Box x={196} y={17.5} width={294} height={19}>
                <Text size={13} line={19} color="#182923">
                  ayesha@example.com
                </Text>
              </Box>
              <Box x={490} y={17.5} width={110} height={19}>
                <Text size={13} line={19} color="#182923">
                  4
                </Text>
              </Box>
              <Box x={600} y={12.5} width={145} height={29}>
                <Box width={58} height={29} background="#e8f1e8" radius={6}>
                  <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                    Active
                  </Text>
                </Box>
              </Box>
              <Box x={745} y={17.5} width={140} height={19}>
                <Text size={13} line={19} color="#182923">
                  12 Dec
                </Text>
              </Box>
              <Box x={885} y={17.5} width={187} height={19}>
                <Text size={13} line={19} weight={700} color="#14533f" href="/dashboard/admin/users/details">
                  View · Ban
                </Text>
              </Box>
            </Box>
            <Box x={21} y={188} width={1080} height={54} background="#f6f8f4" radius={4}>
              <Box x={8} y={17.5} width={188} height={19}>
                <Text size={13} line={19} color="#182923">
                  Rafi Ahmed
                </Text>
              </Box>
              <Box x={196} y={17.5} width={294} height={19}>
                <Text size={13} line={19} color="#182923">
                  rafi@example.com
                </Text>
              </Box>
              <Box x={490} y={17.5} width={110} height={19}>
                <Text size={13} line={19} color="#182923">
                  2
                </Text>
              </Box>
              <Box x={600} y={12.5} width={145} height={29}>
                <Box width={58} height={29} background="#e8f1e8" radius={6}>
                  <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                    Active
                  </Text>
                </Box>
              </Box>
              <Box x={745} y={17.5} width={140} height={19}>
                <Text size={13} line={19} color="#182923">
                  16 Dec
                </Text>
              </Box>
              <Box x={885} y={17.5} width={187} height={19}>
                <Text size={13} line={19} weight={700} color="#14533f" href="/dashboard/admin/users/details">
                  View · Promote
                </Text>
              </Box>
            </Box>
            <Box x={21} y={256} width={1080} height={54} radius={4}>
              <Box x={8} y={17.5} width={188} height={19}>
                <Text size={13} line={19} color="#182923">
                  Maliha S.
                </Text>
              </Box>
              <Box x={196} y={17.5} width={294} height={19}>
                <Text size={13} line={19} color="#182923">
                  maliha@example.com
                </Text>
              </Box>
              <Box x={490} y={17.5} width={110} height={19}>
                <Text size={13} line={19} color="#182923">
                  1
                </Text>
              </Box>
              <Box x={600} y={12.5} width={145} height={29}>
                <Box width={58} height={29} background="#e8f1e8" radius={6}>
                  <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                    Active
                  </Text>
                </Box>
              </Box>
              <Box x={745} y={17.5} width={140} height={19}>
                <Text size={13} line={19} color="#182923">
                  17 Dec
                </Text>
              </Box>
              <Box x={885} y={17.5} width={187} height={19}>
                <Text size={13} line={19} weight={700} color="#14533f">
                  View · Ban
                </Text>
              </Box>
            </Box>
            <Box x={21} y={324} width={1080} height={54} background="#f6f8f4" radius={4}>
              <Box x={8} y={17.5} width={188} height={19}>
                <Text size={13} line={19} color="#182923">
                  Sami H.
                </Text>
              </Box>
              <Box x={196} y={17.5} width={294} height={19}>
                <Text size={13} line={19} color="#182923">
                  sami@example.com
                </Text>
              </Box>
              <Box x={490} y={17.5} width={110} height={19}>
                <Text size={13} line={19} color="#182923">
                  0
                </Text>
              </Box>
              <Box x={600} y={12.5} width={145} height={29}>
                <Box width={64} height={29} background="#fce8e7" radius={6}>
                  <Text x={10} y={6} size={12} line={17} weight={600} color="#b73839">
                    Banned
                  </Text>
                </Box>
              </Box>
              <Box x={745} y={17.5} width={140} height={19}>
                <Text size={13} line={19} color="#182923">
                  19 Dec
                </Text>
              </Box>
              <Box x={885} y={17.5} width={187} height={19}>
                <Text size={13} line={19} weight={700} color="#14533f" href="/dashboard/admin/users/details">
                  View · Unban
                </Text>
              </Box>
            </Box>
          </Box>
        </Box>
      </Screen>
    </>
  );
}
