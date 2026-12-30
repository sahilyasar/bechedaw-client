export function dashboardFor(user) {
  if (user.isBanned) return "/unauthorized";
  if (user.role === "admin") return "/dashboard/admin";
  if (user.role === "seller") {
    if (user.sellerStatus === "approved") return "/dashboard/seller";
    if (user.sellerStatus === "rejected") return "/dashboard/user/rejected";
    return "/dashboard/seller/application";
  }
  return "/dashboard/user";
}
