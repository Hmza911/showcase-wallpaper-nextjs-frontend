"use client";

import { Button } from "@heroui/button";
import Image from "next/image";

export default function Home() {
  // Image grid of page 1 )
  const images = [
    "/images/photo1.jpg",
    "/images/photo2.jpg",
    "/images/photo3.jpg",
    "/images/photo4.jpg",
    "/images/photo5.jpg",
    "/images/photo6.jpg",
    "/images/photo7.jpg",
    "/images/photo8.jpg",
  ];

  return (
    <div className="flex flex-col w-screen">
      {/*  Top Section */}
      <div className="max-w-2xl mx-auto px-4 py-8 flex flex-col gap-y-4 items-center justify-center text-center">
        {/* Heading */}
        <h1 className="w-[300px] h-[70px] font-bold text-3xl">
          Discover the beauty around the world
        </h1>

        {/* Paragraph */}
        <p className="w-[607px] h-[90px]">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Faucibus in
          libero risus semper habitant arcu eget. Et integer facilisi eget diam.
        </p>

        {/* Button */}
        <Button
          onPress={() => {}}
          className="bg-[#252525] w-[158px] cursor-pointer h-[50px] rounded-[16px] text-white"
        >
          Explore
        </Button>
      </div>

      {/* Image Grid of page 2  */}
      <div className="max-w-3xl mx-auto px-2 py-6">

        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols3 lg-grid-cols-4 gap-4">
          {images.map((src, index) => (
            <div key={index} className="relative w-full h-32">
              <Image
                src={src}
                alt={`Image ${index + 1}`}
                fill
                className="object-cover rounded-lg shadow-md"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
