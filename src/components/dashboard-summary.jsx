import { Card } from "@/components/ui/card";
import { Box, Text } from "@/components/market";

export function MetricRow({ y, metrics }) {
  const width = (1120 - 16 * (metrics.length - 1)) / metrics.length;
  return (
    <Box y={y} width={1120} height={130}>
      {metrics.map((metric, index) => (
        <Box
          key={metric.title}
          as={Card}
          x={(width + 16) * index}
          width={width}
          height={130}
          background="#ffffff"
          radius={12}
          border="#dfe7de"
        >
          <Text x={19} y={19} size={14} line={20} weight={500} color="#66786d">
            {metric.title}
          </Text>
          <Text x={19} y={47} size={32} line={37} weight={700} heading color="#102d25">
            {metric.value}
          </Text>
          <Text x={19} y={92} size={12} line={17} weight={500} color="#14533f">
            {metric.caption}
          </Text>
        </Box>
      ))}
    </Box>
  );
}
const months = ["Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const labelPositions = [51.1, 154.51, 261.02, 367.66, 473.54, 579.75];
function MonthlyChart({ title, heights }) {
  return (
    <Box as={Card} width={686} height={288} background="#ffffff" radius={12} border="#dfe7de">
      <Text x={19} y={19} size={20} line={29} weight={700} color="#182923">
        {title}
      </Text>
      <Text x={19} y={60} size={13} line={19} color="#66786d">
        Illustrative monthly data
      </Text>
      <Box x={19} y={91} width={650} height={190}>
        {months.map((month, index) => (
          <div key={month}>
            <Box
              x={12 + (index * 638) / 6}
              y={145 - heights[index]}
              width={94.33}
              height={heights[index]}
              background={index === 5 ? "#14533f" : "#ddefc5"}
              radius={5}
            />
            <Text x={labelPositions[index]} y={154} size={12} line={17} weight={500} color="#66786d">
              {month}
            </Text>
          </div>
        ))}
      </Box>
    </Box>
  );
}
function Breakdown({ title, items }) {
  return (
    <Box as={Card} x={702} width={418} height={288} background="#ffffff" radius={12} border="#dfe7de">
      <Text x={19} y={19} size={20} line={29} weight={700} color="#182923">
        {title}
      </Text>
      {items.map((item, index) => (
        <Box key={item.label} x={19} y={62 + index * 60} width={382} height={46}>
          <Text y={1.5} size={14} line={20} weight={500} color="#66786d">
            {item.label}
          </Text>
          <Text x={item.valueX} y={1.5} size={14} line={20} weight={700} color="#14533f">
            {item.value}
          </Text>
          <Box y={37} width={382} height={9} background="#eef3ec" radius={5}>
            <Box width={item.barWidth} height={9} background="#14533f" radius={5} />
          </Box>
        </Box>
      ))}
    </Box>
  );
}
export function DashboardCharts({ y, title, heights, breakdown, items }) {
  return (
    <Box y={y} width={1120} height={288}>
      <MonthlyChart title={title} heights={heights} />
      <Breakdown title={breakdown} items={items} />
    </Box>
  );
}
