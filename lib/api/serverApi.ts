import nextServer from "./api";
import type {
  Camper,
  CamperResponse,
  CampersQueryParams,
} from "@/types/campers";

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
