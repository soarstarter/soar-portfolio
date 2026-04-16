"use client";

import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { testimonials } from "@/data/home";
import { isRemoteImage } from "@/lib/images";

export function TestimonialsSection() {
  return (
    <section className="relative z-0 overflow-hidden">
      <Carousel
        opts={{ loop: true }}
        plugins={[Autoplay({ delay: 4000 })]}
        className="bg-muted/50"
      >
        <CarouselContent>
          {testimonials.map((item) => (
            <CarouselItem key={item.author.name}>
              <div className="flex flex-col items-center gap-6 px-8 sm:px-16 py-12 text-center">
                <blockquote className="relative max-w-2xl text-base text-balance text-foreground">
                  <span className="absolute -ml-6 lg:-ml-10 -mt-2 lg:-mt-4 text-5xl lg:text-7xl text-muted-foreground/40">
                    &ldquo;
                  </span>
                  {item.quote}
                  <span className="ml-1 lg:ml-2 mt-1 lg:mt-0 text-5xl lg:text-7xl text-muted-foreground/40">
                    &rdquo;
                  </span>
                </blockquote>
                <div className="flex items-center gap-3">
                  <Image
                    src={item.author.avatar}
                    alt={item.author.name}
                    width={40}
                    height={40}
                    unoptimized={isRemoteImage(item.author.avatar)}
                    className="rounded-full"
                  />
                  <div className="text-left">
                    <p className="text-sm font-medium">{item.author.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {item.author.role}
                    </p>
                  </div>
                </div>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </section>
  );
}
