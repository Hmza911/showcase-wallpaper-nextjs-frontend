"use client";

import { commonImages } from '@/type/type'
import { Button } from '@heroui/button'
import Image from 'next/image'
import React, { useRef } from 'react'

const HeroSection = () => {
    const page2Ref = useRef<HTMLDivElement>(null);
    const scrollToPage2 = () => page2Ref.current?.scrollIntoView({ behavior: "smooth" });

    return (
        <>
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
        </>
    )
}

export default HeroSection
