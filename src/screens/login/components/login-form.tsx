import { Button } from "@/components/ui/button";
import { useAppForm } from "@/hooks/form/use-app-form";
import { useBottomSheetAwareHandlers } from "heroui-native";
import { View } from "react-native";
import { loginSchema } from "../login.schema";

interface LoginFormProps {
  onFinished?: (values: { email: string }) => void | Promise<void>;
}

const LoginForm = ({ onFinished }: LoginFormProps) => {
  const { onFocus, onBlur } = useBottomSheetAwareHandlers();

  const form = useAppForm({
    defaultValues: {
      email: "",
    },
    validators: {
      onSubmit: loginSchema,
      onChange: loginSchema,
    },
    onSubmit: async ({ value }) => {
      await onFinished?.(value);
    },
  });
  return (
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
              <Button.Label className="font-semibold">Continue</Button.Label>
            </Button>
          )}
        </form.Subscribe>
      </View>
    </form.AppForm>
  );
};

export { LoginForm };
