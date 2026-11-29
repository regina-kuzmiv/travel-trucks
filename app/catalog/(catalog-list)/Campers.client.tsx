"use client";

import { useInfiniteQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useEffect } from "react";
import css from "./CampersClient.module.css";

import { useSearchParams } from "next/navigation";
import * as services from "@/lib/api/clientApi";
import type { CampersQueryParams } from "@/types/campers";
import CamperList from "@/components/CampersList/CampersList";

const perPage = 4;

export default function Campers() {
  // const params: Omit<CampersQueryParams, "page"> = {
  //   perPage,
  // };
  const searchParams = useSearchParams();

  const location = searchParams.get("location");
  const form = searchParams.get("form");
  const transmission = searchParams.get("transmission");
  const engine = searchParams.get("engine");

  const params: Omit<CampersQueryParams, "page"> = {
    perPage,
    ...(location ? { location } : {}),
    ...(form ? { form: form as CampersQueryParams["form"] } : {}),
    ...(transmission
      ? { transmission: transmission as CampersQueryParams["transmission"] }
      : {}),
    ...(engine ? { engine: engine as CampersQueryParams["engine"] } : {}),
  };

  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
  } = useInfiniteQuery({
    queryKey: ["campers", params],

    initialPageParam: 1,

    queryFn: ({ pageParam }) =>
      services.fetchCampers({
        ...params,
        page: pageParam,
      }),

    getNextPageParam: (lastPage) => {
      const nextPage = lastPage.page + 1;

      return nextPage <= lastPage.totalPages ? nextPage : undefined;
    },

    select: (data) => ({
      ...data,
      campers: data.pages.flatMap((page) => page.campers),
    }),
  });

  const campers = data?.campers ?? [];

  useEffect(() => {
    if (isError) {
      toast.error("Something went wrong. Please try again.");
    }
  }, [isError]);

  return (
    <div className={css.campersContent}>
      {isLoading && <p>Loading campers...</p>}

      {campers.length > 0 && <CamperList campers={campers} />}

      {!isLoading && campers.length === 0 && !isError && (
        <p>No campers found.</p>
      )}

      {hasNextPage && (
        <div className={css.buttonWrapper}>
          <button
            className={css.loadMoreBtn}
            type="button"
            onClick={() => fetchNextPage()}
            disabled={isFetchingNextPage}
            // className={css.loadMore}
          >
            {isFetchingNextPage ? "Loading..." : "Load More"}
          </button>
        </div>
      )}
    </div>
  );
}
