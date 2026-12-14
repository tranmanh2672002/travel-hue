const origin =
  process.env.SITE_URL ||
  (process.env.VERCEL_ENV === "production" &&
  process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
    : undefined);
export const site = origin ? new URL("/", origin) : undefined;
export const title = "Tour Hà Nội – Huế 3 ngày 2 đêm | Nét đẹp Cố đô Huế";
export const description =
  "Khám phá Đại Nội, làng hương Thủy Xuân và nghe Ca Huế trên sông Hương. Xem lịch trình 16–18/03/2027, giá tour theo người và chính sách đặt tour.";
