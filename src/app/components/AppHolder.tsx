import ThreadDisplay from "./ThreadDisplay";

export default function AppHolder() {
  return (
    <div>
      <header>
        <div className="headerbar">
          <div className="logo">Tag This Site</div>
          <div className="home">Home</div>
          <div className="yourPages">Pages</div>
          <div className="userInfo">Account</div>
        </div>
      </header>
      <div className="gridholder">
        <div className="sideMenu">
          <div>Recent</div>
          <div>Invitations</div>
          <div>Contacts</div>
        </div>
        <div className="threadHolder">
          <ThreadDisplay />
        </div>
      </div>
    </div>
  );
}
