import { RootState } from "../store";
import { useSelector } from "react-redux";
import { Comments } from "./Comments";
import { Outlet, useMatch } from "react-router";
import { Link } from "react-router-dom";
import logoimg from "../../assets/logo-no-background.svg";
import { useState } from "react";
import LibraryBooksIcon from "@mui/icons-material/LibraryBooks";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import MultipleStopIcon from "@mui/icons-material/MultipleStop";
import PersonIcon from "@mui/icons-material/Person";
import { IconButton, Tooltip } from "@mui/material";

export default function AppHolder({
  noExtension,
  signOut,
}: {
  noExtension: boolean;
  signOut?: () => void;
}) {
  const currentThread = useSelector(
    (state: RootState) => state.threadInfo.currentThread,
  );
  const currentKey = useSelector(
    (state: RootState) => state.threadInfo.lastFetchedKey,
  );
  const isInvitations = useMatch("/invitations");
  const isContacts = useMatch("/invited-contacts");
  const isAccount = useMatch("/subscribe");

  const [scrollPercentage, setScrollPercantage] = useState(0);

  return (
    <div className="root">
      <header className="header">
        <div key="logo" className="logo">
          <img src={logoimg} />
        </div>
      </header>
      {!isAccount ? (
        <div className="userInfo">
          <div className="profile">
            <Link to={"/subscribe"}>
              <Tooltip title={"Your account"}>
                <IconButton
                  color={"primary"}
                  aria-label={"your account"}
                  size={"large"}
                >
                  <PersonIcon fontSize={"large"} />
                </IconButton>
              </Tooltip>
            </Link>
          </div>
        </div>
      ) : null}

      <div
        className="area"
        onScroll={(ev) => {
          const target = ev.target as HTMLElement;
          const { scrollTop, scrollHeight, clientHeight } = target;
          const maxScroll = scrollHeight - clientHeight;
          const scPerc = maxScroll > 0 ? (scrollTop / maxScroll) * 100 : 0;
          setScrollPercantage(scPerc);
          console.log(`Scroll percentage: ${scPerc}%`);
        }}
      >
        <Outlet context={{ scrollPercentage }} />
      </div>
      <div className={currentThread ? "righto selected" : "righto"}>
        {currentThread && <Comments {...currentThread} />}
      </div>
      {!isAccount ? (
        <nav className="nav">
          <div className={!isContacts && !isInvitations ? "menuSelected" : ""}>
            <Link to="/">
              <div style={{ display: "flex", alignItems: "center" }}>
                <LibraryBooksIcon />
                <span style={{ marginLeft: "10px" }}>Discussions</span>
              </div>
            </Link>
          </div>
          <div className={isInvitations ? "menuSelected" : ""}>
            <Link to={"/invitations"}>
              <div style={{ display: "flex", alignItems: "center" }}>
                <MultipleStopIcon />
                <span style={{ marginLeft: "10px" }}>Invitations</span>
              </div>
            </Link>
          </div>
          <div className={isContacts ? "menuSelected" : ""}>
            <Link to={"/invited-contacts"}>
              <div style={{ display: "flex", alignItems: "center" }}>
                <PeopleAltIcon />
                <span style={{ marginLeft: "10px" }}>Stuff you shared</span>
              </div>
            </Link>
          </div>
        </nav>
      ) : null}
    </div>
  );
}
