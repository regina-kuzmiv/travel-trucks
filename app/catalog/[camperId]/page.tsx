import {
  QueryClient,
  HydrationBoundary,
  dehydrate,
} from "@tanstack/react-query";
import { fetchCamperById } from "@/lib/api/serverApi";
import CamperDetailsClient from "./Camper.client";
import { Metadata } from "next";

type Props = {
  params: Promise<{ camperId: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { camperId } = await params;
  const camper = await fetchCamperById(camperId);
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

const CamperDetails = async ({ params }: Props) => {
  const { camperId } = await params;
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: ["camper", camperId],
    queryFn: () => fetchCamperById(camperId),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <CamperDetailsClient />
    </HydrationBoundary>
  );
};

export default CamperDetails;
