import { initPlasmicLoader } from "@plasmicapp/loader-nextjs";
import { SupabaseMagicLinkForm } from "@/components/auth/SupabaseMagicLinkForm";

export const PLASMIC = initPlasmicLoader({
  projects: [
    {
      id: "3YFPgVvVD4R8pkEuxoS2WP",
      token: "wApdOTk6b13FhJS0UpwZy8mVILHBYU9Bjjo8P7wuDQXy4MEQLA1UCXzmisQOLarZgxlWUWY7T8kP99JbQ7A",
    },
  ],

  // By default Plasmic will use the last published version of your project.
  // For development, you can set preview to true, which will use the unpublished
  // project, allowing you to see your designs without publishing.  Please
  // only use this for development, as this is significantly slower.
  preview: process.env.PLASMIC_PREVIEW === "true",
});

// You can register any code components that you want to use here; see
// https://docs.plasmic.app/learn/code-components-ref/
// And configure your Plasmic project to use the host url pointing at
// the /plasmic-host page of your nextjs app (for example,
// http://localhost:3000/plasmic-host).  See
// https://docs.plasmic.app/learn/app-hosting/#set-a-plasmic-project-to-use-your-app-host

PLASMIC.registerComponent(SupabaseMagicLinkForm, {
  name: "SupabaseMagicLinkForm",
  displayName: "Supabase Magic Link Form",
  description: "Email-only sign-in and account creation using Supabase magic links.",
  section: "Authentication",
  styleSections: true,
  props: {
    emailLabel: {
      type: "string",
      defaultValue: "Email address",
      displayName: "Email label",
    },
    inputPlaceholder: {
      type: "string",
      defaultValue: "you@example.com",
      displayName: "Email placeholder",
    },
    buttonLabel: {
      type: "string",
      defaultValue: "Send sign-in link",
      displayName: "Button label",
    },
    sentMessage: {
      type: "string",
      defaultValue:
        "If this email can be used, we’ll send a secure sign-in link. Open it to continue.",
      displayName: "Confirmation message",
    },
    retryLabel: {
      type: "string",
      defaultValue: "Use a different email",
      displayName: "Try again label",
    },
  },
});
