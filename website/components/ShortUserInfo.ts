import { SubscriptionInfo } from "../../src/app/types";

export class ShortUserInfo extends HTMLElement {
  constructor() {
    super();
  }

  createElement() {
    const subscriptionInfoStr = localStorage.getItem("subscriptionInfo");
    const subscriptionInfo: SubscriptionInfo | null =
      subscriptionInfoStr && JSON.parse(subscriptionInfoStr);
    const title = subscriptionInfo
      ? `Hello, ${subscriptionInfo.displayName.split(" ")[0]}`
      : "Login";
    const link = document.createElement("div");
    link.innerHTML = `<a href="./app.html">${title}</a>`;
    return link.firstElementChild;
  }
  connectedCallback() {
    const shadow = this.attachShadow({ mode: "open" });
    shadow.appendChild(this.createElement()!);
  }
}

customElements.define("short-userinfo", ShortUserInfo);
