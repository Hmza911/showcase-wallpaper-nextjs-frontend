
"use client";

import { Button } from '@heroui/button';
import React, { useRef } from 'react'
import { CardSwipe } from './ui/card-swipe';
import { cardImages } from '@/type/type';

const Page5 = () => {
    const page2Ref = useRef<HTMLDivElement>(null);
    const page3Ref = useRef<HTMLDivElement>(null);

    const scrollToPage3 = () => page3Ref.current?.scrollIntoView({ behavior: "smooth" });

    return (
        <div>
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
        </div>
    )
}

export default Page5
