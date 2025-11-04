import type { Metadata } from "next";
import { Press_Start_2P } from "next/font/google";
import "./globals.css";
import {Providers} from "./providers";
import {ReactNode} from "react";
import Header from "../components/Header";
import Footer from "@/components/Footer";

const pressStart2P = Press_Start_2P({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-press-start',
  display: 'swap',
});

export const metadata: Metadata = {
  title: "Rann",
  description: "The ultimate Rannbhoomi"
};

export default function RootLayout(props: {children: ReactNode}) {
  return (
    <html lang="en" className={pressStart2P.variable}>
      <head>
        <link rel="icon" href="/Rann1.png" type="image/png" />
      </head>
      <body>
        <Providers>
          <Header />
          {props.children}
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
