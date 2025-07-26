import { Alert, Button, Dialog, DialogTitle, DialogContent, DialogActions } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import ErrorIcon from "@mui/icons-material/Error";
import WarningIcon from "@mui/icons-material/Warning";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../store";
import { removeThreadToShare } from "../slices/threadInfo";
import {
  useGetInvitedQuery,
  useInviteUserMutation,
  useLazyGetOneThreadQuery,
} from "../apis/threads";
import { useEffect, useState } from "react";
import Autosuggest from "react-autosuggest";

interface Contact {
  userId: string;
  displayName: string;
}

function ContactsAutocomplete({
  contacts,
  onSelectedContact,
}: {
  contacts: Contact[];
  onSelectedContact: (contact: Contact | undefined) => void;
}) {
  const [suggestions, setSuggestions] = useState<Contact[]>([]);
  const [value, setValue] = useState<string>("");

  const getSuggestions = (value: string) => {
    const inputValue = value?.trim()?.toLowerCase();
    if (inputValue.length === 0) {
      return [];
    }
    return contacts.filter(
      ({ displayName }) => displayName.toLowerCase().indexOf(inputValue) !== -1,
    );
  };

  const renderSuggestion = (contact: Contact) => (
    <div>{contact.displayName}</div>
  );

  const onSuggestionsFetchRequested = ({ value }: { value: string }) => {
    onSelectedContact(undefined);
    setSuggestions(getSuggestions(value));
  };

  // Autosuggest will call this function every time you need to clear suggestions.
  const onSuggestionsClearRequested = () => {
    setSuggestions([]);
  };
  const getSuggestionValue = (contact: Contact) => contact.displayName;

  const inputProps = {
    placeholder: "Enter your contact name",
    value,
    onChange: (_: any, { newValue }: { newValue: string }) => {
      setValue(newValue);
    },
  };

  return (
    <Autosuggest
      suggestions={suggestions}
      onSuggestionsFetchRequested={onSuggestionsFetchRequested}
      onSuggestionsClearRequested={onSuggestionsClearRequested}
      getSuggestionValue={getSuggestionValue}
      renderSuggestion={renderSuggestion}
      onSuggestionSelected={(event: any, { suggestion }) =>
        onSelectedContact(suggestion)
      }
      // @ts-ignore
      inputProps={inputProps}
    />
  );
}

export default function InviteDialog() {
  const threadToShare = useSelector(
    (state: RootState) => state.threadInfo.threadToShare,
  );
  const {
    data: invited,
    isLoading: getInvitationsIsLoading,
    isSuccess: isGetInvitationsSuccess,
    isError: isGetInvitationsError,
    error: getInvitationsError,
  } = useGetInvitedQuery();

  const dispatch = useDispatch();
  const [showContacts, setShowContacts] = useState(false);
  const [selectedContact, setSelectedContact] = useState<Contact | undefined>(
    undefined,
  );
  const [trigger, result] = useLazyGetOneThreadQuery();

  const [invite, { data: invitedUserId, isLoading, error, reset }] =
    useInviteUserMutation();

  useEffect(() => {
    if (threadToShare?.threadId) {
      trigger(threadToShare.threadId, true);
    }
  }, [trigger, threadToShare]);

  let invitedMap: Record<string, string> = {};
  let normalizedList: Contact[] = [];
  for (const { invitedUser, invitedUserDisplayName } of invited || []) {
    if (!invitedUser || !invitedUserDisplayName) {
      continue;
    }
    const userId = invitedUser;
    if (!invitedMap[userId]) {
      normalizedList = [
        ...normalizedList,
        { userId, displayName: invitedUserDisplayName },
      ];
    }
    invitedMap[userId] = invitedUserDisplayName;
  }
  const successMessage = showContacts
    ? "The invitation is sent to the user"
    : "The invitation link is copied to clipboard";
  // TODO for sending email, the message will be different

  useEffect(() => {
    if (invitedUserId) {
      const inviteUrl = `${process.env.REACT_APP_APPLICATION_ROOT}/#/invite/${invitedUserId}`; //temporary use has access to only that thread , no need to specify it
      navigator.clipboard.writeText(inviteUrl).then((_) => {
        console.log(`${inviteUrl} copied to clipboard`);
        // closeDialog();
      });
    }
  }, [invitedUserId]);

  function closeDialog() {
    reset();
    setShowContacts(false);
    dispatch(removeThreadToShare());
  }

  async function getInviteLink() {
    if (!threadToShare || !result?.data) {
      return;
    }
    try {
      await invite({
        threadId: threadToShare.threadId,
        url: result.data.siteurl,
      });
    } catch (error: any) {
      console.error("Error when sharing the invite link");
    }
  }

  async function inviteContact() {
    try {
      if (!threadToShare || !result?.data) {
        return;
      }
      await invite({
        threadId: threadToShare.threadId,
        url: result.data.siteurl,
        invitedUser: selectedContact?.userId,
      });
    } catch (error: any) {
      console.error("Error when sending the invictaion to the user");
    }
  }

  const Buttons = () => {
    if (showContacts && normalizedList && normalizedList.length > 0) {
      return (
        <Button
          variant="contained"
          color="primary"
          disabled={!selectedContact || isLoading}
          onClick={inviteContact}
        >
          {isLoading ? "Sending..." : "Send"}
        </Button>
      );
    }
    if (!invitedUserId && !error) {
      return (
        <>
          <Button
            variant="contained"
            color="primary"
            onClick={getInviteLink}
            disabled={isLoading}
          >
            {isLoading ? "Copying..." : "Copy Link"}
          </Button>
          <Button
            variant="contained"
            color="primary"
            onClick={() => setShowContacts(true)}
            disabled={isLoading}
            sx={{ ml: 1 }}
          >
            Contacts
          </Button>
        </>
      );
    }
    return null;
  };
  let errMsg: string | undefined;
  if (error) {
    if ("status" in error) {
      errMsg = (error as any).data.message;
    } else {
      errMsg = error.message;
    }
  }
  return (
    <Dialog
      open={!!threadToShare}
      onClose={closeDialog}
    >
      <DialogTitle>Share the discussion</DialogTitle>
      <DialogContent>
        <p>Copy the link or share with your contacts</p>
        {showContacts && normalizedList && normalizedList.length > 0 && (
          <ContactsAutocomplete
            contacts={normalizedList}
            onSelectedContact={setSelectedContact}
          />
        )}
        <div className={"alertMessages"}>
          <Alert 
            severity="success" 
            icon={<CheckCircleIcon />}
            sx={{ display: invitedUserId ? 'flex' : 'none', mb: 1 }}
          >
            <strong>{successMessage}</strong>
          </Alert>
          <Alert 
            severity="error" 
            icon={<ErrorIcon />}
            sx={{ display: error ? 'flex' : 'none', mb: 1 }}
          >
            <strong>{errMsg}</strong>
          </Alert>
          <Alert 
            severity="warning" 
            icon={<WarningIcon />}
            sx={{ 
              display: showContacts && (!normalizedList || normalizedList.length === 0) ? 'flex' : 'none',
              mb: 1 
            }}
          >
            <div>
              <strong>You don't have any contacts yet</strong>
              <br />
              Send the invitation link to someone you know
            </div>
          </Alert>
        </div>
      </DialogContent>
      <DialogActions>
        <Buttons />
        <Button onClick={closeDialog} disabled={isLoading} sx={{ ml: 1 }}>
          Close
        </Button>
      </DialogActions>
    </Dialog>
  );
}
