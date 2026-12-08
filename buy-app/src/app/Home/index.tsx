import { Image, ScrollView, Text, TouchableOpacity, View } from "react-native";

import { Button } from "@/components/Button";
import { Input } from "@/components/Input";
import { FilterStatus } from "@/types/FilterStatus";
import { Filter } from "@/components/Filter";
import { Item } from "@/components/Item";

import { styles } from "./styles";

const FILTER_STATUS: FilterStatus[] = [FilterStatus.PENDING, FilterStatus.DONE]; // referência de padrão

export function Home() {
  return (
    <View style={styles.container}>
      <Image source={require("@/assets/logo.png")} style={styles.logo} />"
      <View style={styles.form}>
        <Input placeholder="O que você precisa comprar?" />
        <Button title="Adicionar" />
      </View>
      <View style={styles.content}>
        <View style={styles.header}>
          {FILTER_STATUS.map((status) => (
            <Filter key={status} status={status} isActive />
          ))}

          <TouchableOpacity style={styles.clearButton}>
            <Text style={styles.clearText}>Limpar</Text>
          </TouchableOpacity>
        </View>

        // Scroll: opções que não encaixam completamente na tela
        // Flatlist: para vários items, é performático
        <ScrollView>
          {Array.from({ length: 100 }).map((_, index) => {
            // console.log(value, index);

            return (
              <Item
                key={index}
                data={{
                  status: FilterStatus.DONE,
                  description: "Café",
                }}
                onStatus={() => console.log("mudar o status")}
                onRemove={() => console.log("remover")}
              />
            );
          })}
        </ScrollView>

        {/* <Filter status={FilterStatus.PENDING} isActive={false} /> */}
        {/* <Item data={{
          status: FilterStatus.DONE, 
          description: "Café"
          }}
          onStatus={() => console.log("mudar o status")}
          onRemove={() => console.log("remover")}
        /> */}
      </View>
    </View>
  );
}
