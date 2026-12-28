import Link from "next/link";
import Image from "next/image";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Screen({ width, height, background, children }) {
  return (
    <main className={"screen size-" + width} style={{ width, height, background }}>
      {children}
    </main>
  );
}

export function Box({ x = 0, y = 0, width, height, background, radius, border, clip, href, children }) {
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
  if (href)
    return (
      <Link className="panel" href={href} style={style}>
        {children}
      </Link>
    );
  return (
    <div className="panel" style={style}>
      {children}
    </div>
  );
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

export function Action({ x = 0, y = 0, width, height, background, color, href, children }) {
  const style = { left: x, top: y, width, height, background, color };
  if (href)
    return (
      <Link href={href} className={buttonVariants() + " action"} style={style}>
        {children}
      </Link>
    );
  return (
    <Button className="action" style={style} type="button">
      {children}
    </Button>
  );
}

export function Field({ x = 0, y = 0, width, height, label, placeholder, type = "text", color, size }) {
  const style = { left: x, top: y, width, height, color, fontSize: size };
  if (height > 80) return <textarea aria-label={label} placeholder={placeholder} style={style} className="entry" />;
  return <Input aria-label={label} type={type} placeholder={placeholder} className="entry" style={style} />;
}

export function Photo({ src, alt }) {
  return <Image src={src} alt={alt} fill unoptimized className="object-cover" />;
}
