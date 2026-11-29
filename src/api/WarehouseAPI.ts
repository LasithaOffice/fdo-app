import { BASE_URL } from "@/constants/api";
import { useAuth } from "@clerk/expo";

export const useWarehoueAPI = () => {

  const { getToken } = useAuth();

  const fetchWarehouses = async () => {
    const token = await getToken();
    const res = await fetch(BASE_URL + "warehouses", {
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

  const fetchWarehouseStock = async (id: string) => {
    const token = await getToken();
    const res = await fetch(BASE_URL + `warehouses/${id}/stock`, {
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
    fetchWarehouses,
    fetchWarehouseStock
  }

}