import React from "react";
import { styled } from "@mui/material/styles";
import { IconButton, Badge } from "@mui/material";
import { Notifications as NotificationsIcon } from "@mui/icons-material";
import { Link as RouterLink } from "react-router-dom";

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

export interface NotificationBadgeProps {
  notificationCount?: number;
  "data-testid"?: string;
}

const NotificationBadge: React.FC<NotificationBadgeProps> = ({
  notificationCount,
  "data-testid": dataTestId = "nav-top-notifications-link",
}) => {
  return (
    <StyledIconButton
      color="inherit"
      component={RouterLink}
      to="/notifications"
      data-testid={dataTestId}
      size="large"
    >
      <Badge
        badgeContent={notificationCount && notificationCount > 0 ? notificationCount : undefined}
        invisible={!notificationCount || notificationCount === 0}
        data-testid="nav-top-notifications-count"
        classes={{ badge: classes.customBadge }}
      >
        <NotificationsIcon />
      </Badge>
    </StyledIconButton>
  );
};

export default NotificationBadge;
