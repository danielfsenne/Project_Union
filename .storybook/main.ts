import type { StorybookConfig } from "@storybook/react-vite";
import path from "path";
import { mergeConfig } from "vite";

const config: StorybookConfig = {
  stories: ["../src/**/*.stories.@(js|jsx|mjs|ts|tsx)"],
  addons: [
    "@storybook/addon-links",
    "@storybook/addon-essentials",
    "@storybook/addon-interactions",
  ],
  framework: {
    name: "@storybook/react-vite",
    options: {},
  },
  docs: {
    autodocs: "tag",
  },
  async viteFinal(config) {
    return mergeConfig(config, {
      define: {
        "process.env": "{}",
        "process.env.NODE_ENV": JSON.stringify("development"),
      },
      resolve: {
        alias: [
          {
            find: /^@\/lib\/supabase$/,
            replacement: path.resolve(__dirname, "../src/__mocks__/supabase.ts"),
          },
          {
            find: "next/link",
            replacement: path.resolve(__dirname, "../src/__mocks__/next-link.tsx"),
          },
          {
            find: "next/navigation",
            replacement: path.resolve(__dirname, "../src/__mocks__/next-navigation.ts"),
          },
          {
            find: "@",
            replacement: path.resolve(__dirname, "../src"),
          },
        ],
      },
    });
  },
};

export default config;
