import React, { useState } from "react";
import {
  Alert,
  StyleSheet,
  Text,
  TextInput,
  View,
  ScrollView,
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";

import {
  Button,
  ButtonText,
} from "@/components/ui/button";

export default function Assync() {
  const router = useRouter();

  const [apiUrl, setApiUrl] = useState("");
  const [apiKey, setApiKey] = useState("");
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  const getData = async () => {
    const url = apiUrl.trim();

    if (!url) {
      Alert.alert("API Palmeiras", "Cole a URL da API no campo correspondente.");
      return;
    }

    try {
      setLoading(true);

      const headers = { Accept: "application/json" };

      if (apiKey.trim()) {
        headers["x-apisports-key"] = apiKey.trim();
        headers["x-api-key"] = apiKey.trim();
        headers.Authorization = `Bearer ${apiKey.trim()}`;
      }

      const response = await fetch(url, { method: "GET", headers });
      const result = await response.json();

      if (!response.ok) {
        Alert.alert("Erro da API", JSON.stringify(result.errors || result));
        return;
      }

      const responseData = Array.isArray(result)
        ? result
        : Array.isArray(result.response)
          ? result.response
          : [result];

      setData(responseData);

      if (responseData.length === 0) {
        Alert.alert("API Palmeiras", "Nenhum dado foi encontrado.");
      }
    } catch (error) {
      console.log("ERRO DA API:", error);
      Alert.alert("Erro", "Não foi possível conectar à API.");
    } finally {
      setLoading(false);
    }
  };

  const clearData = () => {
    setData([]);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.logo}>SEP</Text>
        <Text style={styles.subtitulo}>PALMEIRAS</Text>
        <Text style={styles.titulo}>CONSUMO DE API</Text>
        <Text style={styles.descricao}>
          Adicione a URL e a chave para carregar dados
        </Text>
      </View>

      <View style={styles.formulario}>
        <Text style={styles.label}>URL DA API</Text>
        <TextInput
          value={apiUrl}
          onChangeText={setApiUrl}
          style={styles.input}
          placeholder="https://exemplo.com/api"
          placeholderTextColor="#94a3b8"
          autoCapitalize="none"
          keyboardType="url"
        />

        <Text style={styles.label}>CHAVE DA API</Text>
        <TextInput
          value={apiKey}
          onChangeText={setApiKey}
          style={styles.input}
          placeholder="Cole aqui sua chave"
          placeholderTextColor="#94a3b8"
          autoCapitalize="none"
          secureTextEntry
        />
      </View>

      <View style={styles.conteudo}>
        <Text style={styles.tituloLista}>RESPOSTA ({data.length})</Text>

        <ScrollView
          style={styles.lista}
          contentContainerStyle={styles.listaConteudo}
          showsVerticalScrollIndicator
        >
          {data.map((item, index) => (
            <View key={index} style={styles.jogo}>
              <Text style={styles.status}>
                {JSON.stringify(item, null, 2)}
              </Text>
            </View>
          ))}

          {data.length === 0 && !loading && (
            <Text style={styles.mensagem}>
              Configure a API e clique em solicitar dados.
            </Text>
          )}

          {loading && (
            <ActivityIndicator
              size="large"
              color="#f5c518"
              style={{ marginTop: 20 }}
            />
          )}
        </ScrollView>

        <Button
          size="lg"
          onPress={getData}
          disabled={loading}
          className="bg-[#f5c518] rounded-xl h-14 mb-3"
        >
          <ButtonText className="text-[#071b12] font-black">
            {loading ? "CARREGANDO..." : "SOLICITAR DADOS"}
          </ButtonText>
        </Button>

        <Button
          size="lg"
          variant="outline"
          onPress={clearData}
          className="border-[#f7f7f2] rounded-xl h-14 mb-3"
        >
          <ButtonText className="text-white font-bold">LIMPAR</ButtonText>
        </Button>

        <Button
          size="lg"
          variant="outline"
          onPress={() => router.replace("/home")}
          className="border-[#f5c518] rounded-xl h-14"
        >
          <ButtonText className="text-white font-bold">
            VOLTAR À PÁGINA INICIAL
          </ButtonText>
        </Button>
      </View>

      <Text style={styles.rodape}>PALMEIRAS • AVANTI PALESTRA</Text>
    </View>
  );
}

// ESTILIZAÇÃO

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#071b12",
    paddingHorizontal: 20,
    paddingTop: 55,
    paddingBottom: 15,
  },

  header: {
    alignItems: "center",
    marginBottom: 20,
  },

  logo: {
    width: 75,
    height: 75,
    borderRadius: 38,
    borderWidth: 3,
    borderColor: "#f5c518",
    backgroundColor: "#006437",
    color: "#ffffff",
    textAlign: "center",
    textAlignVertical: "center",
    lineHeight: 69,
    fontSize: 24,
    fontWeight: "900",
    marginBottom: 10,
  },

  subtitulo: {
    color: "#f5c518",
    fontSize: 11,
    fontWeight: "900",
    letterSpacing: 4,
  },

  titulo: {
    color: "white",
    fontSize: 25,
    fontWeight: "900",
    marginTop: 10,
  },

  descricao: {
    color: "#d4d4d4",
    marginTop: 8,
    fontWeight: "bold",
  },

  formulario: {
    marginBottom: 20,
  },

  label: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "bold",
    marginBottom: 8,
  },

  input: {
    backgroundColor: "#0d2a1c",
    color: "#ffffff",
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#f5c518",
  },

  conteudo: {
    flex: 1,
    minHeight: 0,
  },

  tituloLista: {
    color: "#f5c518",
    fontWeight: "900",
    fontSize: 16,
    letterSpacing: 3,
    marginBottom: 12,
  },

  lista: {
    flex: 1,
    minHeight: 0,
    marginBottom: 15,
  },

  listaConteudo: {
    paddingBottom: 15,
    flexGrow: 1,
  },

  jogo: {
    width: "100%",
    backgroundColor: "#f7f7f2",
    padding: 14,
    marginBottom: 8,
    borderRadius: 16,
    alignItems: "center",
    borderLeftWidth: 5,
    borderLeftColor: "#f5c518",
  },

  status: {
    color: "#071b12",
    fontSize: 12,
    lineHeight: 18,
    fontWeight: "600",
  },

  mensagem: {
    color: "white",
    textAlign: "center",
    marginTop: 30,
    fontSize: 14,
  },

  rodape: {
    color: "#ffffff80",
    textAlign: "center",
    fontSize: 11,
    fontWeight: "bold",
    letterSpacing: 3,
    marginTop: 12,
  },
});
