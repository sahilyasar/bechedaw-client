import { Box, Text, Photo } from "@/components/market";

export function Brand({ x, y, light = false, inactive = false }) {
  return (
    <Box x={x} y={y} width={166} height={35} href={inactive ? undefined : "/"}>
      <Text size={24} line={35} weight={700} color={light ? "#ffffff" : "#14533f"}>
        bechedaw
      </Text>
      <Text x={127} y={6} size={16} line={23} weight={700} color={light ? "#ddefc5" : "#14533f"}>
        .com
      </Text>
    </Box>
  );
}
export function BrandPanel() {
  return (
    <aside className="hidden items-center justify-center bg-[#102d25] p-10 text-white lg:flex">
      <div className="w-full max-w-[510px]">
        <div className="relative mb-7 h-[35px]">
          <Brand light />
        </div>
        <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
          <Photo src="/community.png" alt="Neighbours sharing pre-owned goods" />
        </div>
        <h2
          className="mt-6 text-[clamp(34px,3vw,43px)] font-extrabold leading-[1.16]"
          style={{ fontFamily: "Manrope Variable" }}
        >
          Find a new home
          <br />
          for good things.
        </h2>
        <p className="mt-5 text-lg text-[#ddefc5]">Join a trusted community of people who buy, sell and reuse.</p>
        <p className="mt-6 text-sm font-medium text-[#ddefc5]">Verified sellers ・ Community reviews</p>
      </div>
    </aside>
  );
}
