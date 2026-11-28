import {
  QueryClient,
  dehydrate,
  HydrationBoundary,
} from "@tanstack/react-query";
import { fetchCampers } from "@/lib/api/serverApi";
import type { Metadata } from "next";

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
          url: "https://travel-trucks-git-main-regina11.vercel.app/catalog",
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

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <Campers />
    </HydrationBoundary>
  );
};

export default CampersPage;
