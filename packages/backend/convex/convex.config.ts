import resend from '@convex-dev/resend/convex.config';
import { defineApp } from 'convex/server';
import betterAuth from './betterAuth/convex.config';

const app = defineApp() as ReturnType<typeof defineApp>;
app.use(betterAuth);
app.use(resend);

export default app;
