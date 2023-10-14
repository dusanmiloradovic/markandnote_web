import SlButton from "@shoelace-style/shoelace/dist/react/button";
import SlCard from "@shoelace-style/shoelace/dist/react/card";
import { useStartSubscriptionMutation } from "../apis/threads";
import { useEffect } from "react";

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

export default function SubscriptionCheckout() {
  return (
    <div>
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
  );
}
