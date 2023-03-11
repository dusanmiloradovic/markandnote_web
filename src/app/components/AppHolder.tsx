import ThreadDisplay from "./ThreadDisplay";
import { RootState } from "../store";
import { useSelector } from "react-redux";
import { Comments } from "./Comments";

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
        <ThreadDisplay />
      </div>
      <div className="righto">
        <div className="comment-content">
          {currentThread && <Comments {...currentThread} />}
        </div>
      </div>
      <nav className="nav">
        <div>Recent</div>
        <div>Invitations</div>
        <div>Contacts</div>
      </nav>
    </div>
  );
}
