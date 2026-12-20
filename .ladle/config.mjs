/** @type {import('@ladle/react').UserConfig} */
export default {
  stories: "stories/**/*.stories.{ts,tsx}",
  defaultStory: "workspace--hold-desk-wireframe",
  addons: {
    a11y: {
      enabled: true,
    },
    theme: {
      enabled: false,
    },
  },
};
