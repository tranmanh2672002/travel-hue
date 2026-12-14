import "./globals.css";
export const metadata = {
  title: "Nét đẹp Cố đô Huế | 3 ngày 2 đêm",
  description: "Tour Hà Nội – Huế từ 16 đến 18 tháng 3 năm 2027.",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
