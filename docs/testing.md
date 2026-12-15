# Testing Model Highlight

Run `npm test` from a source checkout using Node.js 22 or 24. The tests use Node's built-in test runner and a small in-memory DSH host. No package install, provider account or network access is needed.

## Browser checks

Use a separate DSH Web test profile with a mock provider and an empty draft. Install the local archive and restart the test service. Do not send any messages.

1. Choose a model, set it as daily and reload. Expect one icon and the normal button background.
2. Type a short draft and select the same model through another provider. Expect the icon to stay the same and the provider label to change. Choose **Back to daily** and check the original route, saved effort and unchanged draft.
3. Change only the effort. Check that no tint appears. Switch models and compare all three reminder modes.
4. Try a profile without the saved provider. Verify that the unavailable message appears and no other provider is selected. Set an available model as daily.
5. Compare light and dark modes at 1280, 768, 390 and 320 pixels. On narrow layouts check that the icon stays visible, the menu opens and all settings are reachable.
6. Check the browser console and the mock request counter. Verify zero model calls.

The example images use mock providers, fictional text and a test profile. Both DSH Web 0.2.2-rc.5 and 0.3.0-rc.1 were exercised on Windows. Phone widths were simulated in a browser.
