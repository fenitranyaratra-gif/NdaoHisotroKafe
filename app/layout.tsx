import type { Metadata } from "next";
import Preloader from "./Preloader";
import Navbar from "./Navbar";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ndao Hisotro Kafé | Lieu de discussion des créatifs de Madagascar",
  description: "Sessions d’échange où les créatifs de Madagascar se rassemblent, partagent des idées et collaborent.",
  icons: { icon: "/Fichier 1.png" },
  verification: { google: "sEPlB6RCb-CTCb00AxkTcJNzoF7AxDcoyj1ZFczMjNs" },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <Preloader />
        <Navbar />
        {children}
      </body>
    </html>
  );
}
