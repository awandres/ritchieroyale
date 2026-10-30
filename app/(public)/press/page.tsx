import type { Metadata } from "next";

import AboutBlock from "@/components/massively/AboutBlock";
import PressList from "@/components/massively/PressList";
import { press, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: `${siteConfig.name} - Press`,
};

export default function PressPage() {
  return (
    <article className="post featured bio">
      <AboutBlock />

      {press.length > 0 && (
        <>
          <hr className="break" />
          <h2>Press</h2>
          <PressList items={press} />
        </>
      )}
    </article>
  );
}
