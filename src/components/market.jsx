import { Field as FormField, FieldLabel } from "@/components/ui/field";
import { InputGroup } from "@/components/ui/input-group";
import { Textarea } from "@/components/ui/textarea";
import Link from "next/link";
import Image from "next/image";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

// Keep each page's responsive layouts together when Next.js retains previous pages.
export function ScreenGroup({ children }) {
  return <div className="screen-group">{children}</div>;
}

export function Screen({ width, height, background, children }) {
  return (
    <main className={"screen size-" + width} style={{ width, height, background }}>
      {children}
    </main>
  );
}

export function Box({
  as: Component = "div",
  x = 0,
  y = 0,
  width,
  height,
  background,
  radius,
  border,
  clip,
  href,
  children,
}) {
  const style = {
    left: x,
    top: y,
    width,
    height,
    background,
    borderRadius: radius,
    overflow: clip ? "hidden" : undefined,
    boxShadow: border && "inset 0 0 0 1px " + border,
  };
  const panel = (
    <Component className="panel" style={style}>
      {children}
    </Component>
  );
  if (href) return <Link href={href}>{panel}</Link>;
  return panel;
}

export function Text({ x = 0, y = 0, size, weight, color, heading, line, href, children }) {
  const style = {
    left: x,
    top: y,
    fontSize: size,
    fontWeight: weight,
    color,
    lineHeight: line + "px",
    fontFamily: heading ? "Manrope Variable" : undefined,
  };
  if (href)
    return (
      <Link className="copy" href={href} style={style}>
        {children}
      </Link>
    );
  if (heading && size >= 32)
    return (
      <h2 className="copy" style={style}>
        {children}
      </h2>
    );
  return (
    <span className="copy" style={style}>
      {children}
    </span>
  );
}

export function Action({ x = 0, y = 0, width, height, background, color, href, children, submit, google, disabled }) {
  const style = { left: x, top: y, width, height, background, color };
  if (href)
    return (
      <Link href={href} className={buttonVariants() + " action"} style={style}>
        {children}
      </Link>
    );
  return (
    <Button
      disabled={disabled}
      className="action"
      style={style}
      type={submit || google ? "submit" : "button"}
      value={google ? "google" : undefined}
      formNoValidate={google}
    >
      {children}
    </Button>
  );
}

export function Field({
  id,
  name,
  autoComplete,
  x = 0,
  y = 0,
  width,
  height,
  label,
  placeholder,
  type = "text",
  color,
  size,
}) {
  const style = { left: x, top: y, width, height, color, fontSize: size };

  return (
    <Input
      id={id}
      name={name}
      autoComplete={autoComplete}
      required={Boolean(name) && type !== "file"}
      accept={type === "file" ? "image/png,image/jpeg,image/webp" : undefined}
      aria-label={label}
      type={type}
      placeholder={placeholder}
      className="entry"
      style={style}
    />
  );
}

export function Photo({ src, alt }) {
  return <Image src={src} alt={alt} fill unoptimized className="object-cover" />;
}

export function LabeledField({
  id,
  name,
  autoComplete,
  x,
  y,
  width,
  label,
  placeholder,
  type,
  dark,
  invalid,
  multilineHeight,
}) {
  const height = multilineHeight || 46;
  return (
    <Box as={FormField} x={x} y={y} width={width} height={height + 26}>
      <FieldLabel htmlFor={id} className="field-label">
        {label}
      </FieldLabel>
      <Box
        as={InputGroup}
        y={26}
        width={width}
        height={height}
        background="#ffffff"
        radius={8}
        border={invalid ? "#b73839" : "#dfe7de"}
      >
        {multilineHeight ? (
          <Textarea id={id} className="message-input" placeholder={placeholder} />
        ) : (
          <Field
            name={name}
            autoComplete={autoComplete}
            id={id}
            x={13}
            y={1}
            width={width - 24}
            height={44}
            label={label}
            placeholder={placeholder}
            type={type}
            size={14}
            color={dark ? "#182923" : "#66786d"}
          />
        )}
      </Box>
    </Box>
  );
}
