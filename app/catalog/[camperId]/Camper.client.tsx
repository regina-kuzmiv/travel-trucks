"use client";

import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { fetchCamperById } from "@/lib/api/clientApi";

import css from "./Camper.client.module.css";
import CamperGallery from "@/components/CamperGallery/CamperGallery";
import { amenityLabels, formLabels } from "@/lib/ camperLabels";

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

  return (
    <section className={css.main}>
      <div className={css.container}>
        <div className={css.item}>
          <CamperGallery gallery={camper.gallery} camperName={camper.name} />

          <div className={css.content}>
            <div className={css.header}>
              <h2>{camper.name}</h2>
              <p className={css.location}>{camper.location}</p>
              <p className={css.price}>€{camper.price}</p>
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
      </div>
    </section>
  );
};

export default CamperDetailsClient;
