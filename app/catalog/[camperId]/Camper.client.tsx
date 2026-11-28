"use client";

import { useQuery } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { fetchCamperById } from "@/lib/api/clientApi";

import css from "./Camper.client.module.css";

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

  const formattedDate = camper.updatedAt
    ? `Updated at: ${camper.updatedAt}`
    : `Created at: ${camper.createdAt}`;

  return (
    <section className={css.main}>
      <div className={css.container}>
        <div className={css.item}>
          <div className={css.header}>
            <h2>{camper.name}</h2>
          </div>
          <p className={css.content}>{camper.description}</p>
          <p className={css.date}>{formattedDate}</p>
        </div>
      </div>
    </section>
  );
};

export default CamperDetailsClient;
