import type { Preview } from '@storybook/nextjs-vite'

import { Inter } from "next/font/google";
import "../app/globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

const preview: Preview = {
  decorators: [
    (Story) => (
      <div className={inter.variable} style={{ fontFamily: "var(--font-inter), sans-serif" }}>
        <Story />
      </div>
    ),
  ],

  parameters: {
    controls: {
      matchers: {
       color: /(background|color)$/i,
       date: /Date$/i,
      },
    },

    a11y: {
      // 'todo' - show a11y violations in the test UI only
      // 'error' - fail CI on a11y violations
      // 'off' - skip a11y checks entirely
      test: 'todo'
    }
  },
};

export default preview;