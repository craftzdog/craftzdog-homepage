import "../styles.css";

import type { ReactNode } from "react";
import { Footer } from "../components/footer";
import { Header } from "../components/header";
import { DioramaStage } from "../features/diorama/diorama-stage";
import { PagePanel } from "../features/panel/page-panel";

type RootLayoutProps = { children: ReactNode };

export default async function RootLayout({ children }: RootLayoutProps) {
  const data = await getData();

  return (
    <div className="font-['Nunito'] text-stone-100">
      <link rel="icon" href="/favicon.ico" sizes="32x32" />
      <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      <link
        rel="stylesheet"
        href="https://fonts.googleapis.com/css2?family=Nunito:ital,wght@0,400;0,700;1,400;1,700&display=swap"
        precedence="font"
      />
      <DioramaStage />
      <Header />
      <main>
        <PagePanel>{children}</PagePanel>
      </main>
      <Footer copyrightYear={data.copyrightYear} />
    </div>
  );
}

const getData = async () => {
  const data = {
    copyrightYear: new Date().getFullYear(),
  };

  return data;
};

export const getConfig = async () => {
  return {
    render: "static",
  } as const;
};
