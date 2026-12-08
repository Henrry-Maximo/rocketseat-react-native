import { Text, TouchableOpacity, TouchableOpacityProps } from "react-native";
import { AntDesign, MaterialIcons } from "@expo/vector-icons"; 

import { FilterStatus } from "@/types/FilterStatus";
import { styles } from "./styles";

type Props = TouchableOpacityProps & {
  status: FilterStatus;
  isActive: boolean;
}

export function Filter({ status, isActive, ...rest }: Props) {
  return (
    <TouchableOpacity 
      style={[styles.container, {  opacity: isActive ? 1 : 0.5}]}
      activeOpacity={0.8}
      {...rest}
      >
      <AntDesign size={18} />
      <MaterialIcons name="home" size={18} />

      <Text style={styles.title}>
        { status === FilterStatus.DONE ? "Comprados" : "Pendentes" }
      </Text>
    </TouchableOpacity>
  )
}

