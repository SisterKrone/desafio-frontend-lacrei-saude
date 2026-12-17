import type { ReactNode } from "react";
import { Header } from "../components/header";
import { Footer } from "../components/footer";
import localFont from "next/font/local";
import { StyledComponentsRegistry } from "../styles/registry";

const nunito = localFont({
  src: "../../node_modules/@fontsource-variable/nunito/files/nunito-latin-wght-normal.woff2",
  weight: "400 700",
  variable: "--font-nunito",
  display: "swap",
});

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-BR" className={nunito.variable}>
      <body>
        <StyledComponentsRegistry>
          <Header />
          <main id="conteudo" tabIndex={-1}>
            {children}
          </main>
          <Footer />
        </StyledComponentsRegistry>
      </body>
    </html>
  );
}
