import { App } from "./script.js";
class SiteActions {
  static registerActions(actions) {
    actions.register({ name: "get_studio_state", effect: "read",
      description: "Read the Ammnesia Studio skill catalog with prices, current draft briefs, version, and what the site cannot do. Call before answering about skills or prices.",
      inputSchema: { type: "object", properties: {}, additionalProperties: false },
      execute: () => App.page.getState() });
    actions.register({ name: "score_hook", effect: "read",
      description: "Score a short-form content hook from 0 to 100 with concrete improvement notes. Call when the visitor shares a hook or asks how strong it is.",
      inputSchema: { type: "object", additionalProperties: false, required: ["hook"],
        properties: { hook: { type: "string", minLength: 1, maxLength: 300 } } },
      execute: (args) => App.page.scoreHook(args.hook) });
    actions.register({ name: "bug_checklist", effect: "read",
      description: "Return the exact website health and security checklist for a URL the visitor owns. It does not fetch the site. Call when asked to check a website.",
      inputSchema: { type: "object", additionalProperties: false, required: ["url"],
        properties: { url: { type: "string", minLength: 4, maxLength: 500 } } },
      execute: (args) => App.page.bugChecklist(args.url) });
    actions.register({ name: "create_brief", effect: "write",
      description: "Create a visible draft brief on the page for one catalog skill and a stated goal. Use a skillId from website_get_studio_state. This does not buy, publish, or send anything.",
      inputSchema: { type: "object", additionalProperties: false, required: ["skillId", "goal"],
        properties: { skillId: { type: "string", enum: App.page.catalogIds() },
          goal: { type: "string", minLength: 8, maxLength: 400 } } },
      execute: (args) => App.page.createBrief(args) });
  }
}
export const registerActions = SiteActions.registerActions;
