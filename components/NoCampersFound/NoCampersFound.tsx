"use client";

import Image from "next/image";
import { useRouter, useSearchParams } from "next/navigation";
import css from "./NoCampersFound.module.css";
import { GrClose } from "react-icons/gr";

export default function NoCampersFound() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const handleClearFilters = () => {
    const params = new URLSearchParams(searchParams.toString());

    params.delete("location");
    params.delete("form");
    params.delete("transmission");
    params.delete("engine");

    router.push(`/catalog?${params.toString()}`);
  };

  const handleGoToCatalog = () => {
    router.push("/catalog");
  };

  return (
    <section className={css.container}>
      <Image
        src="/no-found.png"
        alt="No campers found"
        width={488}
        height={463}
        className={css.image}
      />

      <div className={css.content}>
        <h2 className={css.title}>No campers found</h2>

        <p className={css.description}>
          We couldn`t find any campers that match your filters. Try adjusting
          your search or clearing some filters.
        </p>
      </div>

      <div className={css.buttonWrapper}>
        <button
          type="button"
          className={css.clearBtn}
          onClick={handleClearFilters}
        >
          <GrClose />
          Clear filters
        </button>

        <button
          type="button"
          className={css.submitBtn}
          onClick={handleGoToCatalog}
        >
          View all campers
        </button>
      </div>
    </section>
  );
}
