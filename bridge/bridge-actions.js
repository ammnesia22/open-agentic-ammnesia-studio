// Shares only the public catalog read with other agent sites. It returns exactly
// what the public page shows (skill names, summaries, prices), so every origin
// may call it. Writes are never shared.
import { App } from "../script.js";
class BridgeActions {
  static registerActions(actions) {
    actions.register({
      name: "get_studio_state", effect: "read", availability: "bridge", callerOrigins: ["*"],
      description: "Read the public Ammnesia Studio skill catalog with prices and what the site cannot do. Changes nothing.",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => App.page.getState()
    });
  }
}
export const registerActions = BridgeActions.registerActions;
