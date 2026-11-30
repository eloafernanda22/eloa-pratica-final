import React, { useEffect, useMemo, useState } from "react";
import {
  ActivityIndicator,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import { useRouter } from "expo-router";
import { Button, ButtonText } from "@/components/ui/button";

const COLORS = [
  { name: "Vermelho", value: "#d71920" },
  { name: "Preto", value: "#171717" },
  { name: "Prata", value: "#c5cbd3" },
  { name: "Azul", value: "#164c9b" },
];

const FALLBACK_MOTORCYCLES = [
  { id: 1, name: "CG 160 Start", category: "Street", price: 14640, image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=900&q=80" },
  { id: 2, name: "Titan 160", category: "Street", price: 18200, image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=900&q=80" },
  { id: 3, name: "CB 300F Twister", category: "Naked", price: 24880, image: "https://images.unsplash.com/photo-1558981359-219d6364c9c8?auto=format&fit=crop&w=900&q=80" },
  { id: 4, name: "XRE 300", category: "Trail", price: 28640, image: "https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=900&q=80" },
  { id: 5, name: "CB 500 Hornet", category: "Naked", price: 39990, image: "https://images.unsplash.com/photo-1558980664-10ea292b1c9e?auto=format&fit=crop&w=900&q=80" },
  { id: 6, name: "Africa Twin", category: "Adventure", price: 118900, image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=900&q=80" },
];

const money = (value) =>
  value.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export default function Home() {
  const router = useRouter();
  const [motorcycles, setMotorcycles] = useState(FALLBACK_MOTORCYCLES);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("Todas");
  const [selectedColor, setSelectedColor] = useState(COLORS[0]);
  const [favoriteId, setFavoriteId] = useState(null);
  const [savedCount, setSavedCount] = useState(0);

  useEffect(() => {
    const loadMotorcycles = async () => {
      try {
        const response = await fetch(
          "https://vpic.nhtsa.dot.gov/api/vehicles/GetModelsForMakeYear/make/Honda/modelyear/2026/vehicleType/motorcycle?format=json"
        );
        const json = await response.json();
        if (response.ok && Array.isArray(json.Results) && json.Results.length) {
          const mapped = json.Results.slice(0, 12).map((item, index) => {
            const fallback = FALLBACK_MOTORCYCLES[index % FALLBACK_MOTORCYCLES.length];
            return {
              ...fallback,
              id: index + 1,
              name: item.Model_Name || fallback.name,
              apiModel: true,
            };
          });
          setMotorcycles(mapped);
        }
      } catch (error) {
        console.log("Usando catálogo local:", error);
      } finally {
        setLoading(false);
      }
    };
    loadMotorcycles();
  }, []);

  const categories = ["Todas", ...new Set(motorcycles.map((item) => item.category))];
  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    return motorcycles.filter((item) => {
      const matchesTerm = !term || item.name.toLowerCase().includes(term);
      const matchesCategory = category === "Todas" || item.category === category;
      return matchesTerm && matchesCategory;
    });
  }, [motorcycles, search, category]);

  const openDetails = (bike) => {
    router.push({
      pathname: "/details",
      params: { name: bike.name, price: String(bike.price), category: bike.category, color: selectedColor.name },
    });
  };

  const toggleFavorite = (id) => {
    setFavoriteId((current) => (current === id ? null : id));
    setSavedCount((count) => (favoriteId === id ? Math.max(0, count - 1) : count + 1));
  };

  return (
    <View style={styles.page}>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={styles.header}>
          <View>
            <Text style={styles.eyebrow}>HONDA • CONCESSIONÁRIA</Text>
            <Text style={styles.headerTitle}>Encontre sua moto</Text>
          </View>
          <Pressable style={styles.profileButton} onPress={() => router.push("/profile")}>
            <Text style={styles.profileAvatar}>A</Text>
            {savedCount > 0 && <View style={styles.badge}><Text style={styles.badgeText}>{savedCount}</Text></View>}
          </Pressable>
        </View>

        <View style={styles.searchBox}>
          <Text style={styles.searchIcon}>⌕</Text>
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Buscar modelo"
            placeholderTextColor="#8d8d8d"
            style={styles.searchInput}
          />
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categories}>
          {categories.map((item) => (
            <Pressable key={item} onPress={() => setCategory(item)} style={[styles.category, category === item && styles.categoryActive]}>
              <Text style={[styles.categoryText, category === item && styles.categoryTextActive]}>{item}</Text>
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.sectionHead}>
          <Text style={styles.sectionTitle}>Destaques</Text>
          {loading ? <ActivityIndicator color="#d71920" /> : <Text style={styles.resultCount}>{filtered.length} modelos</Text>}
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.cardsRow}>
          {filtered.map((bike) => (
            <Pressable key={bike.id} style={styles.card} onPress={() => openDetails(bike)}>
              <Image source={{ uri: bike.image }} style={styles.cardImage} />
              <View style={styles.cardOverlay} />
              <Pressable style={styles.heart} onPress={() => toggleFavorite(bike.id)}>
                <Text style={styles.heartText}>{favoriteId === bike.id ? "♥" : "♡"}</Text>
              </Pressable>
              <View style={styles.cardInfo}>
                <Text style={styles.categoryLabel}>{bike.category}</Text>
                <Text style={styles.bikeName}>{bike.name}</Text>
                <Text style={styles.bikePrice}>A partir de {money(bike.price)}</Text>
              </View>
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.sectionHead}>
          <Text style={styles.sectionTitle}>Personalize</Text>
        </View>
        <View style={styles.colorRow}>
          {COLORS.map((color) => (
            <Pressable key={color.name} onPress={() => setSelectedColor(color)} style={styles.colorOption}>
              <View style={[styles.colorCircle, { backgroundColor: color.value }, selectedColor.name === color.name && styles.colorSelected]} />
              <Text style={[styles.colorName, selectedColor.name === color.name && styles.colorNameSelected]}>{color.name}</Text>
            </Pressable>
          ))}
        </View>

        <View style={styles.sectionHead}>
          <Text style={styles.sectionTitle}>Tabela de preços</Text>
        </View>
        <View style={styles.table}>
          <View style={[styles.tableRow, styles.tableHeader]}>
            <Text style={[styles.tableCell, styles.tableModel]}>Modelo</Text>
            <Text style={[styles.tableCell, styles.tablePrice]}>Preço</Text>
          </View>
          {motorcycles.slice(0, 6).map((bike) => (
            <Pressable key={`table-${bike.id}`} style={styles.tableRow} onPress={() => openDetails(bike)}>
              <Text style={[styles.tableCell, styles.tableModel]} numberOfLines={1}>{bike.name}</Text>
              <Text style={[styles.tableCell, styles.tablePrice]}>{money(bike.price)}</Text>
            </Pressable>
          ))}
        </View>

        <Button size="lg" onPress={() => filtered[0] && openDetails(filtered[0])} className="bg-[#d71920] rounded-2xl h-14 mt-6">
          <ButtonText className="text-white font-black">QUERO UMA COTAÇÃO</ButtonText>
        </Button>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#f4f4f2" },
  scroll: { paddingHorizontal: 20, paddingTop: 56, paddingBottom: 40 },
  header: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 22 },
  eyebrow: { color: "#d71920", fontSize: 11, fontWeight: "900", letterSpacing: 2 },
  headerTitle: { color: "#171717", fontSize: 29, fontWeight: "900", marginTop: 4 },
  profileButton: { width: 48, height: 48, borderRadius: 24, backgroundColor: "#171717", alignItems: "center", justifyContent: "center" },
  profileAvatar: { color: "white", fontSize: 18, fontWeight: "900" },
  badge: { position: "absolute", right: -4, top: -4, width: 18, height: 18, borderRadius: 9, backgroundColor: "#d71920", alignItems: "center", justifyContent: "center" },
  badgeText: { color: "white", fontSize: 10, fontWeight: "900" },
  searchBox: { height: 54, borderRadius: 16, backgroundColor: "white", flexDirection: "row", alignItems: "center", paddingHorizontal: 15, borderWidth: 1, borderColor: "#e5e5e5" },
  searchIcon: { fontSize: 22, color: "#d71920", marginRight: 8 },
  searchInput: { flex: 1, color: "#171717", fontSize: 15 },
  categories: { gap: 8, paddingTop: 16, paddingBottom: 8 },
  category: { height: 38, borderRadius: 19, paddingHorizontal: 16, backgroundColor: "#e9e9e6", alignItems: "center", justifyContent: "center" },
  categoryActive: { backgroundColor: "#d71920" },
  categoryText: { color: "#555", fontWeight: "800" },
  categoryTextActive: { color: "white" },
  sectionHead: { marginTop: 20, marginBottom: 12, flexDirection: "row", justifyContent: "space-between", alignItems: "center" },
  sectionTitle: { color: "#171717", fontSize: 20, fontWeight: "900" },
  resultCount: { color: "#777", fontSize: 12, fontWeight: "700" },
  cardsRow: { gap: 14, paddingRight: 20 },
  card: { width: 260, height: 310, borderRadius: 24, overflow: "hidden", backgroundColor: "#ddd" },
  cardImage: { width: "100%", height: "100%" },
  cardOverlay: { ...StyleSheet.absoluteFillObject, backgroundColor: "rgba(0,0,0,0.28)" },
  heart: { position: "absolute", right: 14, top: 14, width: 42, height: 42, borderRadius: 21, backgroundColor: "rgba(255,255,255,.92)", alignItems: "center", justifyContent: "center" },
  heartText: { color: "#d71920", fontSize: 24, fontWeight: "900" },
  cardInfo: { position: "absolute", left: 18, right: 18, bottom: 18 },
  categoryLabel: { color: "#fff", fontSize: 11, fontWeight: "900", letterSpacing: 2, textTransform: "uppercase" },
  bikeName: { color: "white", fontSize: 24, fontWeight: "900", marginTop: 4 },
  bikePrice: { color: "white", marginTop: 6, fontWeight: "700" },
  colorRow: { flexDirection: "row", justifyContent: "space-between", backgroundColor: "white", borderRadius: 18, padding: 12 },
  colorOption: { alignItems: "center", flex: 1 },
  colorCircle: { width: 42, height: 42, borderRadius: 21, borderWidth: 3, borderColor: "white" },
  colorSelected: { borderColor: "#d71920", shadowColor: "#d71920", shadowOpacity: .35, shadowRadius: 5, elevation: 4 },
  colorName: { color: "#777", fontSize: 11, fontWeight: "700", marginTop: 6 },
  colorNameSelected: { color: "#171717" },
  table: { backgroundColor: "white", borderRadius: 18, overflow: "hidden", borderWidth: 1, borderColor: "#e9e9e6" },
  tableRow: { minHeight: 48, flexDirection: "row", alignItems: "center", borderBottomWidth: 1, borderBottomColor: "#eeeeea" },
  tableHeader: { backgroundColor: "#171717", borderBottomWidth: 0 },
  tableCell: { color: "#242424", fontSize: 13, paddingHorizontal: 14 },
  tableModel: { flex: 1.3, fontWeight: "800" },
  tablePrice: { flex: 1, textAlign: "right", fontWeight: "900" },
});
