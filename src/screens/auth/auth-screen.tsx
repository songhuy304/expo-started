import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { BottomSheet, Separator } from "heroui-native";
import { StyleSheet, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

import { Button } from "@/components/ui/button";
import { Typography } from "@/components/ui/typography";

import { Google } from "@iconpik/react-native";
import { SymbolView } from "expo-symbols";
import { useState } from "react";
import { LoginSheetContent } from "./components/login-sheet-content";
import { RegisterSheetContent } from "./components/register-sheet-content";

export function AuthScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();
  const [drawerState, setDrawerState] = useState<{
    open: boolean;
    mode: "login" | "register";
  } | null>(null);

  return (
    <View className="flex-1 bg-surface">
      <View className="relative flex-1 justify-between overflow-hidden px-7 pb-14" style={{ paddingTop: insets.top }}>
        <View className="absolute inset-0">
          <Image
            source={require("../../../assets/images/assets/background-login.png")}
            style={StyleSheet.absoluteFill}
            contentFit="cover"
          />

          <View className="absolute inset-0 bg-black/40" />
        </View>

        <View className="flex-1 items-center justify-center gap-3">
          <Image
            source={require("../../../assets/images/icon.svg")}
            contentFit="contain"
            style={{ width: 72, height: 66 }}
          />
          <Typography variant="display" align="center" className="text-white">
            Squicky
          </Typography>
        </View>
      </View>

      <View className="-mt-7 gap-3 rounded-t-4xl bg-surface px-6 pt-7" style={{ paddingBottom: insets.bottom + 20 }}>
        <View className="mb-3 gap-1">
          <Typography variant="h2">Get started</Typography>
          <Typography tone="muted">Log in or create an account to continue.</Typography>
        </View>
        <Button variant="primary" size="md" onPress={() => setDrawerState({ open: true, mode: "login" })}>
          <Button.Label className="font-semibold">Log in</Button.Label>
        </Button>
        <Button variant="outline" size="md" onPress={() => setDrawerState({ open: true, mode: "register" })}>
          <Button.Label className="font-semibold">Sign up</Button.Label>
        </Button>
        <View className="my-2 flex-row items-center gap-4">
          <Separator className="flex-1" />
          <Typography variant="small" tone="muted">
            or continue with
          </Typography>
          <Separator className="flex-1" />
        </View>

        <View className="flex-row gap-3">
          <Button variant="outline" size="sm" className="flex-1">
            <Google variant="mono" size={18} />
            <Button.Label className="font-semibold">Google</Button.Label>
          </Button>

          <Button variant="outline" size="sm" className="flex-1">
            <SymbolView name="applelogo" size={18} />
            <Button.Label className="font-semibold">Apple</Button.Label>
          </Button>
        </View>
      </View>

      <BottomSheet
        isOpen={drawerState?.open}
        onOpenChange={(open) => setDrawerState({ open, mode: drawerState?.mode || "login" })}
      >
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
            {drawerState?.mode === "login" && <LoginSheetContent />}
            {drawerState?.mode === "register" && <RegisterSheetContent />}
          </BottomSheet.Content>
        </BottomSheet.Portal>
      </BottomSheet>
    </View>
  );
}
