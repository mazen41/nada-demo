import "./globals.css";
export const metadata = {
  title: "Nada Hassan Couture | ندى حسن — فساتين زفاف وسهرة | Bridal & Occasion Couture",
  description: "Nada Hassan Couture — bridal, modest occasion and red-carpet couture in Sheikh Zayed and Zahraa El Maadi. Book a fitting appointment or reserve your look online.",
};
export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
