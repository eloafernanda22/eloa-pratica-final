import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, View, Alert } from "react-native";
import { useRouter } from "expo-router";
import { Button, ButtonText } from "@/components/ui/button";

export default function Profile() {
  const router = useRouter();
  const [name, setName] = useState("Ana Silva");
  const [email, setEmail] = useState("ana@email.com");

  return (
    <View style={styles.page}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <Button size="sm" variant="outline" onPress={() => router.back()} className="border-[#d71920] self-start rounded-full mb-6">
          <ButtonText className="text-[#d71920] font-black">← VOLTAR</ButtonText>
        </Button>

        <View style={styles.profileHead}>
          <View style={styles.avatar}><Text style={styles.avatarText}>{name.charAt(0).toUpperCase()}</Text></View>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.member}>Cliente Honda • Desde 2026</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.title}>Dados pessoais</Text>
          <Text style={styles.label}>NOME</Text>
          <TextInput value={name} onChangeText={setName} style={styles.input} />
          <Text style={styles.label}>E-MAIL</Text>
          <TextInput value={email} onChangeText={setEmail} keyboardType="email-address" style={styles.input} />
          <Text style={styles.label}>PREFERÊNCIA</Text>
          <View style={styles.tags}><Text style={styles.tag}>Naked</Text><Text style={styles.tag}>Vermelho</Text></View>
          <Button size="lg" onPress={() => Alert.alert("Perfil atualizado", "Os dados foram salvos com sucesso.")} className="bg-[#d71920] rounded-2xl h-14 mt-5">
            <ButtonText className="text-white font-black">SALVAR PERFIL</ButtonText>
          </Button>
        </View>

        <View style={styles.stats}>
          <View style={styles.stat}><Text style={styles.statNumber}>3</Text><Text style={styles.statLabel}>Favoritas</Text></View>
          <View style={styles.stat}><Text style={styles.statNumber}>2</Text><Text style={styles.statLabel}>Cotações</Text></View>
          <View style={styles.stat}><Text style={styles.statNumber}>1</Text><Text style={styles.statLabel}>Test-drive</Text></View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#f4f4f2" }, scroll: { padding: 20, paddingTop: 56, paddingBottom: 40 },
  profileHead: { alignItems: "center", marginBottom: 20 }, avatar: { width: 92, height: 92, borderRadius: 46, backgroundColor: "#171717", borderWidth: 4, borderColor: "#d71920", alignItems: "center", justifyContent: "center" }, avatarText: { color: "white", fontSize: 38, fontWeight: "900" }, name: { color: "#171717", fontSize: 24, fontWeight: "900", marginTop: 12 }, member: { color: "#777", marginTop: 4, fontWeight: "700" },
  card: { backgroundColor: "white", borderRadius: 22, padding: 18 }, title: { color: "#171717", fontSize: 18, fontWeight: "900", marginBottom: 16 }, label: { color: "#777", fontSize: 10, fontWeight: "900", letterSpacing: 1, marginBottom: 6, marginTop: 8 }, input: { height: 52, borderRadius: 14, backgroundColor: "#f4f4f2", paddingHorizontal: 14, color: "#171717" }, tags: { flexDirection: "row", gap: 8 }, tag: { color: "#d71920", backgroundColor: "#ffe7e8", borderRadius: 14, paddingHorizontal: 12, paddingVertical: 8, overflow: "hidden", fontWeight: "900" },
  stats: { flexDirection: "row", backgroundColor: "#171717", borderRadius: 22, marginTop: 16, paddingVertical: 16 }, stat: { flex: 1, alignItems: "center", borderRightWidth: 1, borderRightColor: "#444" }, statNumber: { color: "white", fontSize: 22, fontWeight: "900" }, statLabel: { color: "#bbb", fontSize: 11, marginTop: 3 },
});