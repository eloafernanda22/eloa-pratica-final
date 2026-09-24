import { Box } from "@/components/ui/box";
import { Button, ButtonText } from "@/components/ui/button";
import { Divider } from "@/components/ui/divider";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { Center } from "@/components/ui/center";
import { useLocalSearchParams, useRouter } from "expo-router";

export default function Details() {
  const router = useRouter();
  const { name } = useLocalSearchParams();

  return (
    <Box className="flex-1 bg-[#07142f] px-6 pt-16">
      <Center>
        <Box className="w-20 h-20 rounded-full bg-white border-4 border-[#c9a227] items-center justify-center">
          <Text className="text-[#07142f] text-2xl font-black">RM</Text>
        </Box>

        <Text className="mt-5 text-[#c9a227] text-xs font-black tracking-[4px] uppercase">
          Detalhes
        </Text>

        <Text size="2xl" className="mt-2 text-white font-black text-center">
          Tela de Detalhes
        </Text>

        <Divider className="w-24 bg-[#c9a227] h-1 rounded-full my-6" />

        <Box className="w-full bg-white rounded-3xl p-6 shadow-2xl">
          <Text className="text-[#07142f] text-sm font-bold uppercase tracking-wider">
            Parâmetro recebido
          </Text>
          <Text className="mt-3 text-[#c9a227] text-3xl font-black">
            {name ? name : "Sem parâmetro"}
          </Text>
          <Text className="mt-3 text-slate-500 leading-6">
            Este valor foi enviado pela página inicial usando o Expo Router.
          </Text>
        </Box>

        <VStack space="md" className="w-full mt-8">
          <Button
            size="lg"
            onPress={() => router.back()}
            className="bg-[#c9a227] rounded-2xl h-16"
          >
            <ButtonText className="text-[#07142f] font-black uppercase">
              Voltar
            </ButtonText>
          </Button>
        </VStack>

        <Text className="mt-10 text-white/50 text-xs font-bold tracking-[3px]">
          HALA MADRID
        </Text>
      </Center>
    </Box>
  );
}
