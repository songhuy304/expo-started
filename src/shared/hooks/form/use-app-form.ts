import { createFormHook, formOptions } from "@tanstack/react-form";

import { FormError } from "@/components/form/form-error";
import { FormSubmitButton } from "@/components/form/form-submit-button";
import { FormTextField } from "@/components/form/form-text-field";
import { FormCheckbox, FormNumberField, FormPasswordField, FormRadioGroup } from "@/components/form/form-controls";

import { fieldContext, formContext } from "./form-context";

export const { useAppForm, withForm } = createFormHook({
  fieldContext,
  formContext,
  fieldComponents: {
    TextField: FormTextField,
    PasswordField: FormPasswordField,
    NumberField: FormNumberField,
    Checkbox: FormCheckbox,
    RadioGroup: FormRadioGroup,
  },
  formComponents: {
    SubmitButton: FormSubmitButton,
    FormError: FormError,
  },
});

export { formOptions };
