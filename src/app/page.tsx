"use client";
import { useRef } from "react";
import { Button } from "@heroui/button";
import Image from "next/image";
import { cardImages, commonImages } from "@/type/type";
import { CardSwipe } from "@/components/ui/card-swipe";
import HoverExpand from "@/components/ui/hover-expand";

export default function Home() {
  const page2Ref = useRef<HTMLDivElement>(null);
  const page3Ref = useRef<HTMLDivElement>(null);
  const page4Ref = useRef<HTMLDivElement>(null);

  const scrollToPage2 = () => page2Ref.current?.scrollIntoView({ behavior: "smooth" });
  const scrollToPage3 = () => page3Ref.current?.scrollIntoView({ behavior: "smooth" });
  const scrollToPage4 = () => page4Ref.current?.scrollIntoView({ behavior: "smooth" });

  return (
    <div className="flex flex-col w-screen max-[767px]:w-full scroll-smooth">
      {/* Page 1 - Top Section */}
      <div className="w-full max-w-2xl mx-auto px-4 py-8 flex flex-col gap-y-4 items-center justify-center text-center">
        <h1 className="w-[300px] h-[70px] font-bold text-3xl">
          Discover the beauty around the world
        </h1>

        <p className="md:w-[607px] lg:w-[607px]">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Faucibus in
          libero risus semper habitant arcu eget. Et integer facilisi eget diam.
        </p>

        {/* Explore Button */}
        <Button
          onPress={scrollToPage2}
          className="bg-[#252525] w-[158px] h-[50px] rounded-[16px] text-white"
        >
          Explore
        </Button>
      </div>

      {/* Page 1 - Image Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 px-8 py-8">
        {commonImages.map((img, i) => (
          <div key={i} className="relative w-full h-[200px]">
            <Image
              src={img}
              alt={`Photo ${i + 1}`}
              fill
              className="rounded-xl shadow-md object-cover"
            />
          </div>
        ))}
      </div>

      {/* Page 2 */}
      <div ref={page2Ref} className="w-full px-8 py-8">
        <h2 className="text-2xl w-[250px] h-[200px] font-semibold text-3xl">
          Discover the beauty around the world
        </h2>

        <p className="text-gray-700 md:w-[607px] lg:w-[607px]" >
          Lorem, ipsum dolor sit amet consectetur adipisicing elit.
          Mollitia inventore veritatis, deserunt a perferendis voluptatum eum asperiores
          aliquid debitis similique tenetur voluptate non, dolor rem! Quas ullam commodi quasi corporis.
        </p>

        <Button
          onPress={scrollToPage3}
          className="bg-[#252525] w-[158px] h-[50px] rounded-[16px] text-white mt-4"
        >
          Get Started
        </Button>

        {/* First 3 images in one row */}
        <div className="grid grid-cols-3 max-[767px]:grid-cols-1 gap-4 mt-8">
          {commonImages.slice(0, 3).map((img, i) => (
            <div key={i} className="relative w-full h-[200px]">
              <Image
                src={img}
                alt={`Photo ${i + 1}`}
                fill
                className="rounded-xl object-cover shadow-md"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Page 3 */}
      <div ref={page3Ref} className="relative w-full flex flex-col px-8 py-8">
        <section className="relative w-full flex flex-col gap-4 mb-8">
          <h3 className="text-4xl font-semibold">
            Just That Simple
          </h3>
          <p className="text-gray-700">
            Lorem, ipsum dolor sit amet consectetur adipisicing elit.
            Mollitia inventore veritatis, deserunt a perferendis voluptatum eum asperiores
            aliquid debitis similique tenetur voluptate non, dolor rem! Quas ullam commodi quasi corporis.
          </p>
        </section>

        {/* Page 3 Image */}
        <div className="relative w-full h-[400px] rounded-xl shadow-md mb-8">
          <Image
            src={commonImages[3]}
            alt="Large image"
            fill
            className="object-cover rounded-xl"
          />
        </div>

        <Button
          onPress={scrollToPage4}
          className="bg-[#252525] w-[158px] h-[50px] rounded-[16px] text-white"
        >
          Next Page
        </Button>
      </div>

      {/* Page 4 */}
      <div ref={page4Ref} className="px-8 py-8 bg-gray-200 flex flex-row max-[767px]:flex-col gap-8">
        {/* Left Column - Text */}
        <div className="order-2 md:w-2/3 max-[767px]:w-full flex flex-col">
          <h2 className="text-2xl px-2 py 8 font-bold mb-2 text-left">
            Explanation and Inspiration
          </h2>
          <p className="text-gray-700 md:w-2/3  text-left">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi optio dolores magni quam eveniet
            nostrum unde neque, veritatis libero rem earum atque hic? Magni, sunt nesciunt minima alias commodi aut.
          </p>
          {/* Get Started Button */}
          <Button
          onPress={scrollToPage4}
          className="bg-[#252525] w-[158px] h-[50px] rounded-[16px] text-white mt-4"
        >
          Explore
        </Button>
        </div>

        {/* Right Column - Image */}
        <div className="order-1 md:w-4/4 max-[767px]:w-full relative h-[400px]">
          <Image
            src={commonImages[6]}  // pick your image
            alt="Page 4 image"
            fill
            className="object-cover rounded-xl shadow-md"
          />
        </div>
      </div>

      {/* Page 5 */}
      <div ref={page2Ref} className="w-full px-8 py-8">
        <h2 className="text-2xl w-[250px] h-[200px] font-semibold text-3xl">
          Discover the beauty around the world
        </h2>

        <p className="text-gray-700 md:w-[607px] lg:w-[607px]" >
          Lorem, ipsum dolor sit amet consectetur adipisicing elit.
          Mollitia inventore veritatis, deserunt a perferendis voluptatum eum asperiores
          aliquid debitis similique tenetur voluptate non, dolor rem! Quas ullam commodi quasi corporis.
        </p>

        <Button
          onPress={scrollToPage3}
          className="bg-[#252525] w-[158px] h-[50px] rounded-[16px] text-white mt-4"
        >
          Get Started
        </Button>

        {/* First 3 images in one row */}
        <div className="w-full gap-4 mt-8">
          <CardSwipe images={cardImages} slideShadows></CardSwipe>
        </div>
      </div>

      <HoverExpand images={commonImages}></HoverExpand>
      
    </div>
  );
}
