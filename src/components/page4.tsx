"use client";

import { commonImages } from '@/type/type'
import { Button } from '@heroui/button'
import Image from 'next/image'
import React, { useRef } from 'react'

const Page4 = () => {
    const page4Ref = useRef<HTMLDivElement>(null);

    const scrollToPage4 = () => page4Ref.current?.scrollIntoView({ behavior: "smooth" });
    return (
        <div>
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
        </div>
    )
}

export default Page4
