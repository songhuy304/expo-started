import { BottomSheetScrollView } from "@gorhom/bottom-sheet";
import { Image } from "expo-image";
import { Link, useRouter } from "expo-router";
import { SymbolView } from "expo-symbols";
import {
  BottomSheet,
  Button,
  Separator,
  useBottomSheet,
  useBottomSheetAwareHandlers,
} from "heroui-native";
import { Pressable, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Svg, { Path } from "react-native-svg";
import { z } from "zod";

import { Typography } from "@/components/ui/typography";
import { useAppForm } from "@/hooks/form/use-app-form";

const AUTH_HERO_IMAGE = "https://images.unsplash.com/photo-1542816417-0983c9c9ad53?auto=format&fit=crop&w=1600&q=80";

const loginSchema = z.object({
  email: z.email("Enter a valid email address"),
});

function GoogleIcon() {
  return (
    <Svg width={18} height={18} viewBox="0 0 18 18">
      <Path
        d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844a4.14 4.14 0 0 1-1.796 2.716v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615Z"
        fill="#4285F4"
      />
      <Path
        d="M9 18c2.43 0 4.467-.806 5.956-2.18l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 0 0 9 18Z"
        fill="#34A853"
      />
      <Path
        d="M3.964 10.71A5.41 5.41 0 0 1 3.682 9c0-.593.102-1.17.282-1.71V4.958H.957A8.996 8.996 0 0 0 0 9c0 1.452.348 2.827.957 4.042l3.007-2.332Z"
        fill="#FBBC05"
      />
      <Path
        d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0A8.997 8.997 0 0 0 .957 4.958L3.964 7.29C4.672 5.163 6.656 3.58 9 3.58Z"
        fill="#EA4335"
      />
    </Svg>
  );
}

function LoginSheetContent() {
  const { onOpenChange } = useBottomSheet();
  const { onFocus, onBlur } = useBottomSheetAwareHandlers();

  const form = useAppForm({
    defaultValues: {
      email: "",
    },
    validators: {
      onSubmit: loginSchema,
      onChange: loginSchema,
    },
    onSubmit: async () => {
      // Auth API will be wired here.
    },
  });

  return (
    <BottomSheetScrollView
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      contentContainerClassName="px-2 pb-8 pt-2"
    >
      <View className="mb-8 h-11 flex-row items-center justify-center">
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Close login"
          className="absolute left-0 size-11 items-center justify-center rounded-full bg-neutral-100"
          onPress={() => onOpenChange(false)}
        >
          <SymbolView
            name={{ ios: "chevron.left", android: "chevron_left", web: "chevron_left" }}
            size={18}
            tintColor="#111111"
          />
        </Pressable>
        <BottomSheet.Title className="text-base font-semibold">Log in</BottomSheet.Title>
      </View>

      <Typography variant="h1" className="mb-8">
        Log in to your account
      </Typography>

      <form.AppForm>
        <View className="gap-6">
          <form.AppField name="email">
            {(field) => (
              <field.TextField
                label="Email address"
                placeholder="alexsmith.mobbin@gmail.com"
                autoCapitalize="none"
                autoComplete="email"
                autoCorrect={false}
                keyboardType="email-address"
                textContentType="emailAddress"
                containerClassName="rounded-xl border border-neutral-200"
                onFocus={onFocus}
                onBlur={onBlur}
              />
            )}
          </form.AppField>

          <form.FormError />

          <form.Subscribe selector={(state) => [state.canSubmit, state.isSubmitting] as const}>
            {([canSubmit, isSubmitting]) => (
              <Button
                variant="primary"
                size="lg"
                className="h-14 rounded-full bg-black"
                isDisabled={!canSubmit || isSubmitting}
                onPress={() => void form.handleSubmit()}
              >
                <Button.Label className="text-base font-semibold text-white">
                  {isSubmitting ? "Continuing..." : "Continue"}
                </Button.Label>
              </Button>
            )}
          </form.Subscribe>
        </View>
      </form.AppForm>

      <View className="my-7 flex-row items-center gap-4">
        <Separator className="flex-1" />
        <Typography variant="small" tone="muted">
          or
        </Typography>
        <Separator className="flex-1" />
      </View>

      <View className="gap-3">
        <Button variant="outline" size="lg" className="h-14 rounded-full">
          <View className="flex-row items-center gap-2.5">
            <GoogleIcon />
            <Button.Label className="text-base font-semibold text-black">Continue with Google</Button.Label>
          </View>
        </Button>

        <Button variant="outline" size="lg" className="h-14 rounded-full">
          <View className="flex-row items-center gap-2.5">
            <SymbolView name="applelogo" size={18} tintColor="#111111" />
            <Button.Label className="text-base font-semibold text-black">Continue with Apple</Button.Label>
          </View>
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

export function LoginScreen() {
  const insets = useSafeAreaInsets();
  const router = useRouter();

  return (
    <View className="flex-1 bg-black">
      <Image source={AUTH_HERO_IMAGE} contentFit="cover" className="absolute inset-0" />

      <View className="flex-1 px-6" style={{ paddingTop: insets.top + 8 }}>
        <Typography className="text-lg font-medium tracking-wide text-white">masjid</Typography>

        <View className="flex-1 items-center justify-center px-4">
          <Typography variant="h1" align="center" className="text-[40px] leading-tight font-bold tracking-tight text-white uppercase">
            Masjid Events Community
          </Typography>
        </View>
      </View>

      <BottomSheet>
        <View className="rounded-t-[36px] bg-white px-6 pt-8" style={{ paddingBottom: insets.bottom + 16 }}>
          <View className="gap-3">
            <BottomSheet.Trigger asChild>
              <Button variant="primary" size="lg" className="h-14 rounded-full bg-black">
                <Button.Label className="text-base font-semibold text-white">Log in</Button.Label>
              </Button>
            </BottomSheet.Trigger>

            <Button
              variant="outline"
              size="lg"
              className="h-14 rounded-full"
              onPress={() => router.push("/register")}
            >
              <Button.Label className="text-base font-semibold text-black">Sign up</Button.Label>
            </Button>
          </View>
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
