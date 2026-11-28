import nextServer from "./api";
import type {
  Camper,
  CamperResponse,
  CampersQueryParams,
} from "@/types/campers";
// import { cookies } from "next/headers";

export async function fetchCampers(
  params: CampersQueryParams,
): Promise<CamperResponse> {
  //   const cookieStore = await cookies();
  const response = await nextServer.get<CamperResponse>("/campers", {
    params,
    // headers: { Cookie: cookieStore.toString() },
  });
  return response.data;
}

export async function fetchCamperById(camperId: string): Promise<Camper> {
  //   const cookieStore = await cookies();
  const response = await nextServer.get<Camper>(`/campers/${camperId}`, {
    // headers: { Cookie: cookieStore.toString() },
  });
  return response.data;
}
