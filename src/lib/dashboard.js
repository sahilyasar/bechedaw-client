export function dashboardFor(user) {
  if (user.isBanned) return "/unauthorized";
  if (user.role === "admin") return "/dashboard/admin";
  if (user.role === "seller" && user.sellerStatus === "approved") return "/dashboard/seller";
  if (user.sellerStatus === "rejected") return "/dashboard/user/rejected";
  // Older registrations already have the seller role before approval.
  if (user.role === "seller" || user.sellerStatus === "not_submitted" || user.sellerStatus === "pending") {
    return "/dashboard/seller/application";
  }
  return "/dashboard/user";
}
