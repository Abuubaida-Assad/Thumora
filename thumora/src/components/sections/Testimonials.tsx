import { useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, Navigation } from "swiper/modules";
import { ChevronLeft, ChevronRight, Star } from "lucide-react";
import type { Swiper as SwiperType } from "swiper";
import { SectionWrapper } from "../ui/SectionWrapper";
import { SectionTitle } from "../layout/SectionTitle";
import { Card } from "../ui/Card";
import { testimonials } from "../../data/testimonials";

import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";

export function Testimonials() {
  const swiperRef = useRef<SwiperType | null>(null);

  return (
    <SectionWrapper id="testimonials" className="bg-[#0B1220]/50">
      <SectionTitle
        badge="Testimonials"
        title="Loved by Creators Worldwide"
        description="Join thousands of content creators who have transformed their thumbnail workflow with Thumora."
      />
      <div className="relative">
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          spaceBetween={24}
          slidesPerView={1}
          loop={true}
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          pagination={{ clickable: true, el: ".swiper-pagination-custom" }}
          breakpoints={{
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="pb-14"
        >
          {testimonials.map((testimonial) => (
            <SwiperSlide key={testimonial.name}>
              <Card padding="lg" className="h-full flex flex-col">
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: testimonial.rating }).map((_, i) => (
                    <Star
                      key={i}
                      size={16}
                      className="text-amber-400 fill-amber-400"
                    />
                  ))}
                </div>
                <p className="flex-1 text-sm leading-relaxed text-[#94A3B8] mb-6">
                  &ldquo;{testimonial.review}&rdquo;
                </p>
                <div className="border-t border-white/[0.06] pt-4 flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#2563EB] to-[#1D4ED8] text-sm font-bold text-white">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {testimonial.name}
                    </p>
                    <p className="text-xs text-[#94A3B8]">{testimonial.role}</p>
                  </div>
                </div>
              </Card>
            </SwiperSlide>
          ))}
        </Swiper>

        <button
          onClick={() => swiperRef.current?.slidePrev()}
          className="absolute -left-4 top-1/2 z-20 hidden -translate-y-1/2 rounded-full bg-white/[0.05] p-2 text-white/60 backdrop-blur-sm transition-all hover:bg-white/[0.1] hover:text-white lg:flex items-center justify-center border border-white/[0.08]"
          aria-label="Previous testimonial"
        >
          <ChevronLeft size={20} />
        </button>
        <button
          onClick={() => swiperRef.current?.slideNext()}
          className="absolute -right-4 top-1/2 z-20 hidden -translate-y-1/2 rounded-full bg-white/[0.05] p-2 text-white/60 backdrop-blur-sm transition-all hover:bg-white/[0.1] hover:text-white lg:flex items-center justify-center border border-white/[0.08]"
          aria-label="Next testimonial"
        >
          <ChevronRight size={20} />
        </button>

        <div className="swiper-pagination-custom flex justify-center gap-2 mt-8" />
      </div>
    </SectionWrapper>
  );
}
