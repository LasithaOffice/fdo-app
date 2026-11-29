import { useWarehoueAPI } from '@/api/WarehouseAPI'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Picker } from '@/components/ui/picker'
import { PopoverBody, PopoverContent, PopoverHeader } from '@/components/ui/popover'
import { Text } from '@/components/ui/text'
import { View } from '@/components/ui/view'
import { setAddedProducts } from '@/redux/slices/ProductSlice'
import { useAppDispatch, useAppSelecter } from '@/redux/store'
import { WarehouseProduct } from '@/types/WarehouseProduct'
import { useEffect, useState } from 'react'

type Props = {
  warehouseId: string
}

const AddItemPanel = ({ warehouseId }: Props) => {

  const allProducts = useAppSelecter
    ((state) => state.Product.allProducts);
  const addedProducts = useAppSelecter
    ((state) => state.Product.addedProducts);
  const dispatch = useAppDispatch();


  const [selectedProductId, setSelectedProductId] = useState('')
  const [requestQuantity, setRequestQuantity] = useState('')

  const { fetchWarehouseStock } = useWarehoueAPI();
  const [warehouseStock, setWarehouseStock] = useState<WarehouseProduct[]>([]);

  useEffect(() => {
    fetchWarehouseStock(warehouseId).then(data => {
      setWarehouseStock(data);
    })
  }, [])

  const warehouseProduct =
    warehouseStock.find(pr => pr.productId == selectedProductId);

  const addItem = () => {
    dispatch(setAddedProducts(
      [
        ...addedProducts, ...[
          {
            id: selectedProductId,
            qty: parseInt(requestQuantity)
          }
        ]
      ]
    ))
  }

  return (
    <PopoverContent maxWidth={320} side='top'>
      <PopoverHeader>
        <Text variant='title'>Add Product</Text>
      </PopoverHeader>
      <PopoverBody>
        <View style={{ gap: 16, width: 300 }}>
          <View style={{ gap: 10 }}>
            <Text style={{ marginBottom: 8, fontWeight: '500' }}>Product</Text>
            <Picker
              options={allProducts.map(i => ({
                label: i.name,
                value: i.id + ""
              }))}
              value={selectedProductId}
              onValueChange={setSelectedProductId}
              placeholder='Select a warehouse...'
            />
            <Text style={{ marginBottom: 8, fontSize: 25 }}>Ava Qty : {warehouseProduct?.available}</Text>
            <Text style={{ marginBottom: 8, fontSize: 25 }}>SKU : {warehouseProduct?.sku}</Text>
            <Input
              value={requestQuantity}
              onChangeText={setRequestQuantity}
              placeholder='Request Quantity'
            />
            <Button onPress={addItem}>Add</Button>
          </View>
          <View>
          </View>
        </View>
      </PopoverBody>
    </PopoverContent>
  )
}

export default AddItemPanel