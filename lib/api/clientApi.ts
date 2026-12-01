import {
  Camper,
  CamperListItem,
  CamperResponse,
  CampersQueryParams,
  Review,
} from "@/types/campers";
import nextServer from "./api";

export async function fetchCampers(
  params: CampersQueryParams,
): Promise<CamperResponse> {
  const response = await nextServer.get<CamperResponse>("/campers", {
    params,
  });
  return response.data;
}

export async function fetchCamperById(camperId: string): Promise<Camper> {
  const response = await nextServer.get<Camper>(`/campers/${camperId}`);
  return response.data;
}

export type BookingRequestsProps = {
  name: string;
  email: string;
};

export async function bookingRequests(
  camperId: string,
  newBooking: BookingRequestsProps,
) {
  const response = await nextServer.post(
    `/campers/${camperId}/booking-requests`,
    {
      name: newBooking.name,
      email: newBooking.email,
    },
  );
  return response.data;
}

export async function fetchCamperReviews(camperId: string): Promise<Review[]> {
  const response = await nextServer.get(`/campers/${camperId}/reviews`);
  return response.data;
}
