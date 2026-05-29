import type { Config } from "jest";

const config: Config = {
  preset: "ts-jest",

  testEnvironment: "jsdom",

  setupFilesAfterEnv: [
    "<rootDir>/src/tests/setupTests.ts",
  ],

  moduleNameMapper: {
    "\\.(css|scss)$":
      "identity-obj-proxy",
  },

  transform: {
    "^.+\\.(ts|tsx)$": [
      "ts-jest",
      {
        tsconfig: {
          module: "ESNext",
          moduleResolution: "bundler",
          jsx: "react-jsx",
        },
      },
    ],
  },
};

export default config;
