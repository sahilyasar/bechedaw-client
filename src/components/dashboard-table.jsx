import { isValidElement } from "react";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Box, Text, Action } from "@/components/market";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";

function CellValue({ value }) {
  if (isValidElement(value)) return value;
  if (value == null) return "—";
  if (typeof value !== "object")
    return (
      <span className="block truncate" title={String(value)}>
        {value}
      </span>
    );
  if (value.href) return <Link href={value.href}>{value.action}</Link>;
  if (value.action) return <strong>{value.action}</strong>;
  return (
    <Badge className={"status " + value.tone} style={{ width: value.width }}>
      {value.status}
    </Badge>
  );
}

export function DashboardTable({ title, columns, widths, rows, y, link, linkLabel }) {
  return (
    <Box
      as={Card}
      y={y}
      width={1120}
      height={(link ? 142 : 127) + rows.length * 68}
      background="#ffffff"
      radius={12}
      border="#dfe7de"
    >
      <Text x={21} y={link ? 28.5 : 21} size={20} line={29} weight={700} color="#182923">
        {title}
      </Text>
      {link && (
        <Action x={867} y={21} width={216} height={44} background="#dfe7de" color="#14533f" href={link}>
          {linkLabel}
        </Action>
      )}
      <div className="records" style={{ top: link ? 79 : 64 }}>
        <Table aria-label={title}>
          <TableHeader>
            <TableRow>
              {columns.map((column, index) => (
                <TableHead key={column} style={{ width: widths[index] }}>
                  {column}
                </TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row, index) => (
              <TableRow key={index}>
                {row.map((value, column) => (
                  <TableCell key={columns[column]} style={{ width: widths[column] }}>
                    <CellValue value={value} />
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </Box>
  );
}
