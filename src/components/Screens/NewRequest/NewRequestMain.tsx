import { useProductAPI } from "@/api/ProductAPI";
import { useStockAPI } from "@/api/StockAPI";
import { useWarehoueAPI } from "@/api/WarehouseAPI";
import { Button } from "@/components/ui/button";
import { DatePicker } from "@/components/ui/date-picker";
import { Input } from "@/components/ui/input";
import { Picker } from "@/components/ui/picker";
import { Popover, PopoverTrigger } from "@/components/ui/popover";
import { Text } from "@/components/ui/text";
import { View } from "@/components/ui/view";
import { useColor } from "@/hooks/useColor";
import { setAddedProducts, setAllProducts } from "@/redux/slices/ProductSlice";
import { useAppDispatch, useAppSelecter } from "@/redux/store";
import { Warehouse } from "@/types/Warehouse";
import dayjs from 'dayjs';
import { Delete, Plus, SaveCheck } from "lucide-react-native";
import { useEffect, useMemo, useState } from "react";
import { Alert } from "react-native";
import AddItemPanel from "./AddItemPanel";

const NewRequestMain = () => {

  const dispatch = useAppDispatch();

  const [selectedDate, setSelectedDate] = useState<Date | undefined>();
  const [note, setNote] = useState<string>("");

  const border = useColor('border')

  //Warehouse access
  const { fetchWarehouses } = useWarehoueAPI();//To access warehouse related API endpoints
  const { fetchProducts } = useProductAPI();
  const { saveNewStockRequest } = useStockAPI();
  const [warehouses, setWarehouses] = useState<Warehouse[]>();
  const [selectedWarehouseCode, setSelectedWarehouseCode] = useState<string>('');

  const [saving, setSaving] = useState(false);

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

  const saveRequest = () => {
    console.log("date ", dayjs(selectedDate).format("YYYY-MM-DD"))
    setSaving(true);
    saveNewStockRequest({
      warehouseCode: selectedWarehouseCode,
      products: addedProducts.map(p => ({
        productId: parseInt(p.id),
        quantity: p.qty
      })),
      note,
      plannedDate: dayjs(selectedDate).format("YYYY-MM-DD")
    }).then(d => {
      setSaving(false);
      console.log("inside d ", d);
      Alert.alert("Saved", "Successfully created the new request");
    }).catch(e => {
      console.log("err ", e);
      setSaving(false);
      Alert.alert("Error", "Unable to created the new request");
    })
  }

  const removeItem = (id: string) => {
    dispatch(setAddedProducts(
      [
        ...addedProducts.
          filter(p => p.id != id)
      ]
    ))
  }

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
            <View key={pr.id} style={{
              flexDirection: 'row',
              alignItems: "center",
              justifyContent: 'space-between'
            }}>
              <Text >{allProducts.find(p => p.id == pr.id)?.name + " ---> " + pr.qty}</Text>
              <Button icon={Delete} onPress={() => {
                removeItem(pr.id)
              }} />
            </View>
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
      <Input type="textarea" onChangeText={setNote} placeholder="Add any information relevant to this stock request" />
      <Button variant="success" loading={saving} disabled={saving} onPress={saveRequest} icon={SaveCheck}>Save</Button>
    </View>
  )
}

export default NewRequestMain