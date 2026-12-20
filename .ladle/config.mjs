/** @type {import('@ladle/react').UserConfig} */
export default {
  stories: "stories/**/*.stories.{ts,tsx}",
  defaultStory: "app-shell--hold-desk-workspace",
  addons: {
    a11y: {
      enabled: true,
    },
    theme: {
      enabled: false,
    },
  },
};
