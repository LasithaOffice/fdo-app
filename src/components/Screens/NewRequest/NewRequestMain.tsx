import { useProductAPI } from "@/api/ProductAPI";
import { useWarehoueAPI } from "@/api/WarehouseAPI";
import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/date-picker";
import { Input } from "@/components/ui/input";
import { Picker } from "@/components/ui/picker";
import { Popover, PopoverTrigger } from "@/components/ui/popover";
import { Text } from "@/components/ui/text";
import { View } from "@/components/ui/view";
import { useColor } from "@/hooks/useColor";
import { setAllProducts } from "@/redux/slices/ProductSlice";
import { useAppDispatch, useAppSelecter } from "@/redux/store";
import { Warehouse } from "@/types/Warehouse";
import { Plus, SaveCheck } from "lucide-react-native";
import { useEffect, useMemo, useState } from "react";
import AddItemPanel from "./AddItemPanel";

const NewRequestMain = () => {

  const dispatch = useAppDispatch();

  const [selectedDate, setSelectedDate] = useState<Date | undefined>();

  const border = useColor('border')

  const { fetchWarehouses } = useWarehoueAPI();//To access warehouse related API endpoints
  const { fetchProducts } = useProductAPI();
  const [warehouses, setWarehouses] = useState<Warehouse[]>();
  const [selectedWarehouseCode, setSelectedWarehouseCode] = useState<string>('');

  //Access data from redux
  const allProducts = useAppSelecter((state) => state.Product.allProducts);
  const addedProducts = useAppSelecter
    ((state) => state.Product.addedProducts);

  useEffect(() => {

    fetchWarehouses().then(data => {
      setWarehouses(data);
    })

    fetchProducts().then(data => {
      console.log("product ", data)
      dispatch(setAllProducts(data));
    })

  }, [])

  const WarehouseOptions = useMemo(() =>

    (warehouses) ? warehouses.map(i => ({
      label: i.name,
      value: i.code + ""
    })) : []

    , [warehouses]
  )

  return (
    <View style={{ padding: 20, gap: 15 }}>
      <Text>Warehouse *</Text>
      <Picker
        options={WarehouseOptions}
        value={selectedWarehouseCode}
        onValueChange={setSelectedWarehouseCode}
        placeholder='Select a warehouse...'
      />
      <Text>Request Date</Text>
      <DatePicker
        label='Select Date'
        value={selectedDate}
        onChange={setSelectedDate}
        placeholder='Choose a date'
      />
      <Text>Products *</Text>
      <View style={{
        borderRadius: 16,
        borderWidth: 1,
        borderColor: border,
        padding: 10
      }}>
        {addedProducts.length == 0 ?
          <Text>No items are added</Text>

          :
          addedProducts.map(pr =>
            <Text key={pr.id}>{allProducts.find(p => p.id == pr.id)?.name + " ---> " + pr.qty}</Text>
          )
        }
      </View>

      {
        selectedWarehouseCode &&
        <Popover>
          <PopoverTrigger asChild>
            <Button icon={Plus}>Add</Button>
          </PopoverTrigger>
          <AddItemPanel warehouseId={selectedWarehouseCode} />
        </Popover>
      }


      <Text>Note</Text>
      <Input type="textarea" placeholder="Add any information relevant to this stock request" />
      <Button variant="success" icon={SaveCheck}>Save</Button>
    </View>
  )
}

export default NewRequestMain