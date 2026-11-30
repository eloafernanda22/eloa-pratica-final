import React from "react";
import { ScrollView } from "react-native";

import { Box } from "@/components/ui/box";
import { Button, ButtonText } from "@/components/ui/button";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { useRouter } from "expo-router";
import { Center } from "@/components/ui/center";

export default function LayoutPage() {
  const router = useRouter();

  return (
    <Box className="flex-1 bg-[#071b12]">
      <ScrollView
        contentContainerStyle={{ padding: 24, paddingBottom: 40 }}
        style={{ flex: 1 }}
      >
        <Center>
          <Box className="w-24 h-24 rounded-full bg-[#006437] border-4 border-[#f5c518] items-center justify-center">
            <Text className="text-white text-xl font-black italic">SEP</Text>
          </Box>
        </Center>

        <Heading size="2xl" className="mt-5 text-[#f5c518] text-center font-black uppercase">
          Ídolos e Conquistas
        </Heading>

        <Text className="mt-3 text-white text-center leading-6">
          Conheça nomes e títulos que fizeram a história do Verdão.
        </Text>

        <VStack space="md" className="mt-8">
          <Box className="bg-[#f7f7f2] rounded-2xl p-5 border-l-4 border-[#f5c518]">
            <Text className="text-[#071b12] font-black">DUDU</Text>
            <Text className="mt-2 text-slate-600">
              Um dos maiores ídolos da era recente, marcado por títulos, raça e identificação com o clube.
            </Text>
          </Box>

          <Box className="bg-[#f7f7f2] rounded-2xl p-5 border-l-4 border-[#f5c518]">
            <Text className="text-[#071b12] font-black">ADEMIR DA GUIA</Text>
            <Text className="mt-2 text-slate-600">
              O Divino recebeu esse apelido por sua elegância e inteligência dentro de campo.
            </Text>
          </Box>

          <Box className="bg-[#f7f7f2] rounded-2xl p-5 border-l-4 border-[#f5c518]">
            <Text className="text-[#071b12] font-black">CONQUISTAS INTERNACIONAIS</Text>
            <Text className="mt-2 text-slate-600">
              O Palmeiras conquistou Libertadores, Copa Rio e outras importantes competições.
            </Text>
          </Box>

          <Button
            size="lg"
            onPress={() => router.back()}
            className="bg-[#f5c518] rounded-2xl h-16 mt-4"
          >
            <ButtonText className="text-[#071b12] font-black uppercase">
              Voltar
            </ButtonText>
          </Button>
        </VStack>
      </ScrollView>
    </Box>
  );
}
