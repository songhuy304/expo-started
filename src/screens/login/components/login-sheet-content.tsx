import { BottomSheetScrollView } from "@gorhom/bottom-sheet";
import { Link } from "expo-router";
import { SymbolView } from "expo-symbols";
import { BottomSheet, Separator, useBottomSheet } from "heroui-native";
import { View } from "react-native";

import { Button } from "@/components/ui/button";
import { Typography } from "@/components/ui/typography";

import { Google } from "@iconpik/react-native";
import { LoginForm } from "./login-form";

export function LoginSheetContent() {
  const { onOpenChange } = useBottomSheet();

  return (
    <BottomSheetScrollView
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      contentContainerClassName="px-2 pb-8 pt-2"
    >
      <View className="mb-8 h-11 flex-row items-center justify-center">
        <Button
          isIconOnly
          variant="secondary"
          accessibilityLabel="Close login"
          className="absolute left-0 size-11 items-center justify-center rounded-full"
          onPress={() => onOpenChange(false)}
        >
          <SymbolView
            name={{ ios: "chevron.left", android: "chevron_left", web: "chevron_left" }}
            size={18}
            tintColor="#111111"
          />
        </Button>
        <BottomSheet.Title className="text-base font-semibold">Log in</BottomSheet.Title>
      </View>

      <Typography variant="h1" className="mb-8">
        Log in to your account
      </Typography>

      <LoginForm />

      <View className="my-7 flex-row items-center gap-4">
        <Separator className="flex-1" />
        <Typography variant="small" tone="muted">
          or
        </Typography>
        <Separator className="flex-1" />
      </View>

      <View className="gap-3">
        <Button variant="outline" size="lg" className="h-14 rounded-full">
          <Google variant="mono" size={18} />
          <Button.Label className="font-semibold">Continue with Google</Button.Label>
        </Button>

        <Button variant="outline" size="lg" className="h-14 rounded-full">
          <SymbolView name="applelogo" size={18} tintColor="#111111" />
          <Button.Label className="font-semibold">Continue with Apple</Button.Label>
        </Button>
      </View>

      <Link href="/register" className="mt-8 self-center">
        <Typography variant="small" tone="muted">
          Don&apos;t have an account? <Typography variant="smallBold">Sign up</Typography>
        </Typography>
      </Link>
    </BottomSheetScrollView>
  );
}
