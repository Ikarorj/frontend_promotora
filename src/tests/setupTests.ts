import "@testing-library/jest-dom";

import {
  TextEncoder,
  TextDecoder,
} from "util";

global.TextEncoder = TextEncoder;

// @ts-expect-error
global.TextDecoder = TextDecoder;

// Mock para authService.ts
jest.mock("../services/authService", () => ({
  loginRequest: jest.fn(async (email: string, password: string) => {
    if (email === "user@example.com" && password === "Admin@123") {
      return { token: "mock-token-123" };
    }
    throw new Error("Unauthorized");
  }),
}));
