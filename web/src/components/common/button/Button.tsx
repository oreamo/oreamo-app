import { MouseEvent, ReactNode } from "react";

import {
  Box,
  Button as MuiButton,
  styled,
  Tooltip,
  TooltipProps,
} from "@mui/material";

import { Icon, IconName } from "@/components/common/display/Icon";

type ButtonTooltip = {
  message: string;
  placement?: TooltipProps["placement"];
};

export interface ButtonProps {
  type?: "button" | "submit" | "reset";
  variant?: "contained" | "outlined" | "text";
  size?: "small" | "medium" | "large";
  fullWidth?: boolean;
  disabled?: boolean;
  loading?: boolean;
  startIconName?: IconName;
  endIconName?: IconName;
  tooltip?: ButtonTooltip;
  disabledTooltip?: ButtonTooltip;
  children?: ReactNode;
  onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
}

export function Button({
  type,
  variant,
  size,
  fullWidth,
  disabled,
  loading,
  startIconName,
  endIconName,
  tooltip,
  disabledTooltip,
  children,
  onClick,
}: ButtonProps) {
  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    onClick?.(event);
  };

  const startIcon = (() => {
    if (startIconName) {
      return <Icon iconName={startIconName} />;
    }
  })();

  const endIcon = (() => {
    if (endIconName) {
      return <Icon iconName={endIconName} />;
    }
  })();

  const button = (
    <MuiButton
      type={type}
      variant={variant}
      size={size}
      fullWidth={fullWidth}
      disabled={disabled}
      loading={loading}
      startIcon={startIcon}
      endIcon={endIcon}
      onClick={handleClick}
    >
      {children}
    </MuiButton>
  );

  const hasDisabledTooltip = disabled && !!disabledTooltip;
  if (hasDisabledTooltip) {
    return (
      <Tooltip
        title={disabledTooltip.message}
        placement={disabledTooltip.placement}
      >
        <StyledButtonContainer>{button}</StyledButtonContainer>
      </Tooltip>
    );
  }

  const hasTooltip = !!tooltip;
  if (hasTooltip) {
    return (
      <Tooltip title={tooltip.message} placement={tooltip.placement}>
        {button}
      </Tooltip>
    );
  }

  return button;
}

const StyledButtonContainer = styled(Box)({
  display: "inline-flex",
});
