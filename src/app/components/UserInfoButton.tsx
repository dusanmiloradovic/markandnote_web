import * as React from "react";
import Popover from "@mui/material/Popover";
import { IconButton, Paper, Tooltip } from "@mui/material";
import PersonIcon from "@mui/icons-material/Person";
import SubscriptionCheckout from "../routes/SubscriptionCheckout";

export default function UserInfoButton() {
  const [anchorEl, setAnchorEl] = React.useState<HTMLButtonElement | null>(
    null,
  );

  const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const open = Boolean(anchorEl);
  const id = open ? "simple-popover" : undefined;

  return (
    <div>
      <Tooltip title={"Your account"}>
        <IconButton
          color={"primary"}
          aria-label={"your account"}
          size={"large"}
          onClick={handleClick}
        >
          <PersonIcon fontSize={"large"} />
        </IconButton>
      </Tooltip>
      <Popover
        id={id}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: "left",
        }}
      >
        <Paper style={{ padding: "1rem" }}>
          <SubscriptionCheckout noCloseButton={true} />
        </Paper>
      </Popover>
    </div>
  );
}
