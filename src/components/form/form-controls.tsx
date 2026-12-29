import { SymbolView } from "expo-symbols";
import {
  Checkbox,
  FieldError,
  Input,
  Label,
  RadioGroup,
  Text,
  TextField,
  type InputProps,
  type RadioGroupProps,
} from "heroui-native";
import { Pressable, View } from "react-native";

import { useFieldContext, useFieldError } from "@/hooks/form/form-context";
import { useState } from "react";

type FormInputProps = { label: string } & Omit<InputProps, "value" | "onChangeText">;

export function FormPasswordField({ label, ...props }: FormInputProps) {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const field = useFieldContext<string>();
  const { errorMessage, isInvalid } = useFieldError();

  return (
    <TextField isInvalid={isInvalid}>
      <Label>{label}</Label>
      <View className="relative">
        <Input
          autoCapitalize="none"
          secureTextEntry={!isPasswordVisible}
          value={field.state.value ?? ""}
          onChangeText={(text) => field.handleChange(text)}
          {...props}
        />
        <Pressable
          className="absolute right-3 top-0 bottom-0 justify-center"
          onPress={() => setIsPasswordVisible((visible) => !visible)}
          accessibilityRole="button"
          accessibilityLabel={isPasswordVisible ? "Hide password" : "Show password"}
          hitSlop={8}
        >
          <SymbolView
            name={isPasswordVisible ? "eye.slash" : "eye"}
            size={20}
            tintColor="#666"
          />
        </Pressable>
      </View>
      <FieldError>{errorMessage}</FieldError>
    </TextField>
  );
}

export function FormNumberField({ label, onBlur, onFocus, ...inputProps }: FormInputProps) {
  const field = useFieldContext<number | undefined>();
  const { errorMessage, isInvalid } = useFieldError();

  return (
    <TextField isInvalid={isInvalid}>
      <Label>{label}</Label>
      <View className="relative">
        <Input
          keyboardType="numeric"
          value={field.state.value == null ? "" : String(field.state.value)}
          onChangeText={(text) => field.handleChange(text === "" ? undefined : Number(text))}
          onFocus={onFocus}
          onBlur={(event) => {
            field.handleBlur();
            onBlur?.(event);
          }}
          {...inputProps}
        />
      </View>
      <FieldError>{errorMessage}</FieldError>
    </TextField>
  );
}

export function FormCheckbox({
  label,
  ...props
}: Omit<React.ComponentProps<typeof Checkbox>, "isSelected" | "onSelectedChange"> & { label: string }) {
  const field = useFieldContext<boolean>();
  const { errorMessage, isInvalid } = useFieldError();

  return (
    <View className="gap-1">
      <Checkbox isSelected={field.state.value} onSelectedChange={field.handleChange} isInvalid={isInvalid} {...props}>
        <Checkbox.Indicator />
      </Checkbox>
      <Text>{label}</Text>
      <FieldError>{errorMessage}</FieldError>
    </View>
  );
}

type RadioOption = { value: string; label: string; isDisabled?: boolean };
type FormRadioGroupProps = Omit<RadioGroupProps, "value" | "onValueChange"> & { label: string; options: RadioOption[] };

export function FormRadioGroup({ label, options, ...props }: FormRadioGroupProps) {
  const field = useFieldContext<string>();
  const { errorMessage, isInvalid } = useFieldError();

  return (
    <View className="gap-2">
      <Label>{label}</Label>
      <RadioGroup value={field.state.value} onValueChange={field.handleChange} isInvalid={isInvalid} {...props}>
        {options.map((option) => (
          <RadioGroup.Item key={option.value} value={option.value} isDisabled={option.isDisabled}>
            <Text>{option.label}</Text>
          </RadioGroup.Item>
        ))}
      </RadioGroup>
      <FieldError>{errorMessage}</FieldError>
    </View>
  );
}

// Short aliases for consumers that prefer input-style names.
export const InputPassword = FormPasswordField;
export const InputNumber = FormNumberField;
export const InputCheckbox = FormCheckbox;
export const InputRadio = FormRadioGroup;

function FormTextInput({ label, onBlur, onFocus, ...inputProps }: FormInputProps) {
  const field = useFieldContext<string>();
  const { errorMessage, isInvalid } = useFieldError();

  return (
    <TextField isInvalid={isInvalid}>
      <Label>{label}</Label>
      <Input
        value={field.state.value ?? ""}
        onChangeText={(text) => field.handleChange(text)}
        onFocus={onFocus}
        onBlur={(event) => {
          field.handleBlur();
          onBlur?.(event);
        }}
        {...inputProps}
      />
      <FieldError>{errorMessage}</FieldError>
    </TextField>
  );
}
