import {
  QueryClient,
  HydrationBoundary,
  dehydrate,
} from "@tanstack/react-query";
import { fetchCamperById } from "@/lib/api/serverApi";
import CamperDetailsClient from "./Camper.client";
import type { Metadata } from "next";

type Props = {
  params: Promise<{ camperId: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { camperId } = await params;
  const camper = await fetchCamperById(camperId);
  return {
    title: `TravelTrucks | ${camper.name}`,
    description: camper.description,
    openGraph: {
      title: `TravelTrucks | ${camper.name}`,
      description: camper.description,
      url: `https://travel-trucks-regina11.vercel.app/catalog/${camper.id}`,
      images: [
        {
          url: camper.gallery[0].original,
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
