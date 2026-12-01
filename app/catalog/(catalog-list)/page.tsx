import {
  QueryClient,
  dehydrate,
  HydrationBoundary,
} from "@tanstack/react-query";
import { fetchCampers } from "@/lib/api/serverApi";
import type { Metadata } from "next";
import { Suspense } from "react";

import Campers from "./Campers.client";

export async function generateMetadata(): Promise<Metadata> {
  return {
    title: "TravelTrucks | Catalog",
    description: "Find and rent your perfect camper",
    openGraph: {
      title: "TravelTrucks | Catalog",
      description: "Find and rent your perfect camper",
      url: `https://travel-trucks-git-main-regina11.vercel.app/catalog`,
      images: [
        {
          url: "/img-background.jpg",
          width: 1200,
          height: 630,
          alt: "TravelTrucks",
        },
      ],
    },
  };
}

const CampersPage = async () => {
  const queryClient = new QueryClient();

  // await queryClient.prefetchInfiniteQuery({
  //   queryKey: ["campers", { perPage: 4 }],
  //   initialPageParam: 1,

  //   queryFn: () =>
  //     fetchCampers({
  //       page: 1,
  //       perPage: 4,
  //     }),

  //   getNextPageParam: (lastPage) => {
  //     const nextPage = lastPage.page + 1;

  //     return nextPage <= lastPage.totalPages ? nextPage : undefined;
  //   },
  // });

  try {
    await queryClient.prefetchInfiniteQuery({
      queryKey: ["campers", { perPage: 4 }],
      initialPageParam: 1,
      queryFn: () =>
        fetchCampers({
          page: 1,
          perPage: 4,
        }),
      getNextPageParam: (lastPage) => {
        const nextPage = lastPage.page + 1;
        return nextPage <= lastPage.totalPages ? nextPage : undefined;
      },
    });

    console.log("Campers prefetch successful");
  } catch (error) {
    console.error("Campers prefetch error:", error);
  }

  return (
    <Suspense fallback={<div>Loading campers...</div>}>
      <HydrationBoundary state={dehydrate(queryClient)}>
        <Campers />
      </HydrationBoundary>
    </Suspense>
  );
};

export default CampersPage;
