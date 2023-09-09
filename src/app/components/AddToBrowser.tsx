import SlButton from "@shoelace-style/shoelace/dist/react/button";
import SlCard from "@shoelace-style/shoelace/dist/react/card";
import { detect } from "detect-browser";
import SlAlert from "@shoelace-style/shoelace/dist/react/alert";
import SlIcon from "@shoelace-style/shoelace/dist/react/icon";

const css = `
  .card-footer {
    width:100%
  }

  .card-footer [slot="footer"] {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
`;

export default () => {
  if (/Android|iPhone/i.test(navigator.userAgent)) {
    // This checks if the current device is in fact mobile
    return null; // no extensions for mobile browsers (yet)
  }
  const browser = detect();
  let buttonName: string | undefined = undefined;
  if (browser) {
    console.log(browser);
    if (browser.name === "chrome") {
      buttonName = "Chrome";
    } else if (browser.name === "edge" || browser.name === "edge-chromium") {
      buttonName = "Edge";
    }
  }
  if (!buttonName) {
    return (
      <>
        <SlCard className="card-footer">
          <SlAlert variant="warning" open>
            <SlIcon slot="icon" name="exclamation-triangle" />
            Link And Note currently doesn't work on your browser. Use Chrome or
            Edge for now
          </SlAlert>
        </SlCard>

        <style>{css}</style>
      </>
    );
  }
  return (
    <>
      <SlCard className="card-footer">
        <SlAlert variant="primary" open>
          <SlIcon slot="icon" name="info-circle" />
          Note, discuss and share. Works on any website.
        </SlAlert>

        <div slot="footer">
          <SlButton slot="footer" variant="primary">
            {buttonName && `Add to ${buttonName}`}
          </SlButton>
        </div>
      </SlCard>

      <style>{css}</style>
    </>
  );
};
