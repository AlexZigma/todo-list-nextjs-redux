import "@/styles/globals.scss";

import { Metadata } from "next";
import { Roboto } from "next/font/google";

import Footer from "@/components/commons/Footer/Footer";
import Header from "@/components/commons/Header/Header";

import StoreProvider from "./StoreProvider";

const roboto = Roboto({
  subsets: ["latin"],
  weight: ["400", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Todo list",
  description: "Todo list for todo things",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={roboto.className}>
        <Header />
        <StoreProvider>{children}</StoreProvider>
        <Footer />
      </body>
    </html>
  );
}
