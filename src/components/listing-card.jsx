"use client";
import Image from "next/image";
import { imageUrl, useApi, money } from "@/lib/api";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Box, Text, Action } from "@/components/market";
import { Skeleton } from "@/components/ui/skeleton";

const badgeWidths = { "Like new": 70, Used: 50, Refurbished: 91, New: 48 };
function ProductPhoto({ product, layout, inset }) {
  const [width, height] = { desktop: [310, 216], tablet: [336, 118], mobile: [157, 118] }[layout];
  return (
    <Box x={inset} y={inset} width={width} height={height} radius={layout === "desktop" ? 0 : 8} clip>
      {product.image && <Image unoptimized fill className="object-cover" src={product.image} alt={product.title} />}
    </Box>
  );
}
function preview(value, length) {
  const label = value?.replace(/\s+/g, " ") || "";
  return label.length > length ? label.slice(0, length) + "…" : label;
}
function card(item, layout) {
  return {
    ...item,
    title: preview(item.title, layout === "mobile" ? 16 : 28),
    description: preview(item.description, 38),
    category: preview(item.category?.name, 22),
    city: preview(item.location, 18),
    price: money(item.price),
    condition: { "like-new": "Like new", new: "New", refurbished: "Refurbished", used: "Used" }[item.condition],
    image: item.images?.[0] && imageUrl(item.images[0]),
    href: "/listings/details?id=" + item._id,
  };
}
export function CategoryRow({ y, mobile = false, all = false }) {
  const { data, error } = useApi("/categories", false);
  return (
    <Box y={y} width={mobile ? 358 : 1312} height={205}>
      <div className={mobile ? "grid grid-cols-2 gap-3" : "flex gap-4 overflow-x-auto"}>
        {!data?.length && (error || (data ? "No categories yet." : "Loading…"))}
        {data?.slice(0, all ? data.length : 6).map((item) => (
          <a className="shrink-0" key={item._id} href={"/listings?category=" + item._id}>
            <Card
              className={
                mobile
                  ? "h-[60px] p-3 flex-row items-center"
                  : "w-[205px] h-[205px] p-[15px] gap-[7px] rounded-xl shadow-none"
              }
            >
              {item.image && (
                <Image
                  unoptimized
                  width={175}
                  height={86}
                  className={mobile ? "size-9 rounded-lg object-cover" : "h-[86px] rounded-lg object-cover"}
                  src={item.image}
                  alt=""
                />
              )}
              <strong className="truncate text-[#14533f]">{item.name}</strong>
              {!mobile && (
                <>
                  <span className="text-[13px] truncate text-[#66786d]">{item.description}</span>
                  <b className="text-[13px] text-[#14533f]">Explore →</b>
                </>
              )}
            </Card>
          </a>
        ))}
      </div>
    </Box>
  );
}
export function Feed({ y, mobile = false, path }) {
  const { data, error } = useApi(path || "/listings/featured?limit=4", false);
  const items = data?.items || [];
  const needsMore = !path && data && items.length < 4;
  const popular = useApi(needsMore ? "/listings?sort=popular&limit=4" : null, false);
  const extras = (popular.data?.items || []).filter((item) => !items.some((pick) => pick._id === item._id));
  const listings = [...items, ...extras].slice(0, 4);
  const loading = !data || (needsMore && !popular.data);

  if (!listings.length)
    return (
      <Box y={y} width={mobile ? 358 : 1312} height={100}>
        {error || popular.error || (loading ? "Loading…" : "No listings yet.")}
      </Box>
    );
  if (!mobile) return <ListingRow y={y} layout="desktop" spacing={334} items={listings} />;
  return (
    <>
      <ListingRow y={y} layout="mobile" spacing={185} items={listings.slice(0, 2)} />
      <ListingRow y={y + 322} layout="mobile" spacing={185} items={listings.slice(2)} />
    </>
  );
}
function ConditionBadge({ condition, x, y }) {
  return (
    <Badge
      className="status absolute"
      style={{ left: x, top: y, width: badgeWidths[condition], background: "#e8f1e8", color: "#14533f" }}
    >
      {condition}
    </Badge>
  );
}
function DetailsAction({ x, y, width, linked, children }) {
  if (linked)
    return (
      <Box x={x} y={y} width={width} height={44} background="#dfe7de" radius={8}>
        <span className="flex h-full items-center justify-center text-sm font-semibold text-[#14533f]">{children}</span>
      </Box>
    );
  return (
    <Action x={x} y={y} width={width} height={44} background="#dfe7de" color="#14533f">
      {children}
    </Action>
  );
}
function ListingCard({ x, product }) {
  return (
    <Box as={Card} href={product.href} x={x} width={310} height={443} background="#ffffff" radius={12} border="#dfe7de" clip>
      <ProductPhoto product={product} layout="desktop" inset={1} />
      <Box x={1} y={217} width={310} height={225}>
        <ConditionBadge condition={product.condition} x={14} y={10.5} />
        <Text x={22 + badgeWidths[product.condition]} y={16.5} size={12} line={17} color="#66786d">
          {product.category}
        </Text>
        <Text x={14} y={43} size={17} line={25} weight={700} color="#182923">
          {product.title}
        </Text>
        <Text x={14} y={75} size={13} line={19} color="#66786d">
          {product.description}
        </Text>
        <Text x={14} y={101} size={24} line={35} weight={700} color="#14533f">
          {product.price}
        </Text>
        <Text x={14} y={143} size={12} line={17} color="#66786d">
          {product.city} • Verified seller
        </Text>
        <DetailsAction x={14} y={167} width={282} linked={product.href}>
          View Details
        </DetailsAction>
      </Box>
    </Box>
  );
}
function CompactListingCard({ x, product, layout }) {
  const mobile = layout === "mobile";
  const extra = mobile && product.shortTitle ? 20 : 0;
  return (
    <Box
      as={Card}
      href={product.href}
      x={x}
      width={mobile ? 173 : 352}
      height={304 + extra}
      background="#ffffff"
      radius={12}
      border="#dfe7de"
    >
      <ProductPhoto product={product} layout={layout} inset={9} />
      <ConditionBadge condition={product.condition} x={9} y={133} />
      <Text x={9} y={168} size={14} line={20} weight={700} color="#182923">
        {extra ? product.shortTitle : product.title}
      </Text>
      <Text x={9} y={194 + extra} size={19} line={28} weight={700} color="#14533f">
        {product.price}
      </Text>
      <Text x={9} y={228 + extra} size={12} line={17} color="#66786d">
        {product.city}
      </Text>
      <DetailsAction x={9} y={251 + extra} width={mobile ? 157 : 336} linked={product.href}>
        Details
      </DetailsAction>
    </Box>
  );
}
export function ListingRow({ items, y, spacing, layout = "desktop" }) {
  return (
    <Box y={y} width={spacing * items.length} height={layout === "desktop" ? 443 : 304}>
      {items.map((item, index) =>
        layout === "desktop" ? (
          <ListingCard key={item._id} x={index * spacing} product={card(item, layout)} />
        ) : (
          <CompactListingCard key={item._id} x={index * spacing} product={card(item, layout)} layout={layout} />
        ),
      )}
    </Box>
  );
}
export function ListingSkeleton({ x }) {
  return (
    <Box x={x} as={Card} y={8} width={310} height={414} background="#ffffff" radius={12} border="#dfe7de">
      <Box as={Skeleton} x={13} y={13} width={284} height={196} background="#dfe7de" radius={10}></Box>
      <Box as={Skeleton} x={13} y={221} width={230} height={18} background="#dfe7de" radius={5}></Box>
      <Box as={Skeleton} x={13} y={251} width={270} height={13} background="#eef3ec" radius={5}></Box>
      <Box as={Skeleton} x={13} y={276} width={122} height={25} background="#dfe7de" radius={5}></Box>
      <Box as={Skeleton} x={13} y={313} width={170} height={13} background="#eef3ec" radius={5}></Box>
      <Box as={Skeleton} x={13} y={338} width={284} height={44} background="#dfe7de" radius={8}></Box>
    </Box>
  );
}

export function Latest({ path }) {
  const { data, error } = useApi(path, false);
  return (
    <>
      <h2 className="font-bold text-2xl mb-4">Latest listings</h2>
      <div className="flex gap-6">
        {!data?.items.length && (error || (data ? "No new listings yet." : "Loading…"))}
        {data?.items.map((item) => (
          <a key={item._id} className="w-[310px]" href={"/listings/details?id=" + item._id}>
            <Card className="p-4 rounded-xl shadow-none gap-2">
              <Image
                width={278}
                height={82}
                className="h-[82px] rounded-lg object-cover"
                src={imageUrl(item.images[0])}
                alt={item.title}
                unoptimized
              />
              <strong className="truncate">{item.title}</strong>
              <span>{money(item.price)}</span>
            </Card>
          </a>
        ))}
      </div>
    </>
  );
}
