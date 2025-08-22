"use client";

import { commonImages } from '@/type/type';
import { Button } from '@heroui/button';
import Image from 'next/image';
import React, { useRef } from 'react'

const Page2 = () => {
    const page2Ref = useRef<HTMLDivElement>(null);
    const page3Ref = useRef<HTMLDivElement>(null);

    const scrollToPage3 = () => page3Ref.current?.scrollIntoView({ behavior: "smooth" });
    return (
        <>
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
        </>
    )
}

export default Page2
