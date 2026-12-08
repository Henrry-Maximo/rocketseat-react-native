import { Text, TouchableOpacity, TouchableOpacityProps } from "react-native";
// import { AntDesign, MaterialIcons } from "@expo/vector-icons";
// import { CircleCheck } from "lucide-react-native"

import { styles } from "./styles";
import { FilterStatus } from "@/types/FilterStatus";
import { StatusIcon } from "@/components/StatusIcon";

type Props = TouchableOpacityProps & {
  status: FilterStatus;
  isActive: boolean;
};

export function Filter({ status, isActive, ...rest }: Props) {
  return (
    <TouchableOpacity
      style={[styles.container, { opacity: isActive ? 1 : 0.5 }]}
      activeOpacity={0.8}
      {...rest}
    >
      <StatusIcon status={status} />
      {/* <AntDesign size={18} /> */}
      {/* <MaterialIcons name="home" size={18} /> */}
      {/* <CircleCheck size={18} color="#000" /> */}

      <Text style={styles.title}>
        {status === FilterStatus.DONE ? "Comprados" : "Pendentes"}
      </Text>
    </TouchableOpacity>
  );
}
