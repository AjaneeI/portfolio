import { Cormorant_Garamond, Inter } from "next/font/google";

const editorial = Cormorant_Garamond({ subsets: ["latin"], weight: ["400", "500", "600"], display: "swap", preload: false, variable: "--font-series-serif" });
const readable = Inter({ subsets: ["latin"], display: "swap", preload: false, variable: "--font-series-sans" });

export default function EventsLayout({ children }: { children: React.ReactNode }) {
  return <div className={editorial.variable + " " + readable.variable + " events-scope"}>{children}</div>;
}
