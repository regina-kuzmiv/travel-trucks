"use client";

import { useState } from "react";
import Image from "next/image";

import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperInstance } from "swiper";

import { FreeMode, Navigation, Thumbs } from "swiper/modules";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";

import type { Camper } from "@/types/campers";
import css from "./CamperGallery.module.css";

type Props = {
  gallery: Camper["gallery"];
  camperName: string;
};

const CamperGallery = ({ gallery, camperName }: Props) => {
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperInstance | null>(null);

  if (!gallery.length) return null;

  return (
    <div className={css.gallery}>
      {/* Велике фото */}
      <Swiper
        loop={gallery.length > 1}
        spaceBetween={10}
        navigation
        thumbs={{
          swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null,
        }}
        modules={[FreeMode, Navigation, Thumbs]}
        className={css.mainSwiper}
      >
        {gallery.map((photo) => (
          <SwiperSlide key={photo.id}>
            <div className={css.gallerySlide}>
              <Image
                src={photo.original}
                alt={camperName}
                width={638}
                height={505}
                className={css.galleryImage}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Мініатюри */}
      <Swiper
        onSwiper={setThumbsSwiper}
        loop={gallery.length > 1}
        spaceBetween={32}
        slidesPerView={4}
        freeMode
        watchSlidesProgress
        modules={[FreeMode, Navigation, Thumbs]}
        className={css.thumbsSwiper}
      >
        {gallery.map((photo) => (
          <SwiperSlide key={photo.id}>
            <div className={css.thumbSlide}>
              <Image
                src={photo.thumb}
                alt={`${camperName} photo`}
                width={135}
                height={144}
                className={css.galleryImage}
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default CamperGallery;
