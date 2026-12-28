import { Screen, Box, Text, Action, Field, Photo } from "@/components/market";
import { Sidebar } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={1120} background="#f6f8f4">
        <Sidebar role="SELLER" active="My Listings" height={1120} />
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
        <Box x={284} y={104} width={1120} height={776}>
          <Box width={1120} height={66}>
            <Text size={34} line={39} weight={700} heading color="#102d25">
              Edit listing
            </Text>
            <Text y={44} size={15} line={22} color="#66786d">
              Update the listing while keeping historical order records intact.
            </Text>
          </Box>
          <Box y={86} width={1120} height={690} background="#ffffff" radius={12} border="#dfe7de">
            <Box x={25} y={25} width={1072} height={72}>
              <Text size={13} line={19} weight={600} color="#182923">
                Listing title
              </Text>
              <Box y={26} width={1072} height={46} background="#ffffff" radius={8} border="#dfe7de">
                <Field
                  x={13}
                  y={1}
                  width={1048}
                  height={44}
                  label="Listing title"
                  placeholder="MacBook Air M1"
                  size={14}
                  color="#182923"
                />
              </Box>
            </Box>
            <Box x={25} y={113} width={1072} height={136}>
              <Text size={13} line={19} weight={600} color="#182923">
                Description
              </Text>
              <Box y={26} width={1072} height={110} background="#ffffff" radius={8} border="#dfe7de">
                <Text x={13} y={13} size={14} line={20} color="#66786d">
                  8GB RAM, 256GB SSD. Good condition, charger included.
                </Text>
              </Box>
            </Box>
            <Box x={25} y={265} width={1072} height={72}>
              <Box width={528} height={72}>
                <Text size={13} line={19} weight={600} color="#182923">
                  Category
                </Text>
                <Box y={26} width={528} height={46} background="#ffffff" radius={8} border="#dfe7de">
                  <Field
                    x={13}
                    y={1}
                    width={504}
                    height={44}
                    label="Category"
                    placeholder="Electronics ▾"
                    size={14}
                    color="#182923"
                  />
                </Box>
              </Box>
              <Box x={544} width={528} height={72}>
                <Text size={13} line={19} weight={600} color="#182923">
                  Condition
                </Text>
                <Box y={26} width={528} height={46} background="#ffffff" radius={8} border="#dfe7de">
                  <Field
                    x={13}
                    y={1}
                    width={504}
                    height={44}
                    label="Condition"
                    placeholder="Used ▾"
                    size={14}
                    color="#182923"
                  />
                </Box>
              </Box>
            </Box>
            <Box x={25} y={353} width={1072} height={72}>
              <Box width={528} height={72}>
                <Text size={13} line={19} weight={600} color="#182923">
                  Price (BDT)
                </Text>
                <Box y={26} width={528} height={46} background="#ffffff" radius={8} border="#dfe7de">
                  <Field
                    x={13}
                    y={1}
                    width={504}
                    height={44}
                    label="Price (BDT)"
                    placeholder="56000"
                    size={14}
                    color="#182923"
                  />
                </Box>
              </Box>
              <Box x={544} width={528} height={72}>
                <Text size={13} line={19} weight={600} color="#182923">
                  Location
                </Text>
                <Box y={26} width={528} height={46} background="#ffffff" radius={8} border="#dfe7de">
                  <Field
                    x={13}
                    y={1}
                    width={504}
                    height={44}
                    label="Location"
                    placeholder="Dhanmondi, Dhaka"
                    size={14}
                    color="#182923"
                  />
                </Box>
              </Box>
            </Box>
            <Box x={25} y={441} width={1072} height={128} background="#f6f8f4" radius={9} border="#dfe7de">
              <Box x={17} y={16} width={128} height={96} radius={8} clip>
                <Box x={-128} y={-16.41} width={384} height={257.62} clip>
                  <Photo src="/products.png" alt="Product image · MacBook Air M1" />
                </Box>
              </Box>
              <Box x={163} y={11} width={650} height={106}>
                <Text size={18} line={26} weight={700} color="#182923">
                  Product photos
                </Text>
                <Text y={34} size={14} line={20} color="#66786d">
                  Upload clear images showing the actual item and condition.
                </Text>
                <Action y={62} width={180} height={44} background="#dfe7de" color="#14533f">
                  Replace images
                </Action>
              </Box>
            </Box>
            <Text x={25} y={585} size={14} line={20} color="#66786d">
              Listings are reviewed by the admin before appearing in the marketplace.
            </Text>
            <Box x={25} y={621} width={1072} height={44}>
              <Action width={216} height={44} background="#14533f" color="#ffffff" href="/dashboard/seller/listings">
                Save changes
              </Action>
              <Action x={228} width={140} height={44} background="#dfe7de" color="#14533f" href="/dashboard/seller/listings">
                Cancel
              </Action>
              <Action
                x={380}
                width={170}
                height={44}
                background="#b73839"
                color="#ffffff"
                href="/dashboard/seller/listings/delete"
              >
                Delete listing
              </Action>
            </Box>
          </Box>
        </Box>
      </Screen>
    </>
  );
}
