import { FieldError, Input, Label, TextField, type InputProps } from "heroui-native";

import { useFieldContext, useFieldError } from "@/hooks/form/form-context";

type FormTextFieldProps = {
  label: string;
} & Omit<InputProps, "value" | "onChangeText">;

export function FormTextField({ label, onBlur, onFocus, ...inputProps }: FormTextFieldProps) {
  const field = useFieldContext<string>();
  const { errorMessage, isInvalid } = useFieldError();

  return (
    <TextField isInvalid={isInvalid}>
      <Label>{label}</Label>
      <Input
        value={field.state.value}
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
