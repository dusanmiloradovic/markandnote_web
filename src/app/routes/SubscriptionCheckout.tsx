import {
  Button,
  Card,
  CardContent,
  CardActions,
  CircularProgress,
  Alert,
  Divider,
} from "@mui/material";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";
import {
  threadInfoApi,
  useChangeSubscriptionMutation,
  useGetSubscriptionInfoQuery,
  useStartSubscriptionMutation,
  useUpgradeSubscriptionMutation,
} from "../apis/threads";
import { useEffect, useState } from "react";
import { SubscriptionInfo } from "../types";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store";
import PasswordChanger from "../components/PasswordChanger";

const subscriptionPriceIds: Record<"tier1" | "tier2", string> = {
  tier1: import.meta.env.VITE_PRODUCT_TIER1!,
  tier2: import.meta.env.VITE_PRODUCT_TIER2!,
};

const css = `
  .card-overview {
    max-width: 300px;
  }

  .card-overview small {
    color: rgba(0, 0, 0, 0.6);
  }
`;

interface TierSubscription {
  tier: "tier1" | "tier2";
  planLabel: string;
  planDetails: string[];
}

function SubscripitonInfoCard({
  planDetails,
  planLabel,
  loading,
  startSubscriptionEvent,
  buttonLabel,
}: {
  planDetails: string[];
  planLabel: string;
  loading: boolean;
  startSubscriptionEvent: () => void;
  buttonLabel?: string;
}) {
  return (
    <>
      <Card className="card-overview">
        <CardContent>
          <strong>{planLabel}</strong>
          <div className={"planWrapper"}>
            {planDetails.map((line: string, key: number) => {
              return (
                <div key={key}>
                  <br />
                  {line}
                </div>
              );
            })}
          </div>
        </CardContent>
        <CardActions
          sx={{ justifyContent: "space-between", alignItems: "center" }}
        >
          <Button
            variant="contained"
            color="primary"
            sx={{ borderRadius: "50px" }}
            onClick={startSubscriptionEvent}
            disabled={loading}
            startIcon={loading ? <CircularProgress size={20} /> : null}
          >
            {buttonLabel ?? "Subscribe"}
          </Button>
        </CardActions>
      </Card>

      <style>{css}</style>
    </>
  );
}

const SubscriptionCard = ({
  tier,
  planLabel,
  planDetails,
}: TierSubscription) => {
  const [startSubscription, { data, isLoading, isSuccess, error }] =
    useStartSubscriptionMutation();

  const startSubscriptionEvent = () => {
    startSubscription(subscriptionPriceIds[tier]);
  };

  useEffect(() => {
    console.log("Got the location to redirect from stripe");
    console.log(data);
    if (data?.location) {
      window.location.replace(data.location);
    }
  }, [data]);

  return (
    <SubscripitonInfoCard
      planDetails={planDetails}
      planLabel={planLabel}
      loading={isLoading}
      startSubscriptionEvent={startSubscriptionEvent}
    />
  );
};

function UpgradeSubscriptionCard({
  tier,
  planLabel,
  planDetails,
}: TierSubscription) {
  const [upgradeSubscription, { isLoading, isSuccess }] =
    useUpgradeSubscriptionMutation();

  const navigate = useNavigate();

  const startSubscriptionEvent = () => {
    upgradeSubscription(subscriptionPriceIds[tier]);
  };

  if (isSuccess) {
    return (
      <div>
        <Alert severity="success">Subscription successfully updated</Alert>
        <Button variant="contained" onClick={() => navigate("/")}>
          Close
        </Button>
      </div>
    );
  }
  return (
    <SubscripitonInfoCard
      planDetails={planDetails}
      planLabel={planLabel}
      loading={isLoading}
      startSubscriptionEvent={startSubscriptionEvent}
      buttonLabel={"Upgrade"}
    />
  );
}

function getTierDisplayName(tier: string): string {
  switch (tier) {
    case "freeTier":
      return "Free Plan";
    case "tier1":
      return "Private Plan";
    case "tier2":
      return "Sharing Plan";
    default:
      return "Unknow plan";
  }
}

function UserSubscriptionDisplay({
  userInfo,
  signOut,
}: {
  userInfo: SubscriptionInfo;
  signOut: () => void;
}) {
  function isExternalUser(userName: string) {
    return userName?.startsWith("google"); // only external provider so far
  }

  const [changePasswordDisplayed, setChangePasswordDisplayed] = useState(false);

  function getSubscriptionExpiryDateString() {
    const fd = new Date("2030-01-01");
    const d = new Date(userInfo.tierExpiresOn!);
    if (d > fd) {
      return "Free forever";
    }
    return d.toLocaleDateString();
  }

  return (
    <div>
      <div className={"userName"}>Hello, {userInfo.displayName}</div>
      <div className={"userEmail"}>{userInfo.email}</div>
      <div className={"userPlan"}>{getTierDisplayName(userInfo.usertype)}</div>
      {userInfo.tierExpiresOn && (
        <div className={"planValidUntil"}>
          Valid until: {getSubscriptionExpiryDateString()}
        </div>
      )}
      <Button variant="contained" onClick={signOut}>
        Sign Out
      </Button>
      {!isExternalUser(userInfo.user) ? (
        <Button onClick={() => setChangePasswordDisplayed(true)} variant="text">
          Change Password
        </Button>
      ) : null}
      <PasswordChanger
        onClose={() => setChangePasswordDisplayed(false)}
        visible={changePasswordDisplayed}
      />
    </div>
  );
}

