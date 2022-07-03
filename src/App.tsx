import "./App.css";
import { Amplify, Auth } from "aws-amplify";
import { CognitoUserSession } from "amazon-cognito-identity-js";
import { useEffect, useState } from "react";

import { withAuthenticator } from "@aws-amplify/ui-react";
import "@aws-amplify/ui-react/styles.css";
import awsExports from "./aws-exports";
import { AuthenticatorProps } from "@aws-amplify/ui-react/dist/types/components/Authenticator/Authenticator";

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

function App(props?: AmplifyProps) {
  let [jwt, setJwt] = useState<string | null>(null);
  const setUathJwt = async () => {
    const userSession: CognitoUserSession = await Auth.currentSession();
    setJwt(userSession.getAccessToken().getJwtToken());
  };

  const { isPassedToWithAuthenticator, signOut, user } = props!;
  useEffect(() => {
    setUathJwt();
  }, [user]);
  if (!props) return <div />;
  if (!isPassedToWithAuthenticator) {
    console.log(`isPassedToWithAuthenticator was not provided`);
  }

  return (
    <>
      <h1>Hello {user.username}</h1>
      <h2>{jwt}</h2>
      <button onClick={signOut}>Sign out</button>
    </>
  );
}

export default withAuthenticator<AmplifyProps>(App);

export async function getStaticProps() {
  return {
    props: {
      isPassedToWithAuthenticator: true,
    },
  };
}
