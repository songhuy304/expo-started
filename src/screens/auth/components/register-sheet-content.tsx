import { BottomSheetScrollView } from "@gorhom/bottom-sheet";
import { SymbolView } from "expo-symbols";
import { BottomSheet, useBottomSheet, useBottomSheetAwareHandlers } from "heroui-native";
import { View } from "react-native";

import { Button } from "@/components/ui/button";
import { Typography } from "@/components/ui/typography";
import { useAppForm } from "@/shared/hooks/form/use-app-form";
import { registerSchema } from "../register.schema";

export function RegisterSheetContent() {
  const { onOpenChange } = useBottomSheet();
  const { onFocus, onBlur } = useBottomSheetAwareHandlers();

  const form = useAppForm({
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
    },
    validators: {
      onSubmit: registerSchema,
      onChange: registerSchema,
    },
    onSubmit: async ({ value }) => {
      console.log("Register form submitted with values:", value);
      onOpenChange(false);
    },
  });

  return (
    <BottomSheetScrollView
      keyboardShouldPersistTaps="handled"
      showsVerticalScrollIndicator={false}
      contentContainerClassName="px-2 pb-8 pt-2"
    >
      <View className="mb-7 h-11 flex-row items-center justify-center">
        <Button
          isIconOnly
          variant="secondary"
          accessibilityLabel="Close registration"
          className="absolute left-0 size-11 items-center justify-center"
          onPress={() => onOpenChange(false)}
        >
          <SymbolView
            name={{ ios: "chevron.left", android: "chevron_left", web: "chevron_left" }}
            size={18}
            tintColor="#111111"
          />
        </Button>
        <BottomSheet.Title className="text-lg font-bold tracking-tight">Create account</BottomSheet.Title>
      </View>

      <View className="mb-8 gap-1">
        <Typography variant="h1" className="tracking-tight">
          Create your account
        </Typography>
        <Typography tone="muted">Sign up to get started with Squicky.</Typography>
      </View>

      <form.AppForm>
        <View className="gap-6">
          <form.AppField name="email">
            {(field) => (
              <field.TextField
                label="Email address"
                placeholder="Enter your email"
                autoCapitalize="none"
                autoComplete="email"
                autoCorrect={false}
                keyboardType="email-address"
                textContentType="emailAddress"
                onFocus={onFocus}
                onBlur={onBlur}
              />
            )}
          </form.AppField>

          <form.AppField name="password">
            {(field) => (
              <field.PasswordField
                label="Password"
                placeholder="Enter your password"
                autoCapitalize="none"
                autoComplete="password"
                autoCorrect={false}
                keyboardType="default"
                textContentType="password"
                onFocus={onFocus}
                onBlur={onBlur}
              />
            )}
          </form.AppField>

          <form.AppField name="confirmPassword">
            {(field) => (
              <field.PasswordField
                label="Confirm password"
                placeholder="Re-enter your password"
                autoCapitalize="none"
                autoComplete="password"
                autoCorrect={false}
                textContentType="password"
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
                isDisabled={!canSubmit}
                isLoading={isSubmitting}
                onPress={() => void form.handleSubmit()}
                feedbackVariant="scale"
              >
                <Button.Label className="font-semibold">Create account</Button.Label>
              </Button>
            )}
          </form.Subscribe>
        </View>
      </form.AppForm>
    </BottomSheetScrollView>
  );
}
