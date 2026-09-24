import { Box } from "@/components/ui/box";
import { Divider } from "@/components/ui/divider";
import { Button, ButtonText } from "@/components/ui/button";
import { Heading } from "@/components/ui/heading";
import { Text } from "@/components/ui/text";
import { VStack } from "@/components/ui/vstack";
import { Link, useRouter } from "expo-router";
import { Center } from "@/components/ui/center";

export default function Home() {
  const router = useRouter();

  return (
    <Box className="flex-1 bg-[#07142f]">
      <Box className="bg-white rounded-b-[40px] px-6 pt-16 pb-10 shadow-2xl">
        <Center>
          <Box className="w-24 h-24 rounded-full bg-[#07142f] border-4 border-[#c9a227] items-center justify-center shadow-lg">
            <Text className="text-[#c9a227] text-3xl font-black">RM</Text>
          </Box>
          <Text className="mt-4 text-[#c9a227] text-xs font-black tracking-[4px]">
            HALA MADRID
          </Text>
          <Heading size="2xl" className="mt-2 text-[#07142f] text-center font-black">
            Página Inicial
          </Heading>
          <Text size="md" className="mt-3 text-slate-500 text-center leading-6">
            Uma navegação com identidade clássica, elegante e inspirada nas cores do Real Madrid.
          </Text>
        </Center>
      </Box>

      <VStack space="md" className="px-6 pt-8">
        <Text className="text-white text-sm font-bold tracking-widest uppercase">
          Navegação
        </Text>

        <Link href="/details" asChild>
          <Button size="lg" className="bg-white rounded-2xl h-16 shadow-lg">
            <ButtonText className="text-[#07142f] font-black uppercase">
              Ir com o link
            </ButtonText>
          </Button>
        </Link>

        <Button
          size="lg"
          onPress={() => router.push("/details")}
          className="bg-[#c9a227] rounded-2xl h-16 shadow-lg"
        >
          <ButtonText className="text-[#07142f] font-black uppercase">
            Ir com Router.push
          </ButtonText>
        </Button>

        <Center className="py-1">
          <Divider className="w-20 bg-[#c9a227] h-1 rounded-full" />
        </Center>

        <Button
          size="lg"
          variant="outline"
          onPress={() =>
            router.push({
              pathname: "/details",
              params: { name: "2º INFO" },
            })
          }
          className="border-2 border-white rounded-2xl h-16"
        >
          <ButtonText className="text-white font-black uppercase">
            Enviar parâmetro
          </ButtonText>
        </Button>
      </VStack>

      <Box className="absolute bottom-5 left-0 right-0 items-center">
        <Text className="text-white/50 text-xs font-bold tracking-[3px]">
          REAL MADRID • 1902
        </Text>
      </Box>
    </Box>
  );
}
