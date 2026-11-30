import { Box } from "@/components/ui/box";
import { Button, ButtonText } from "@/components/ui/button";
import { Divider } from "@/components/ui/divider";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { Center } from "@/components/ui/center";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useState } from "react";
import { Alert, ScrollView, StyleSheet, TextInput, View } from "react-native";

export default function Details() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const price = params.price ? Number(params.price) : 0;
  const formattedPrice = price
    ? price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })
    : "Consulte";

  const submit = () => {
    if (!name.trim() || !phone.trim()) {
      Alert.alert("Dados incompletos", "Preencha seu nome e telefone.");
      return;
    }
    Alert.alert("Solicitação enviada", `Obrigado, ${name}! Uma concessionária entrará em contato.`);
  };

  return (
    <Box className="flex-1 bg-[#071b12] px-6 pt-16">
      <ScrollView contentContainerStyle={styles.scroll}>
        <Button size="sm" variant="outline" onPress={() => router.back()} className="border-[#d71920] self-start rounded-full mb-5">
          <ButtonText className="text-[#d71920] font-black">← VOLTAR</ButtonText>
        </Button>

        <View style={styles.hero}>
          <Text style={styles.brand}>HONDA</Text>
          <Text style={styles.model}>{params.name || "Modelo Honda"}</Text>
          <Text style={styles.category}>{params.category || "Street"}</Text>
          <View style={styles.priceBox}>
            <Text style={styles.priceLabel}>PREÇO A PARTIR DE</Text>
            <Text style={styles.price}>{formattedPrice}</Text>
          </View>
        </View>

        <View style={styles.infoCard}>
          <Text style={styles.cardTitle}>Sua configuração</Text>
          <View style={styles.infoRow}><Text style={styles.infoLabel}>Modelo</Text><Text style={styles.infoValue}>{params.name}</Text></View>
          <View style={styles.infoRow}><Text style={styles.infoLabel}>Cor</Text><Text style={styles.infoValue}>{params.color || "Vermelho"}</Text></View>
          <View style={styles.infoRow}><Text style={styles.infoLabel}>Entrada sugerida</Text><Text style={styles.infoValue}>{price ? (price * 0.2).toLocaleString("pt-BR", { style: "currency", currency: "BRL" }) : "Consulte"}</Text></View>
        </View>

        <View style={styles.form}>
          <Text style={styles.cardTitle}>Receber cotação</Text>
          <TextInput value={name} onChangeText={setName} placeholder="Seu nome" placeholderTextColor="#999" style={styles.input} />
          <TextInput value={phone} onChangeText={setPhone} placeholder="Telefone / WhatsApp" placeholderTextColor="#999" keyboardType="phone-pad" style={styles.input} />
          <Button size="lg" onPress={submit} className="bg-[#d71920] rounded-2xl h-14 mt-2">
            <ButtonText className="text-white font-black">SOLICITAR COTAÇÃO</ButtonText>
          </Button>
        </View>

        <Text className="mt-10 text-white/50 text-xs font-bold tracking-[3px]">
          PALMEIRAS • AVANTI PALESTRA
        </Text>
      </ScrollView>
    </Box>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#f4f4f2" },
  scroll: { paddingHorizontal: 20, paddingTop: 56, paddingBottom: 40 },
  hero: { minHeight: 280, borderRadius: 28, backgroundColor: "#171717", padding: 24, justifyContent: "flex-end" },
  brand: { color: "#d71920", fontWeight: "900", letterSpacing: 5 },
  model: { color: "white", fontSize: 32, fontWeight: "900", marginTop: 8 },
  category: { color: "#bbb", fontWeight: "800", marginTop: 5, textTransform: "uppercase" },
  priceBox: { marginTop: 28, borderTopWidth: 1, borderTopColor: "#444", paddingTop: 16 },
  priceLabel: { color: "#bbb", fontSize: 10, fontWeight: "900", letterSpacing: 1 },
  price: { color: "white", fontSize: 24, fontWeight: "900", marginTop: 4 },
  infoCard: { backgroundColor: "white", borderRadius: 22, padding: 18, marginTop: 16 },
  cardTitle: { color: "#171717", fontSize: 18, fontWeight: "900", marginBottom: 10 },
  infoRow: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", minHeight: 44, borderBottomWidth: 1, borderBottomColor: "#eee" },
  infoLabel: { color: "#777", fontWeight: "700" },
  infoValue: { color: "#171717", fontWeight: "900", maxWidth: "60%", textAlign: "right" },
  form: { backgroundColor: "white", borderRadius: 22, padding: 18, marginTop: 16 },
  input: { height: 52, borderRadius: 14, backgroundColor: "#f4f4f2", paddingHorizontal: 14, marginBottom: 10, color: "#171717" },
});
