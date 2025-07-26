import { Button, Alert, Box } from "@mui/material";
import { detect } from "detect-browser";
import InfoIcon from "@mui/icons-material/Info";
import WarningIcon from "@mui/icons-material/Warning";


export default function AddToBrowser() {
  if (/Android|iPhone/i.test(navigator.userAgent)) {
    // This checks if the current device is a mobile device
    return null; // no extensions for mobile browsers (yet)
  }
  const browser = detect();
  let buttonName: string | undefined = undefined;
  let extensionUrl: string | undefined = undefined;
  if (browser) {
    if (browser.name === "chrome") {
      buttonName = "Chrome";
      extensionUrl =
        "https://chromewebstore.google.com/detail/mark-and-note/glknaloegapcddfimfmfmcmipgmophpb";
    } else if (browser.name === "edge" || browser.name === "edge-chromium") {
      extensionUrl =
        "https://chromewebstore.google.com/detail/mark-and-note/glknaloegapcddfimfmfmcmipgmophpb";
      buttonName = "Edge";
    } else if (browser.name === "firefox") {
      buttonName = "Firefox";
      extensionUrl =
        "https://addons.mozilla.org/en-US/firefox/addon/markandnote"; //TODO check after publishing
    }
  }
  const el = document.getElementsByTagName(
    "display-comments",
  )[0] as HTMLElement;
  const extensionId = el?.dataset.extid;
  if (extensionId) {
    localStorage.setItem("extensionId", extensionId);
    return null;
  } else {
    localStorage.setItem("noExtension", "true"); // for the webpage (outside this application) to display this
  }
  if (!buttonName) {
    return (
      <Alert 
        severity="warning"
        icon={<WarningIcon />}
      >
        Mark and Note currently doesn't work on Safari yet, coming soon
      </Alert>
    );
  }
  return (
    <>
      <Alert 
        severity="info" 
        icon={<InfoIcon />}
        action={
          <Button 
            variant="contained" 
            color="primary" 
            href={extensionUrl}
          >
            {buttonName && `Add to ${buttonName}`}
          </Button>
        }
      >
        <Box sx={{ 
          display: 'flex',
          flexDirection: 'row',
          justifyContent: 'space-between',
          alignItems: 'center',
          width: '100%'
        }}>
          <div>Note, discuss and share. Works on any website.</div>
        </Box>
      </Alert>
    </>
  );
}
