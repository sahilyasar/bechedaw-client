import { Box, Text, Photo, Action } from "@/components/market";
import { Card } from "@/components/ui/card";

export function OrderProduct({ title, seller, price }) {
  return (
    <Box x={25} y={70} width={614} height={114}>
      <Box width={152} height={114} radius={8} clip>
        <Box y={-19.48} width={456} height={305.92} clip>
          <Photo src="/products.png" alt={title} />
        </Box>
      </Box>
      <Box x={168} y={5.5} width={430} height={103}>
        <Text size={22} line={32} weight={700} color="#182923">
          {title}
        </Text>
        <Text y={40} size={14} line={20} color="#66786d">
          {seller}
        </Text>
        <Text y={68} size={24} line={35} weight={700} color="#14533f">
          {price}
        </Text>
      </Box>
    </Box>
  );
}

const steps = ["Order placed", "Payment confirmed", "Shipped", "Delivered"];
export function OrderTimeline({ delivered = false, dates = [] }) {
  return (
    <Box
      as={Card}
      x={680}
      y={delivered ? 28 : 0}
      width={440}
      height={delivered ? 296 : 491}
      background="#ffffff"
      radius={12}
      border="#dfe7de"
    >
      <Text x={25} y={25} size={21} line={30} weight={700} color="#182923">
        Order timeline
      </Text>
      {steps.map((step, index) => {
        const completed = delivered || step !== "Delivered";
        return (
          <Box key={step} x={25} y={delivered ? 71 + 39 * index : 73 + 78 * index} width={392} height={delivered ? 23 : 60}>
            <Text size={16} line={23} weight={700} color="#14533f">
              {(completed ? "✓ " : "○ ") + step}
            </Text>
            {!delivered && (
              <Text y={41} size={13} line={19} color="#66786d">
                {dates[index]}
              </Text>
            )}
          </Box>
        );
      })}
      <Action
        x={25}
        y={delivered ? 227 : 385}
        width={392}
        height={44}
        background="#14533f"
        color="#ffffff"
        href={delivered ? "/dashboard/user/reviews/new" : "/dashboard/user/orders/delivered"}
      >
        {delivered ? "Leave a Review" : "Mark as Delivered"}
      </Action>
      {!delivered && (
        <Text x={25} y={447} size={13} line={19} color="#66786d">
          Confirm only when the item has arrived.
        </Text>
      )}
    </Box>
  );
}
