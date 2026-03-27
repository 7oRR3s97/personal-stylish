import { captureRequestError } from '@sentry/nextjs';
import { initializeSentry } from '@taskly/observability/instrumentation';

export const register = initializeSentry;

export const onRequestError = captureRequestError;
