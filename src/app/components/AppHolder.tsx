import ThreadDisplay from "./ThreadDisplay";

export default function AppHolder() {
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
        <div className="comment-content"></div>
      </div>
      <nav className="nav">
        <div>Recent</div>
        <div>Invitations</div>
        <div>Contacts</div>
      </nav>
    </div>
  );
}
