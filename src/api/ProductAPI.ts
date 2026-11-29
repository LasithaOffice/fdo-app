import { BASE_URL } from "@/constants/api";
import { useAuth } from "@clerk/expo";

export const useProductAPI = () => {

  const { getToken } = useAuth();

  const fetchProducts = async () => {
    const token = await getToken();
    const res = await fetch(BASE_URL + "products", {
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
    fetchProducts
  }

}