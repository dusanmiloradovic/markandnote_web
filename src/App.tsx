import "./App.css";
import { Amplify } from "aws-amplify";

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
  if (!props) return <div />;
  const { isPassedToWithAuthenticator, signOut, user } = props!;
  if (!isPassedToWithAuthenticator) {
    console.log(`isPassedToWithAuthenticator was not provided`);
  }

  return (
    <>
      <h1>Hello {user.username}</h1>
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
