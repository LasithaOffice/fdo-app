import { Text, View } from 'react-native';

export type StatusEnum = "pending" | "in_progress" | "complete" | "rejected";

type Props = {
  status: StatusEnum
}

const StatusBadge = ({ status }: Props) => {

  const color = status == 'complete' ? '#01c401' :
    status == 'in_progress' ? '#00bbff' :
      status == 'pending' ? '##ff7b00' : '#ff4c4c'

  const statName = status == 'complete' ? 'Complete' :
    status == 'in_progress' ? 'In Progress' :
      status == 'pending' ? 'Pending' : 'Rejected'

  return (
    <View style={{
      borderWidth: 1,
      borderColor: color,
      backgroundColor: color + "10",
      paddingHorizontal: 10,
      height: 20,
      borderRadius: 100,
      justifyContent: 'center',
      alignItems: 'center'
    }}>
      <Text style={{ fontSize: 14, color: color, lineHeight: 14 }}>{statName}</Text>
    </View>
  )
}

export default StatusBadge