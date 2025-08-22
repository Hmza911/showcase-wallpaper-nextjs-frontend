"use client";

import { commonImages } from "@/type/type";
import HoverExpand from "@/components/ui/hover-expand";
import HeroSection from "@/components/page1";
import Page2 from "@/components/page2";
import Page3 from "@/components/page3";
import Page4 from "@/components/page4";
import Page5 from "@/components/page5";

export default function Home() {
  return (
    <div className="flex flex-col w-screen max-[767px]:w-full scroll-smooth">
      
      {/* Page 1 - Top Section */}
      <HeroSection />

      {/* Page 2 */}
      <Page2 />

      {/* Page 3 */}
      <Page3 />

      {/* Page 4 */}
      <Page4 />

      {/* Page 5 */}
      <Page5 />
      

      <HoverExpand images={commonImages}></HoverExpand>
      
    </div>
  );
}
