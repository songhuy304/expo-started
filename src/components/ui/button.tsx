import { Button as HeroButton, Spinner, useThemeColor } from "heroui-native";
import type { ComponentProps } from "react";

export type ButtonProps = ComponentProps<typeof HeroButton> & {
  isLoading?: boolean;
  loadingText?: string;
};

function CustomButton({
  isLoading = false,
  loadingText,
  isDisabled,
  children,
  ...props
}: ButtonProps) {
  const accentForeground = useThemeColor("accent-foreground");

  return (
    <HeroButton
      {...props}
      isDisabled={isDisabled || isLoading}
    >
      {isLoading && !props.asChild ? (
        <>
          <Spinner
            size="sm"
            color={props.variant === undefined || props.variant === "primary" ? accentForeground : "default"}
          />
          {!props.isIconOnly && (
            loadingText !== undefined || typeof children === "string" ? (
              <HeroButton.Label>{loadingText ?? children}</HeroButton.Label>
            ) : children
          )}
        </>
      ) : children}
    </HeroButton>
  );
}

export const Button = Object.assign(CustomButton, {
  Label: HeroButton.Label,
  Background: HeroButton.Background,
});
