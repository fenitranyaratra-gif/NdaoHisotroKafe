import type { Metadata } from "next";
import Preloader from "@/app/preloader/Preloader";
import PreloaderUneFois from "@/app/preloader/PreloaderUneFois";
import Navbar from "@/app/layout/Navbar";
import Footer from "@/app/layout/Footer";
import "@/app/globals.css";
import Curseur from "@/app/layout/Curseur";
export const metadata: Metadata = {
  title: "Ndao Hisotro Kafé | Lieu de discussion des créatifs de Madagascar",
  description: "Sessions d’échange où les créatifs de Madagascar se rassemblent, partagent des idées et collaborent.",
  verification: { google: "sEPlB6RCb-CTCb00AxkTcJNzoF7AxDcoyj1ZFczMjNs" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
  <html lang="fr" suppressHydrationWarning>
    <body>
      <script dangerouslySetInnerHTML={{ __html: `try{if(sessionStorage.getItem("preloader"))document.documentElement.classList.add("deja-vu")}catch(e){}` }} />
      <PreloaderUneFois />
      <Navbar />
      <Curseur />
      {children}
      <Footer />
    </body>
  </html>
);
}