import { Screen, Box, Text, Action, Field, Photo } from "@/components/market";
import { Navbar3, MobileNavigation3, FooterLinks7 } from "@/components/sections";
export default function Page() {
  return (
    <>
      <Screen width={1440} height={1180} background="#f6f8f4">
        <Navbar3 />
        <Box x={64} y={150} width={1312} height={670}>
          <Box width={1312} height={66}>
            <Text size={32} line={37} weight={700} heading color="#102d25">
              Secure checkout
            </Text>
            <Text y={43} size={16} line={23} color="#66786d">
              Confirm delivery details before continuing to payment.
            </Text>
          </Box>
          <Box y={94} width={1312} height={576}>
            <Box width={780} height={576} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={25} y={25} size={22} line={32} weight={700} color="#182923">
                Shipping information
              </Text>
              <Box x={25} y={75} width={732} height={72}>
                <Box width={358} height={72}>
                  <Text size={13} line={19} weight={600} color="#182923">
                    Full name
                  </Text>
                  <Box y={26} width={358} height={46} background="#ffffff" radius={8} border="#dfe7de">
                    <Field
                      x={13}
                      y={1}
                      width={334}
                      height={44}
                      label="Full name"
                      placeholder="Ayesha Rahman"
                      size={14}
                      color="#182923"
                    />
                  </Box>
                </Box>
                <Box x={374} width={358} height={72}>
                  <Text size={13} line={19} weight={600} color="#182923">
                    Phone number
                  </Text>
                  <Box y={26} width={358} height={46} background="#ffffff" radius={8} border="#dfe7de">
                    <Field
                      x={13}
                      y={1}
                      width={334}
                      height={44}
                      label="Phone number"
                      placeholder="+880 17XX XXX XXX"
                      size={14}
                      color="#182923"
                    />
                  </Box>
                </Box>
              </Box>
              <Box x={25} y={165} width={732} height={72}>
                <Text size={13} line={19} weight={600} color="#182923">
                  Street address
                </Text>
                <Box y={26} width={732} height={46} background="#ffffff" radius={8} border="#dfe7de">
                  <Field
                    x={13}
                    y={1}
                    width={708}
                    height={44}
                    label="Street address"
                    placeholder="House 25, Road 4"
                    size={14}
                    color="#182923"
                  />
                </Box>
              </Box>
              <Box x={25} y={255} width={732} height={72}>
                <Box width={358} height={72}>
                  <Text size={13} line={19} weight={600} color="#182923">
                    City
                  </Text>
                  <Box y={26} width={358} height={46} background="#ffffff" radius={8} border="#dfe7de">
                    <Field x={13} y={1} width={334} height={44} label="City" placeholder="Dhaka" size={14} color="#182923" />
                  </Box>
                </Box>
                <Box x={374} width={358} height={72}>
                  <Text size={13} line={19} weight={600} color="#182923">
                    Postal code
                  </Text>
                  <Box y={26} width={358} height={46} background="#ffffff" radius={8} border="#dfe7de">
                    <Field
                      x={13}
                      y={1}
                      width={334}
                      height={44}
                      label="Postal code"
                      placeholder="1209"
                      size={14}
                      color="#182923"
                    />
                  </Box>
                </Box>
              </Box>
              <Box x={25} y={345} width={732} height={1} background="#dfe7de"></Box>
              <Text x={25} y={364} size={20} line={29} weight={700} color="#182923">
                Payment method
              </Text>
              <Box x={25} y={411} width={732} height={78} background="#e8f1e8" radius={8} border="#14533f">
                <Text x={15} y={15} size={15} line={22} weight={700} color="#14533f">
                  ● Online payment · Stripe / SSLCommerz
                </Text>
                <Text x={15} y={44} size={13} line={19} color="#66786d">
                  {"You'll be redirected to the secure payment provider."}
                </Text>
              </Box>
              <Action x={25} y={507} width={732} height={44} background="#14533f" color="#ffffff" href="/payment/processing">
                Continue to payment
              </Action>
            </Box>
            <Box x={804} width={508} height={412} background="#ffffff" radius={12} border="#dfe7de">
              <Text x={25} y={25} size={24} line={35} weight={700} color="#182923">
                Order summary
              </Text>
              <Box x={25} y={78} width={460} height={92}>
                <Box width={120} height={92} radius={8} clip>
                  <Box y={-14.38} width={360} height={241.52} clip>
                    <Photo src="/products.png" alt="Product image · iPhone 13 · 128GB" />
                  </Box>
                </Box>
                <Box x={132} y={1.5} width={320} height={89}>
                  <Text size={17} line={25} weight={700} color="#182923">
                    iPhone 13 · 128GB
                  </Text>
                  <Text y={31} size={14} line={20} color="#66786d">
                    From Tanvir Hasan
                  </Text>
                  <Text y={57} size={22} line={32} weight={700} color="#14533f">
                    ৳ 38,500
                  </Text>
                </Box>
              </Box>
              <Box x={25} y={188} width={460} height={1} background="#dfe7de"></Box>
              <Text x={25} y={207} size={16} line={23} color="#182923">
                Item subtotal                  ৳ 38,500
              </Text>
              <Text x={25} y={248} size={16} line={23} color="#66786d">
                Delivery                             ৳ 0
              </Text>
              <Box x={25} y={289} width={460} height={1} background="#dfe7de"></Box>
              <Text x={25} y={308} size={22} line={32} weight={700} color="#102d25">
                Total                               ৳ 38,500
              </Text>
              <Box x={25} y={358} width={175} height={29} background="#e8f1e8" radius={6}>
                <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
                  Payment verified on server
                </Text>
              </Box>
            </Box>
          </Box>
        </Box>
        <Box y={862} width={1440} height={318} background="#102d25">
          <FooterLinks7 x={64} y={42} />
          <Text x={64} y={254} size={13} line={19} color="#ddefc5">
            © 2026 Bechedaw.com      •      support@bechedaw.com      •      X     /     Facebook     /     Instagram
          </Text>
        </Box>
      </Screen>
      <Screen width={390} height={990} background="#f6f8f4">
        <MobileNavigation3 />
        <Box x={16} y={138} width={358} height={804}>
          <Text size={27} line={39} weight={700} color="#102d25">
            Secure checkout
          </Text>
          <Text y={57} size={14} line={20} color="#66786d">
            Confirm delivery details.
          </Text>
          <Box y={95} width={358} height={100} background="#ffffff" radius={12} border="#dfe7de">
            <Box x={13} y={13} width={334} height={74}>
              <Box width={98} height={74} radius={8} clip>
                <Box y={-12.31} width={294} height={197.24} clip>
                  <Photo src="/products.png" alt="Product image · iPhone 13 · 128GB" />
                </Box>
              </Box>
              <Box x={110} y={8.5} width={224} height={57}>
                <Text size={16} line={23} weight={700} color="#182923">
                  iPhone 13 · 128GB
                </Text>
                <Text y={29} size={19} line={28} weight={700} color="#14533f">
                  ৳ 38,500
                </Text>
              </Box>
            </Box>
          </Box>
          <Box y={213} width={358} height={72}>
            <Text size={13} line={19} weight={600} color="#182923">
              Full name
            </Text>
            <Box y={26} width={358} height={46} background="#ffffff" radius={8} border="#dfe7de">
              <Field
                x={13}
                y={1}
                width={334}
                height={44}
                label="Full name"
                placeholder="Ayesha Rahman"
                size={14}
                color="#182923"
              />
            </Box>
          </Box>
          <Box y={303} width={358} height={72}>
            <Text size={13} line={19} weight={600} color="#182923">
              Phone
            </Text>
            <Box y={26} width={358} height={46} background="#ffffff" radius={8} border="#dfe7de">
              <Field
                x={13}
                y={1}
                width={334}
                height={44}
                label="Phone"
                placeholder="+880 17XX XXX XXX"
                size={14}
                color="#182923"
              />
            </Box>
          </Box>
          <Box y={393} width={358} height={72}>
            <Text size={13} line={19} weight={600} color="#182923">
              Street address
            </Text>
            <Box y={26} width={358} height={46} background="#ffffff" radius={8} border="#dfe7de">
              <Field
                x={13}
                y={1}
                width={334}
                height={44}
                label="Street address"
                placeholder="House 25, Road 4"
                size={14}
                color="#182923"
              />
            </Box>
          </Box>
          <Box y={483} width={358} height={72}>
            <Text size={13} line={19} weight={600} color="#182923">
              City
            </Text>
            <Box y={26} width={358} height={46} background="#ffffff" radius={8} border="#dfe7de">
              <Field x={13} y={1} width={334} height={44} label="City" placeholder="Dhaka" size={14} color="#182923" />
            </Box>
          </Box>
          <Box y={573} width={358} height={72}>
            <Text size={13} line={19} weight={600} color="#182923">
              Postal code
            </Text>
            <Box y={26} width={358} height={46} background="#ffffff" radius={8} border="#dfe7de">
              <Field x={13} y={1} width={334} height={44} label="Postal code" placeholder="1209" size={14} color="#182923" />
            </Box>
          </Box>
          <Box y={663} width={151} height={29} background="#e8f1e8" radius={6}>
            <Text x={10} y={6} size={12} line={17} weight={600} color="#14533f">
              Secure online gateway
            </Text>
          </Box>
          <Text y={710} size={22} line={32} weight={700} color="#102d25">
            Order total   ৳ 38,500
          </Text>
          <Action y={760} width={358} height={44} background="#14533f" color="#ffffff">
            Continue to payment
          </Action>
        </Box>
      </Screen>
    </>
  );
}
