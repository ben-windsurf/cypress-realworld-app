import React from "react";
import { IconButton, Badge } from "@mui/material";
import { Notifications as NotificationsIcon } from "@mui/icons-material";
import { Link as RouterLink } from "react-router-dom";
import { styled } from "@mui/material/styles";

const PREFIX = "NotificationBadge";

const classes = {
  customBadge: `${PREFIX}-customBadge`,
};

const StyledIconButton = styled(IconButton)(({ theme }) => ({
  [`& .${classes.customBadge}`]: {
    backgroundColor: "red",
    color: "white",
  },
}));

interface NotificationBadgeProps {
  notificationCount?: number;
  "data-test"?: string;
}

const NotificationBadge: React.FC<NotificationBadgeProps> = ({
  notificationCount,
  "data-test": dataTest = "nav-top-notifications-link",
}) => {
  return (
    <StyledIconButton
      color="inherit"
      component={RouterLink as any}
      to="/notifications"
      data-test={dataTest}
      data-testid={dataTest}
      size="large"
    >
      <Badge
        badgeContent={notificationCount && notificationCount > 0 ? notificationCount : undefined}
        data-test="nav-top-notifications-count"
        data-testid="nav-top-notifications-count"
        classes={{ badge: classes.customBadge }}
      >
        <NotificationsIcon />
      </Badge>
    </StyledIconButton>
  );
};

export default NotificationBadge;
