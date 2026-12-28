// What the website needs to know to show sign-in and checkout. Billing stays hidden until both
// Clerk and Stripe keys are set for this environment (production has neither yet).
const { enabled, send } = require('./_lib/clients');

module.exports = (req, res) => send(res, 200, {
  billing: enabled(),
  // Only ever hand out a publishable key; a secret key pasted here by mistake must never reach the browser.
  publishableKey: enabled() && /^pk_(live|test)_/.test(process.env.CLERK_PUBLISHABLE_KEY || '') ? process.env.CLERK_PUBLISHABLE_KEY : null,
});
