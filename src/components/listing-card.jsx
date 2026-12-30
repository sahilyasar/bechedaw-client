import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Box, Text, Action, Photo } from "@/components/market";
import { Skeleton } from "@/components/ui/skeleton";

const products = {
  phone: {
    title: "iPhone 13 · 128GB",
    condition: "Like new",
    category: "Electronics",
    description: "Excellent battery, original box.",
    price: "৳ 38,500",
    city: "Dhaka",
    image: "/products.png",
    column: 0,
    bottom: false,
    href: "/listings/iphone-13",
  },
  laptop: {
    title: "MacBook Air M1",
    condition: "Used",
    category: "Electronics",
    description: "8GB RAM, 256GB SSD.",
    price: "৳ 56,000",
    city: "Dhanmondi",
    image: "/products.png",
    column: 1,
    bottom: false,
  },
  chair: {
    title: "Accent lounge chair",
    condition: "Like new",
    category: "Furniture",
    description: "Comfortable and barely used.",
    price: "৳ 7,500",
    city: "Rajshahi",
    image: "/products.png",
    column: 2,
    bottom: false,
  },
  camera: {
    title: "Mirrorless camera",
    condition: "Used",
    category: "Electronics",
    description: "Includes lens and strap.",
    price: "৳ 29,000",
    city: "Chattogram",
    image: "/products.png",
    column: 0,
    bottom: true,
  },
  bicycle: {
    title: "City commuter bicycle",
    condition: "Used",
    category: "Vehicles",
    description: "Smooth gears, recently serviced.",
    price: "৳ 12,500",
    city: "Dhaka",
    image: "/products.png",
    column: 1,
    bottom: true,
    shortTitle: "City commuter\nbicycle",
  },
  headphones: {
    title: "Wireless headphones",
    condition: "Refurbished",
    category: "Electronics",
    description: "Clear audio, tested battery.",
    price: "৳ 4,200",
    city: "Sylhet",
    image: "/products.png",
    column: 2,
    bottom: true,
  },
  books: {
    title: "Book bundle · 4 titles",
    condition: "Used",
    category: "Books",
    description: "Well cared for, light wear.",
    price: "৳ 1,100",
    city: "Dhaka",
    image: "/more-products.png",
    column: 0,
    bottom: false,
  },
  bag: {
    title: "Canvas backpack",
    condition: "Like new",
    category: "Fashion",
    description: "Roomy and lightly used.",
    price: "৳ 2,400",
    city: "Rajshahi",
    image: "/more-products.png",
    column: 1,
    bottom: false,
  },
  blender: {
    title: "Countertop blender",
    condition: "Used",
    category: "Home Appliances",
    description: "Fully working, cleaned.",
    price: "৳ 3,200",
    city: "Dhaka",
    image: "/more-products.png",
    column: 2,
    bottom: false,
  },
  desk: {
    title: "Compact study desk",
    condition: "Used",
    category: "Furniture",
    description: "Solid top, sturdy legs.",
    price: "৳ 5,900",
    city: "Chattogram",
    image: "/more-products.png",
    column: 0,
    bottom: true,
  },
  cityBike: {
    title: "Classic city bicycle",
    condition: "Used",
    category: "Vehicles",
    description: "Basket and smooth gears.",
    price: "৳ 10,500",
    city: "Sylhet",
    image: "/more-products.png",
    column: 1,
    bottom: true,
  },
  watch: {
    title: "Fitness smartwatch",
    condition: "Like new",
    category: "Electronics",
    description: "Includes charging cable.",
    price: "৳ 2,950",
    city: "Khulna",
    image: "/more-products.png",
    column: 2,
    bottom: true,
  },
};
const categories = [
  { title: "Electronics", description: "Phones & gadgets", product: "phone" },
  { title: "Furniture", description: "Home & living", product: "chair" },
  { title: "Vehicles", description: "Bikes & more", product: "bicycle" },
  { title: "Books", description: "Read & learn", product: "books" },
  { title: "Fashion", description: "Clothing & bags", product: "bag" },
  { title: "Appliances", description: "For your home", product: "blender" },
];
const badgeWidths = { "Like new": 70, Used: 50, Refurbished: 91 };

// Each exported product sheet has three columns and two rows.
const crops = {
  desktop: { width: 310, height: 216, sheetHeight: 623.92, top: -47.98, bottom: -359.94 },
  mobile: { width: 157, height: 118, sheetHeight: 315.99, top: -20, bottom: -177.99 },
  tablet: { width: 336, height: 118, sheetHeight: 676.25, top: -110.06, bottom: -448.19 },
  category: { width: 175, height: 86, sheetHeight: 352.22, top: -45.05, bottom: -221.16 },
};
function ProductPhoto({ product, layout, inset }) {
  const crop = crops[layout];
  return (
    <Box x={inset} y={inset} width={crop.width} height={crop.height} radius={layout === "desktop" ? 0 : 8} clip>
      <Box
        x={-product.column * crop.width}
        y={product.bottom ? crop.bottom : crop.top}
        width={crop.width * 3}
        height={crop.sheetHeight}
        clip
      >
        <Photo src={product.image} alt={product.title} />
      </Box>
    </Box>
  );
}
export function CategoryRow({ y }) {
  return (
    <Box y={y} width={1312} height={205}>
      {categories.map((category, index) => (
        <Box
          key={category.title}
          as={Card}
          x={index * 221}
          width={205}
          height={205}
          background="#ffffff"
          radius={12}
          border="#dfe7de"
        >
          <ProductPhoto product={products[category.product]} layout="category" inset={15} />
          <Text x={15} y={109} size={17} line={25} weight={700} color="#14533f">
            {category.title}
          </Text>
          <Text x={15} y={142} size={13} line={19} color="#66786d">
            {category.description}
          </Text>
          <Text x={15} y={169} size={13} line={19} weight={600} color="#14533f">
            Explore →
          </Text>
        </Box>
      ))}
    </Box>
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
      <DetailsAction x={9} y={251 + extra} width={crops[layout].width} linked={product.href}>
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
          <ListingCard key={item} x={index * spacing} product={products[item]} />
        ) : (
          <CompactListingCard key={item} x={index * spacing} product={products[item]} layout={layout} />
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
