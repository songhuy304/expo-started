import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { BottomSheet } from "heroui-native";
import { View } from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import { Typography } from "@/components/ui/typography";
import { Button } from "@/components/ui/button";

import { LoginSheetContent } from "./components/login-sheet-content";

const AUTH_HERO_IMAGE = "https://images.unsplash.com/photo-1542816417-0983c9c9ad53?auto=format&fit=crop&w=1600&q=80";

export function LoginScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View className="flex-1 bg-black">
      <Image source={AUTH_HERO_IMAGE} contentFit="cover" className="absolute inset-0" />

      <View className="flex-1 px-6" style={{ paddingTop: insets.top + 8 }}>
        <View className="flex-1 items-center justify-center px-4">
          <Typography variant="h2" align="center" className="text-accent-foreground uppercase">
            welcome to my app
          </Typography>
        </View>
      </View>

      <BottomSheet>
        <View className="rounded-t-[36px] bg-background">
          <SafeAreaView edges={["bottom"]}>
            <View className="gap-3 px-6 pt-8 pb-4">
              <BottomSheet.Trigger asChild>
                <Button variant="primary" size="lg" className="rounded-full">
                  <Button.Label className="font-semibold">Log in</Button.Label>
                </Button>
              </BottomSheet.Trigger>

              <Button variant="outline" size="lg" className="rounded-full" onPress={() => router.push("/register")}>
                <Button.Label className="font-semibold text-black">Sign up</Button.Label>
              </Button>
            </View>
          </SafeAreaView>
        </View>

        <BottomSheet.Portal>
          <BottomSheet.Overlay />
          <BottomSheet.Content
            snapPoints={["90%"]}
            enableOverDrag={false}
            enableDynamicSizing={false}
            keyboardBehavior="extend"
            contentContainerClassName="h-full"
            backgroundClassName="rounded-t-[36px]"
          >
            <LoginSheetContent />
          </BottomSheet.Content>
        </BottomSheet.Portal>
      </BottomSheet>
    </View>
  );
}
