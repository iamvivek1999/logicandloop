import { Closing } from "@/components/home/sections";
import { IndustryTable } from "@/components/v2/parts";
import HomeHero from "@/components/v2/HomeHero";
import {
  AgentsV2,
  GlobalV2,
  OffersV2,
  PracticesV2,
  ProcessV2,
  ProductsV2,
  WhoV2,
  WhyV2,
} from "@/components/v2/pages/HomeV2";
import "./home.css";

/**
 * The new home page, except the closing "Get started" block: that stays the old
 * one (dot field and converging letters), set in the new type (see `.closing--v2`
 * in app/v2-home.css). The hero is the "Night photo" one (components/v2/HomeHero.tsx).
 */
export default function Home() {
  return (
    <>
      <HomeHero />
      <WhoV2 />
      <OffersV2 />
      <PracticesV2 />
      <IndustryTable />
      <AgentsV2 />
      <ProductsV2 />
      <ProcessV2 />
      <GlobalV2 />
      <WhyV2 />
      <div className="closing--v2">
        <Closing />
      </div>
    </>
  );
}
