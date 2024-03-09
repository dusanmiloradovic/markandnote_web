import {
  ChosenThread,
  ThreadInfo,
  ThreadInfoDisplay,
  UserInfo,
} from "../types";

interface ExtensionPayload<T> {
  payload: T;
  messageCode: string;
  payloadKey: string;
}

async function sendToExtension<T>(obj: ExtensionPayload<T>) {
  const docbookmarkExtensionId = localStorage.getItem("extensionId");
  if (!docbookmarkExtensionId) {
    console.log(
      `Could not find an extension to send the ${obj.messageCode} message to`,
    );
    return;
  }
  try {
    await chrome.runtime.sendMessage(docbookmarkExtensionId!, {
      message: obj.messageCode,
      [obj.payloadKey]: obj.payload,
    });
  } catch (error) {
    console.error(
      `error when sending the ${obj.messageCode} information to the extension`,
      error,
    );
  }
}

export async function sendLoginInfoToExtension(userInfo: UserInfo) {
  await sendToExtension({
    messageCode: "login",
    payload: userInfo,
    payloadKey: "userInfo",
  });
}

export async function sendLogoffToExtension() {
  await sendToExtension({
    messageCode: "login",
    payload: undefined,
    payloadKey: "userInfo",
  });
}

export async function sendChosenThreadToExtension(chosenThread: ChosenThread) {
  await sendToExtension({
    messageCode: "chosenThread",
    payload: chosenThread,
    payloadKey: "chosenThread",
  });
}

export async function sendThreadDeletedToExtension(
  threadInfo: ThreadInfoDisplay,
) {
  await sendToExtension({
    messageCode: "removeThread",
    payload: threadInfo,
    payloadKey: "removeThread",
  });
}
