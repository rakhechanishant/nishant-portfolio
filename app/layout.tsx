import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nishant Rakhecha | ML Engineer & Data Scientist",
  description: "Machine learning engineer building production-ready AI and data systems. Experienced in NLP, AML risk analytics, and end-to-end ML pipelines. 9.5 CGPA, Poornima University.",
  keywords: ["Nishant Rakhecha", "Machine Learning Engineer", "Data Scientist", "AI Engineer", "NLP", "Python", "FastAPI", "Jaipur India"],
  authors: [{ name: "Nishant Rakhecha" }],
  openGraph: {
    type: "website",
    url: "https://rakhechanishant.in",
    title: "Nishant Rakhecha | ML Engineer & Data Scientist",
    description: "Machine learning engineer building production-ready AI and data systems.",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