function FreeTierSubscriptionInfo() {
  return (
    <div className={"subscriptionSection"}>
      <div className={"subscriptionTitle"}>
        You are currently using the free plan. Switch to paid plan to get the
        most of Mark and Note
      </div>
      <div className={"subscriptionCards"}>
        <SubscriptionCard
          tier={"tier1"}
          planLabel={"Private plan"}
          planDetails={["Private highlights and comments"]}
        />
        <SubscriptionCard
          tier={"tier2"}
          planLabel={"Sharing plan"}
          planDetails={[
            "Private highlights and comments",
            "Invite others",
            "Share and discuss",
          ]}
        />
      </div>
    </div>
  );
}

function TrialSubscriptionInfo() {
  return (
    <div className={"subscriptionSection"}>
      <div className={"subscriptionTitle"}>
        Your trial will expire soon. Subscribe now.
      </div>
      <div className={"subscriptionCards"}>
        <SubscriptionCard
          tier={"tier1"}
          planLabel={"Private plan"}
          planDetails={["Private highlights and comments"]}
        />
        <SubscriptionCard
          tier={"tier2"}
          planLabel={"Sharing plan"}
          planDetails={[
            "Private highlights and comments",
            "Invite others",
            "Share and discuss",
          ]}
        />
      </div>
    </div>
  );
}

function ChangeSubscriptionInfo() {
  const [changeSubscription, { data, isLoading, isSuccess, error }] =
    useChangeSubscriptionMutation();

  useEffect(() => {
    console.log("Got the location to redirect from stripe");
    console.log(data);
    if (data?.location) {
      window.location.replace(data.location);
    }
  }, [data]);
  return (
    <div className={"subscriptionSection"}>
      <div className={"subscriptionTitleThin"}>
        Change the payment method or cancel the subscription
      </div>
      <Button
        variant="contained"
        disabled={isLoading}
        onClick={() => changeSubscription()}
        startIcon={isLoading ? <CircularProgress size={20} /> : null}
      >
        Change
      </Button>
    </div>
  );
}

function UpgradeSubscriptionInfo({ userInfo }: { userInfo: SubscriptionInfo }) {
  // TODO this is valid until I introduce the tier 3
  return (
    <div className={"subscriptionSection"}>
      <div className={"subscriptionTitle"}>
        You are currently subscribed to Private plan. Upgrade to get more of
        Mark and Note
      </div>
      <UpgradeSubscriptionCard
        tier={"tier2"}
        planLabel={"Sharing plan"}
        planDetails={[
          "Private highlights and comments",
          "Invite others",
          "Share and discuss",
        ]}
      />
    </div>
  );
}

function isNonExpiringTrial(subscriptionInfo: SubscriptionInfo): boolean {
  const fd = new Date("2030-01-01");
  if (!subscriptionInfo?.tierExpiresOn) {
    return false;
  }
  return new Date(subscriptionInfo!.tierExpiresOn) > fd;
}

function isPaid(subscriptionInfo: SubscriptionInfo) {
  // Forever license is just a trial that never ends

  return !!subscriptionInfo?.lastPayedUserStatus;
}

function ChangeSubscription(props: { subscriptionInfo: SubscriptionInfo }) {
  if (isNonExpiringTrial(props.subscriptionInfo)) {
    return null;
  }
  const paid = isPaid(props.subscriptionInfo);
  return (
    <>
      {props.subscriptionInfo.usertype === "freeTier" ? (
        <FreeTierSubscriptionInfo />
      ) : (
        <div>
          {props.subscriptionInfo.usertype === "tier1" ? (
            <>
              <UpgradeSubscriptionInfo userInfo={props.subscriptionInfo} />
              <Divider />
            </>
          ) : null}
          {paid ? <ChangeSubscriptionInfo /> : <TrialSubscriptionInfo />}
        </div>
      )}
    </>
  );
}

export default function SubscriptionCheckout({
  noCloseButton,
}: {
  noCloseButton?: boolean;
}) {
  const dispatch = useDispatch();
  const _signOut = useSelector((state: RootState) => {
    return state.threadInfo.signOutFunction;
  });

  function signOut() {
    if (!_signOut) {
      return;
    }
    // this is for Google auth, sign out goes out of the page
    localStorage.setItem("cognitoLoggedOut", "true");
    console.log("Signing out");
    _signOut!();
    localStorage.clear();
    window.location.href = "/";
  }

  const navigate = useNavigate();
  const [searchParams, _] = useSearchParams();
  if (searchParams.get("logout") === "true") {
    console.log("Logging out from extension");
    signOut();
  }

  const fromExtension = searchParams.get("fromExtension") === "true";
  const { data: subscriptionInfo, isLoading: subsriptionInfoLoading } =
    useGetSubscriptionInfoQuery();
  if (subsriptionInfoLoading) {
    return (
      <div
        style={{ display: "flex", justifyContent: "center", padding: "20px" }}
      >
        <CircularProgress />
      </div>
    );
  }

  if (!subscriptionInfo) {
    dispatch(threadInfoApi.util?.invalidateTags(["SubscriptionInfo"]));
    return (
      <div
        style={{ display: "flex", justifyContent: "center", padding: "20px" }}
      >
        <CircularProgress />
      </div>
    );
  }

  return (
    <div>
      <div>
        {fromExtension || noCloseButton ? null : (
          <Button
            variant="text"
            size="large"
            onClick={() => navigate(-1)}
            startIcon={<ArrowBackIcon />}
          >
            Go Back
          </Button>
        )}
      </div>
      <UserSubscriptionDisplay userInfo={subscriptionInfo} signOut={signOut} />
      {/*<Divider />*/}
      {/*<ChangeSubscription subscriptionInfo={subscriptionInfo} />*/}
    </div>
  );
}
