import React from "react";
import { Badge, IconButton, IconButtonProps } from "@mui/material";
import { Notifications as NotificationsIcon } from "@mui/icons-material";

interface NotificationBadgeProps extends Omit<IconButtonProps, "color" | "size"> {
  count?: number;
  badgeClasses?: {
    badge?: string;
  };
  size?: "small" | "medium" | "large";
  color?:
    | "inherit"
    | "default"
    | "primary"
    | "secondary"
    | "error"
    | "info"
    | "success"
    | "warning";
}

const NotificationBadge: React.FC<NotificationBadgeProps> = ({
  count,
  badgeClasses,
  size = "large",
  color = "inherit",
  ...iconButtonProps
}) => {
  return (
    <IconButton color={color} size={size} {...iconButtonProps}>
      <Badge
        badgeContent={count && count > 0 ? count : undefined}
        data-test="nav-top-notifications-count"
        classes={badgeClasses}
      >
        <NotificationsIcon />
      </Badge>
    </IconButton>
  );
};

export default NotificationBadge;
