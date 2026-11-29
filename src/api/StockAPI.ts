import { BASE_URL } from "@/constants/api";
import { useAuth } from "@clerk/expo";

export const useStockAPI = () => {

  const { getToken } = useAuth();

  const fetchSummary = async () => {
    const token = await getToken();
    const res = await fetch(BASE_URL + "stock-summary", {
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
    fetchSummary
  }

}