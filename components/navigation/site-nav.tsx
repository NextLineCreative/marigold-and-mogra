"use client";

import { usePathname } from "next/navigation";
import { BrandMark } from "./brand-mark";
import { SatelliteMenu } from "./satellite-menu";
import { VineNav } from "./vine-nav";
import { MobileStem } from "./mobile-stem";

/**
 * Chooses the navigation for the current route. The growing vine and its mobile
 * stem only exist on the home journey (they need the chapter sections); the
 * brand mark and satellite menu persist everywhere.
 */
export function SiteNav() {
  const pathname = usePathname();
  const isJourney = pathname === "/";

  return (
    <>
      <BrandMark />
      <SatelliteMenu />
      {isJourney && (
        <>
          <VineNav />
          <MobileStem />
        </>
      )}
    </>
  );
}
