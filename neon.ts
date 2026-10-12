import { defineConfig } from "@neon/config/v1";

export default defineConfig({
  functions: {
    inquiries: {
      name: "Inquiry & Notification Processor",
      source: "functions/inquiries/index.ts",
    },
  },
  buckets: {
    attachments: {
      access: "public_read",
    },
  },
});
