import { Button as HeroButton, Spinner, useThemeColor } from "heroui-native";
import type { ComponentProps } from "react";
import { type VariantProps, tv } from "tailwind-variants";

const buttonVariants = tv({
  variants: {
    shape: {
      rounded: "rounded-2xl",
      square: "rounded-none",
      pill: "rounded-full",
    },
  },
  defaultVariants: {
    shape: "rounded",
  },
});

export type ButtonProps = ComponentProps<typeof HeroButton> & VariantProps<typeof buttonVariants> & {
  isLoading?: boolean;
  loadingText?: string;
};

function CustomButton({
  isLoading = false,
  loadingText,
  isDisabled,
  children,
  shape,
  className,
  ...props
}: ButtonProps) {
  const accentForeground = useThemeColor("accent-foreground");

  return (
    <HeroButton
      {...props}
      className={buttonVariants({ shape, class: className })}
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
