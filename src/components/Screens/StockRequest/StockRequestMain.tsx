import { useStockAPI } from "@/api/StockAPI"
import { Button } from "@/components/ui/button"
import { Text } from "@/components/ui/text"
import { View } from "@/components/ui/view"
import { StockSummary } from "@/types/StockSummary"
import { useRouter } from "expo-router"
import { History, Plus } from "lucide-react-native"
import { useCallback, useEffect, useState } from "react"
import { ActivityIndicator, StyleSheet } from "react-native"
import OverviewCard from "./OverviewCard"

const StockRequestMain = () => {

  const router = useRouter();
  const { fetchSummary } = useStockAPI();

  const [summary, setSummary] = useState<StockSummary>();

  useEffect(() => {
    fetchSummary().then(data => {
      setSummary(data.totals)
    }).catch(err => {
      console.log("error ", err)
    })
  }, [])

  const cardDetails = (summary) ? [
    {
      title: "Active Products",
      value: summary.activeProducts,
      description: "Unique SKUs tracked from last month"
    },
    {
      title: "Remaining Stock",
      value: summary.remainingStock,
      description: "Unique SKUs tracked from last month"
    },
    {
      title: "With FDOs",
      value: summary.withFdos,
      description: "Unique SKUs tracked from last month"
    },
    {
      title: "Variance",
      value: summary.stockVariance,
      description: "Unique SKUs tracked from last month"
    }
  ] : []

  const gotoNewRequest = useCallback(() => {
    router.push('/NewRequest');
  }, [])

  const gotoPastRequest = useCallback(() => {
    router.push('/PastRequests');
  }, [])

  return (
    <View style={styles.container}>
      {/* Card */}
      <View style={{
        gap: 20,
        flexDirection: 'row', flexWrap: 'wrap'
      }}>
        {
          (cardDetails.length == 0) ?
            <ActivityIndicator size={'large'} />
            :
            cardDetails.map(i =>
              <OverviewCard key={i.title} {...i} />
            )
        }
      </View>

      {/* Bottom Part */}
      <View style={{ gap: 10, marginBottom: 10 }}>
        <Text variant="title">Stock Requests</Text>
        <Text variant="caption" style={{ fontSize: 12 }}>Request stock from a warehouse and track approval status</Text>
        <Button icon={Plus} variant="success" onPress={gotoNewRequest}>New Request</Button>
        <Button icon={History} variant="outline" onPress={gotoPastRequest}>Past Requests</Button>
      </View>

    </View>
  )
}

export default StockRequestMain

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, gap: 20 }
})