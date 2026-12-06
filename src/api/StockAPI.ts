import { BASE_URL } from "@/constants/api";
import { useAuth } from "@clerk/expo";

export interface NewStockRequest {
  warehouseCode: string,
  products: { productId: number, quantity: number }[],
  // route?: string,
  plannedDate?: string,
  note?: string
}

export interface PastRequest {
  id: number,
  note: string,
  plannedDate: string,
  requestedAt: string,
  decidedBy: string,
  products:
  {
    available: number,
    name: string,
    productId: number,
    requested: number,
    sku: string
  }[],
  status: string,
  runStatus: string,
  run: string,
  warehouse: {
    name: string,
    code: string,
  }
}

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

  const saveNewStockRequest = async (data: NewStockRequest) => {
    const token = await getToken();
    const res = await fetch(BASE_URL + "fdo/stock-requests", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        'Content-type': "application/json",
      },
      body: JSON.stringify(data)
    })
    if (!res.ok) {
      throw new Error("Serverside Error " + res.status);
    }
    return res.json();
  }

  const fetchPastStockRequests = async () => {
    const token = await getToken();
    const res = await fetch(BASE_URL + "fdo/stock-requests", {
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

  const fetchStockRequest = async (id: string) => {
    const token = await getToken();
    const res = await fetch(BASE_URL + "fdo/stock-requests/" + id, {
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
    fetchSummary,
    saveNewStockRequest,
    fetchPastStockRequests,
    fetchStockRequest
  }

}