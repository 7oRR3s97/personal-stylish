import { createEnv } from '@t3-oss/env-nextjs';
import { keys as backend } from '@taskly/backend/keys';

export const env = createEnv({
  extends: [backend()],
  server: {},
  client: {},
  runtimeEnv: {},
});
