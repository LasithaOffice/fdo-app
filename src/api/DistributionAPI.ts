import { BASE_URL } from "@/constants/api";
import { useAuth } from "@clerk/expo";

export interface ActiveDistributionRun {
  id: string,
  status: string,
  requestId: string,
  warehouse: {
    name: string
  },
  metrics: {
    collectedUnits: number,
    deliveredUnits: number,
    remainingUnits: number,
    deliveryVisits: number
  },
  collectedAt: string,
  route: string,
}

export const useDistributionAPI = () => {

  const { getToken } = useAuth();

  const getActiveDistributionRun = async () => {
    const token = await getToken();
    const res = await fetch(BASE_URL + "fdo/distribution-runs/active", {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${token}`
      }
    })

    if (!res.ok) {
      throw new Error("Serverside Error " + res.status);
    }
    return res.json();
  }

  return {
    getActiveDistributionRun
  }

}