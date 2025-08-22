"use client";

import { commonImages } from '@/type/type'
import { Button } from '@heroui/button'
import Image from 'next/image'
import React, { useRef } from 'react'

const Page3 = () => {
    const page3Ref = useRef<HTMLDivElement>(null);
    const page4Ref = useRef<HTMLDivElement>(null);

    const scrollToPage4 = () => page4Ref.current?.scrollIntoView({ behavior: "smooth" });

    return (
        <div>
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
        </div>
    )
}

export default Page3
