import { ActiveDistributionRun, useDistributionAPI } from "@/api/DistributionAPI";
import { useStockAPI } from "@/api/StockAPI";
import { Button } from "@/components/ui/button";
import StatusBadge, { StatusEnum } from "@/components/ui/StatusBadge";
import { Text } from "@/components/ui/text";
import { View } from "@/components/ui/view";
import { useColor } from "@/hooks/useColor";
import dayjs from "dayjs";
import { Plus, Truck } from "lucide-react-native";
import { useEffect, useState } from "react";

const DistributionsMain = () => {

  const bg = useColor('card');
  const primary = useColor('success');

  const { getActiveDistributionRun } = useDistributionAPI();
  const { fetchStockRequest } = useStockAPI();

  const [currentDistribution, setCurrentDistribution] = useState<ActiveDistributionRun>();
  const [issuedDate, setIssuedDate] = useState<string>();

  useEffect(() => {
    getActiveDistributionRun().then(data => {
      console.log("distribution data ", data)
      setCurrentDistribution(data);
      fetchStockRequest(data.requestId).then(dt => {
        setIssuedDate(dayjs(dt.requestedAt).format("DD MMM YYYY"));
      })
    })
  }, [])

  return (
    <View style={{ padding: 20 }}>
      <Text variant="title">Distributions</Text>
      <Text variant="caption">Manage your active distribution run, records deliveries and submit returns</Text>

      {/* Card Details */}

      <View style={{
        borderWidth: 1,
        borderRadius: 16,
        borderColor: "#3f3f3f",
        backgroundColor: bg,
        marginTop: 20
        // marginVertical: 10
      }}>
        <View style={{
          flexDirection: 'row',
          padding: 20,
          gap: 10
        }}>
          <View style={{
            width: 60,
            height: 60,
            backgroundColor: '#57240f',
            borderRadius: 16,
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Truck size={40} color={'#a6461d'} />
          </View>

          {/* Id and the status */}
          <View
            style={{ minWidth: 0, flex: 1 }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}>
              <Text>RUN-{currentDistribution?.id}</Text>
              <StatusBadge status={currentDistribution?.status as StatusEnum} />
            </View>

            <View style={{ marginTop: 4, alignSelf: 'stretch' }}>
              <Text
                style={{ fontSize: 14, color: '#888', lineHeight: 18, }}
              >
                Request: REQ-{currentDistribution?.requestId} - {currentDistribution?.warehouse.name}
              </Text>
            </View>
            {/* <View style={{ marginTop: 4, alignSelf: 'stretch', flexDirection: 'row' }}>
              <Text
                style={{ fontSize: 14, color: '#888', lineHeight: 18, flex: 1 }}
              >
                Request: REQ-1050 - Colombo central warehouse
              </Text>
            </View> */}
          </View>

        </View>

        {/* Second Row */}

        <View style={{
          flexDirection: 'row'
        }}>
          <View style={{
            borderWidth: 1,
            borderColor: "#3f3f3f",
            padding: 15,
            flex: 1
          }}>
            <Text style={{ fontSize: 12, color: '#888' }}>Collected</Text>
            <Text style={{ fontSize: 25 }}>{currentDistribution?.metrics.collectedUnits}</Text>
          </View>
          <View style={{
            borderWidth: 1,
            borderColor: "#3f3f3f",
            padding: 15,
            flex: 1
          }}>
            <Text style={{ fontSize: 12, color: '#888' }}>Delivered</Text>
            <Text style={{ fontSize: 25 }}>{currentDistribution?.metrics.deliveredUnits}</Text>
          </View>
        </View>

        <View style={{
          flexDirection: 'row'
        }}>
          <View style={{
            borderWidth: 1,
            borderColor: "#3f3f3f",
            padding: 15,
            flex: 1
          }}>
            <Text style={{ fontSize: 12, color: '#888' }}>Remainning</Text>
            <Text style={{ fontSize: 25 }}>{currentDistribution?.metrics.remainingUnits}</Text>
          </View>
          <View style={{
            borderWidth: 1,
            borderColor: "#3f3f3f",
            padding: 15,
            flex: 1
          }}>
            <Text style={{ fontSize: 12, color: '#888' }}>Outlets Visited</Text>
            <Text style={{ fontSize: 25 }}>{currentDistribution?.metrics.deliveryVisits}</Text>
          </View>
        </View>

        <View style={{
          padding: 15
        }}>
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <Text style={{ fontSize: 12, color: '#888' }}>Issues</Text>
            <Text style={{ fontSize: 12, lineHeight: 14 }}>{issuedDate}</Text>
          </View>
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <Text style={{ fontSize: 12, color: '#888' }}>Collected</Text>
            <Text style={{ fontSize: 12, lineHeight: 14 }}>{dayjs(currentDistribution?.collectedAt).format("DD MMM YYYY, hh:mm")}</Text>
          </View>
          <View style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            alignItems: 'center'
          }}>
            <Text style={{ fontSize: 12, color: '#888' }}>Route</Text>
            <Text style={{ fontSize: 12, lineHeight: 14 }}>{currentDistribution?.route}</Text>
          </View>
        </View>

      </View>

      <View style={
        {
          borderRadius: 16,
          padding: 20,
          borderWidth: 1,
          borderColor: primary,
          marginTop: 20,
          backgroundColor: bg
        }
      }>
        <Text >Ready to deliver to an outlet?</Text>
        <Text variant="caption">Record each outlet deliveries as you complete it during the distribution run</Text>
        <Button icon={Plus} variant="success" style={{ marginTop: 10 }}>Record Outlet Delivery</Button>
      </View>

    </View>
  )
}

export default DistributionsMain