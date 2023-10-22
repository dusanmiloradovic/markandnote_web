import SlButton from "@shoelace-style/shoelace/dist/react/button";
import SlCard from "@shoelace-style/shoelace/dist/react/card";
import SlSpinner from "@shoelace-style/shoelace/dist/react/spinner";
import {
  useStartSubscriptionMutation,
  useGetSubscriptionInfoQuery,
  useChangeSubscriptionMutation,
} from "../apis/threads";
import { useEffect } from "react";
import { SubscriptionInfo } from "../types";

const subscriptionIds: Record<"tier1" | "tier2", string> = {
  tier1: process.env.REACT_APP_PRODUCT_TIER1!,
  tier2: process.env.REACT_APP_PRODUCT_TIER2!,
};

const css = `
  .card-overview {
    max-width: 300px;
  }

  .card-overview small {
    color: var(--sl-color-neutral-500);
  }

  .card-overview [slot="footer"] {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
`;

interface TierSubscription {
  tier: "tier1" | "tier2";
  planLabel: string;
  planDetails: string[];
}

const SubscriptionCard = ({
  tier,
  planLabel,
  planDetails,
}: TierSubscription) => {
  const [startSubscription, { data, isLoading, isSuccess, error }] =
    useStartSubscriptionMutation();

  const startSubscriptionEvent = () => {
    startSubscription(subscriptionIds[tier]);
  };

  useEffect(() => {
    console.log("Got the location to redirect from stripe");
    console.log(data);
    if (data?.location) {
      window.location.replace(data.location);
    }
  }, [data]);

  return (
    <>
      <SlCard className="card-overview">
        <strong>{planLabel}</strong>
        {planDetails.map((line: string, key: number) => {
          return (
            <div key={key}>
              <br />
              {line}
            </div>
          );
        })}
        <div slot="footer">
          <SlButton
            variant="primary"
            pill
            onClick={startSubscriptionEvent}
            loading={isLoading}
          >
            Subscribe
          </SlButton>
        </div>
      </SlCard>

      <style>{css}</style>
    </>
  );
};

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

function UserSubscriptionDisplay({ userInfo }: { userInfo: SubscriptionInfo }) {
  return (
    <div>
      <div className={"userName"}>User: {userInfo.displayName}</div>
      <div className={"userEmail"}>Email: {userInfo.email}</div>
      <div className={"userPlan"}>
        Plan: {getTierDisplayName(userInfo.usertype)}
      </div>
      <div className={"planValidUntil"}>
        Valid until: {new Date(userInfo.tierExpiresOn!).toLocaleDateString()}
      </div>
    </div>
  );
}

function FreeTierSubscriptionInfo() {
  return (
    <>
      <div>
        You are currently using the free plan. Switch to paid plan to get the
        most of Mark and Note
      </div>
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
    </>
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
    <div>
      <div>Change the payment method, upgrade or cancel the subscription</div>
      <SlButton loading={isLoading} onClick={() => changeSubscription()}>
        Change
      </SlButton>
    </div>
  );
}

export default function SubscriptionCheckout() {
  const { data: subscriptionInfo, isLoading: subsriptionInfoLoading } =
    useGetSubscriptionInfoQuery();
  if (subsriptionInfoLoading) {
    return (
      <div>
        <SlSpinner />
      </div>
    );
  }
  if (!subscriptionInfo) {
    return <div>Something went wrong</div>;
  }

  return (
    <div>
      <UserSubscriptionDisplay userInfo={subscriptionInfo} />
      {subscriptionInfo.usertype === "freeTier" ? (
        <FreeTierSubscriptionInfo />
      ) : (
        <ChangeSubscriptionInfo />
      )}
    </div>
  );
}
