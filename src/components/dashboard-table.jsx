import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";

import Link from "next/link";
import { Badge } from "@/components/ui/badge";

function CellValue({ value }) {
  if (typeof value === "string") return value;
  if (value.href) return <Link href={value.href}>{value.action}</Link>;
  if (value.action) return <strong>{value.action}</strong>;
  return (
    <Badge className={"status " + value.tone} style={{ width: value.width }}>
      {value.status}
    </Badge>
  );
}

export function DashboardTable({ title, columns, widths, rows, top = 64 }) {
  return (
    <div className="records" style={{ top }}>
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
  );
}
