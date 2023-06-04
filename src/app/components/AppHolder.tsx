import ThreadDisplay from "./ThreadDisplay";
import { RootState } from "../store";
import { useSelector } from "react-redux";
import { Comments } from "./Comments";
import { Outlet } from "react-router";
import { Link } from "react-router-dom";

export default function AppHolder() {
  const currentThread = useSelector(
    (state: RootState) => state.threadInfo.currentThread
  );
  return (
    <div className="root">
      <header className="header">
        <div className="logo">Tag This Site</div>
        <div className="home">Home</div>
        <div className="yourPages">Pages</div>
      </header>
      <div className="userInfo">
        <div className="profile">Account</div>
      </div>
      <div className="area">
        <Outlet />
      </div>
      <div className={currentThread ? "righto selected" : "righto"}>
        {currentThread && <Comments {...currentThread} />}
      </div>
      <nav className="nav">
        <div>
          <Link to="/">Discussions</Link>
        </div>
        <div>
          <Link to={"/invitations"}>Invitations</Link>
        </div>
        <div>
          <Link to={"/invited-contacts"}>Contacts</Link>
        </div>
      </nav>
    </div>
  );
}
