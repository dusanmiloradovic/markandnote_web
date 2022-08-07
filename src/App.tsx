import "./App.css";
import { Amplify, Auth, Hub } from "aws-amplify";
import { CognitoUserSession } from "amazon-cognito-identity-js";
import { useEffect, useState } from "react";

import { withAuthenticator } from "@aws-amplify/ui-react";
import "@aws-amplify/ui-react/styles.css";
import awsExports from "./aws-exports";

const updatedAwsExports = {
  ...awsExports,
  redirectSignIn: "localhost:3000",
  redirectSignOut: "localhost:3000",
};
Amplify.configure(updatedAwsExports);

type AmplifyProps = {
  isPassedToWithAuthenticator?: any;
  signOut?: any;
  user?: any;
};

type UserInfo = {
  name?: string;
  jwt: string;
  sub: string;
};

function App(props?: AmplifyProps) {
  let [userInfo, setUserInfo] = useState<UserInfo | null>(null);
  const getUserInfo = async () => {
    const userSession: CognitoUserSession = await Auth.currentSession();
    let idTokenPayload: {
      name?: string;
      sub?: string;
    } = userSession.getIdToken().decodePayload();

    console.log(userSession.getIdToken().decodePayload());
    const _userInfo: UserInfo = {
      name: idTokenPayload.name,
      sub: idTokenPayload.sub ?? "invalidsub",
      jwt: userSession.getAccessToken().getJwtToken(),
    };
    setUserInfo(_userInfo);
    localStorage.setItem("cognitoUserInfo", JSON.stringify(_userInfo));
  };

  const { isPassedToWithAuthenticator, signOut, user } = props!;
  useEffect(() => {
    getUserInfo();
  }, [user]);
  if (!props) return <div />;
  if (!isPassedToWithAuthenticator) {
    console.log(`isPassedToWithAuthenticator was not provided`);
  }

  return (
    <>
      <h1>Hello {userInfo?.name}</h1>
      <h2>{userInfo?.jwt}</h2>
      <button onClick={signOut}>Sign out</button>
    </>
  );
}

declare global {
  interface Window {
    secret: string;
  }
}

export default withAuthenticator<AmplifyProps>(App);

export async function getStaticProps() {
  return {
    props: {
      isPassedToWithAuthenticator: true,
    },
  };
}

Hub.listen("auth", (data) => {
  switch (data.payload.event) {
    case "signOut":
      console.log("removing congitoUserInfo");
      localStorage.removeItem("cognitoUserInfo");
      break;
    case "oAuthSignOut":
      localStorage.removeItem("cognitoUserInfo");
      break;
    case "signIn_failure":
      localStorage.removeItem("cognitoUserInfo");
      break;
  }
});
