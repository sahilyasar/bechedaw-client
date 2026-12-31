import { Brand } from "@/components/brand";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Screen, Box, Text, Action } from "@/components/market";

export function MobileDashboard({ role, roleWidth, title, metrics, items, message }) {
  const buyer = role === "Buyer";
  return (
    <Screen width={390} height={Math.max(1000, 480 + items.length * 173)} background="#f6f8f4">
      <Box width={390} height={62} background="#102d25">
        <Brand x={14} y={13.5} light />
        <Action
          x={260}
          y={buyer ? 17 : 18}
          width={111}
          height={buyer ? 28 : 26}
          background="#dfe7de"
          color="#14533f"
          href="/menu"
        >
          Menu ☰
        </Action>
      </Box>
      <Box x={16} y={92} width={358} height={656}>
        <Badge
          className="status absolute"
          style={{ left: 0, top: 0, width: roleWidth, background: "#e8f1e8", color: "#14533f" }}
        >
          {role}
        </Badge>
        <Text y={36} size={27} line={39} weight={700} color="#102d25">
          {title}
        </Text>
        {metrics.map((metric, index) => (
          <Box
            key={metric.title}
            as={Card}
            y={82 + 99 * index}
            width={358}
            height={92}
            background="#ffffff"
            radius={12}
            border="#dfe7de"
          >
            <Text x={15} y={15} size={14} line={20} color="#66786d">
              {metric.title}
            </Text>
            <Text x={15} y={41} size={27} line={39} weight={700} color="#102d25">
              {metric.value}
            </Text>
          </Box>
        ))}
        <Text y={280} size={21} line={30} weight={700} color="#182923">
          Recent activity
        </Text>
        {message && (
          <Text y={320} size={15} line={21}>
            {message}
          </Text>
        )}
        {items.map((item, index) => (
          <Box
            key={item.href}
            as={Card}
            y={317 + 173 * index}
            width={358}
            height={166}
            background="#ffffff"
            radius={12}
            border="#dfe7de"
          >
            <Text x={15} y={15} size={16} line={23} weight={700} color="#182923">
              {item.title?.slice(0, 33)}
            </Text>
            <Text x={15} y={45} size={13} line={19} color="#66786d">
              {item.description?.slice(0, 42)}
            </Text>
            <Badge
              className={item.pending ? "status absolute yellow" : "status absolute green"}
              style={{ left: 15, top: 71, width: item.width }}
            >
              {item.status}
            </Badge>
            <Action href={item.href} x={15} y={107} width={330} height={44} background="#dfe7de" color="#14533f">
              View details
            </Action>
          </Box>
        ))}
      </Box>
    </Screen>
  );
}
