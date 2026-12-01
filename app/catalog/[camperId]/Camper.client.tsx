"use client";

import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { fetchCamperById } from "@/lib/api/clientApi";

import css from "./Camper.client.module.css";
import CamperGallery from "@/components/CamperGallery/CamperGallery";
import { amenityLabels, formLabels } from "@/lib/camperLabels";
import BookingForm from "@/components/BookingForm/BookingForm";
import Rating from "@/components/Rating/Rating";
import { ImMap2 } from "react-icons/im";
import { FaStar } from "react-icons/fa6";
import ReviewsSection from "@/components/Reviews/Reviews";

const CamperDetailsClient = () => {
  const { camperId } = useParams<{ camperId: string }>();

  const {
    data: camper,
    isLoading,
    error,
  } = useQuery({
    queryKey: ["camper", camperId],
    queryFn: () => fetchCamperById(camperId),
    refetchOnMount: false,
  });

  if (isLoading) return <p>Loading, please wait...</p>;

  if (error || !camper) return <p>Something went wrong.</p>;
  console.log(camper);
  return (
    <section className={css.main}>
      <div className={css.container}>
        <div className={css.item}>
          <CamperGallery gallery={camper.gallery} camperName={camper.name} />

          <div className={css.content}>
            <div className={css.headerWrapper}>
              <h2 className={css.title}>{camper.name}</h2>

              <div className={css.info}>
                <div className={css.rating}>
                  <FaStar className={css.starIcon} />
                  <span>{camper.rating}</span>
                  <span>({camper.totalReviews} Reviews)</span>
                </div>

                <div className={css.location}>
                  <ImMap2 />
                  <span>{camper.location}</span>
                </div>
              </div>

              <span className={css.price}>€{camper.price}</span>

              <p className={css.description}>{camper.description}</p>
            </div>

            <div className={css.vehicleDetails}>
              <h2 className={css.title}>Vehicle details</h2>
              <div className={css.details}>
                {camper.amenities.map((amenity) => (
                  <span key={amenity} className={css.detail}>
                    {amenityLabels[amenity]}
                  </span>
                ))}
              </div>
              <ul className={css.featuresList}>
                <li className={css.feature}>
                  <span>Form</span>
                  <span>{formLabels[camper.form]}</span>
                </li>

                <li className={css.feature}>
                  <span>Length</span>
                  <span>{camper.length}</span>
                </li>

                <li className={css.feature}>
                  <span>Width</span>
                  <span>{camper.width}</span>
                </li>

                <li className={css.feature}>
                  <span>Height</span>
                  <span>{camper.height}</span>
                </li>

                <li className={css.feature}>
                  <span>Tank</span>
                  <span>{camper.tank}</span>
                </li>

                <li className={css.feature}>
                  <span>Consumption</span>
                  <span>{camper.consumption}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className={css.reviewsSection}>
          <h2 className={css.title}>Reviews</h2>

          <div className={css.reviewsContent}>
            <div className={css.reviewsBlock}>
              <ReviewsSection camperId={camperId} />
            </div>

            <div className={css.bookingBlock}>
              <BookingForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CamperDetailsClient;
