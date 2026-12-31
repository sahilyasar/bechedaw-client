"use client";
import { DashboardScreen } from "./dashboard-layout";
import { Heading } from "./headings";
import { Box } from "./market";
import { Card } from "./ui/card";
import { Save } from "./controls";
import { useAction, api } from "@/lib/api";

export function Workspace({ role, active, title = active, description = "", height = 1100, children }) {
  return (
    <DashboardScreen role={role} active={active} height={height}>
      <Heading variant="dashboard" title={title} description={description} />
      {children}
    </DashboardScreen>
  );
}
export function Panel({ children }) {
  return (
    <Box y={86} width={1120}>
      <Card className="p-7 gap-5 rounded-xl shadow-none max-h-[875px] overflow-auto break-words">{children}</Card>
    </Box>
  );
}
export function Submit({ children, label, save, confirmText }) {
  const action = useAction();
  function submit(event) {
    event.preventDefault();
    if (confirmText && !window.confirm(confirmText)) return;
    const form = new FormData(event.currentTarget);
    action.run(() => save(Object.fromEntries(form), form));
  }
  return (
    <form onSubmit={submit} className="grid gap-4">
      {children}
      <div className="flex items-center gap-4">
        <Save disabled={action.busy}>{label}</Save>
        <span role="status">{action.message}</span>
      </div>
    </form>
  );
}
export function Change({ path, body, label, after, method = "PATCH", confirmText }) {
  return (
    <Submit
      label={label}
      confirmText={confirmText}
      save={async () => {
        await api(path, method, body);
        after();
      }}
    />
  );
}
export function Facts({ values }) {
  return (
    <dl className="grid gap-3">
      {Object.entries(values).map(
        ([key, value]) =>
          value != null &&
          value !== "" && (
            <div key={key} className="grid grid-cols-[200px_1fr] gap-4">
              <dt className="text-[#66786d]">{key}</dt>
              <dd className="whitespace-pre-wrap">{String(value)}</dd>
            </div>
          ),
      )}
    </dl>
  );
}
export const date = (value) => (value ? new Date(value).toLocaleDateString("en-GB") : "—");
