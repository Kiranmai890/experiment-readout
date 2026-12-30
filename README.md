# Lift

Compare two checkout flows and decide whether the conversion gain clears your minimum worthwhile effect.

[Open the interactive demo](https://kiranmai890.github.io/experiment-readout/)

## Method

For independent groups at a fixed sample size, estimate the absolute difference between two conversion rates. The unpooled normal 95% interval uses 1.96 standard errors. Require at least ten purchases and ten non-purchases in each group. Check guardrails and assignment quality separately. Repeated peeking invalidates this interpretation.

## Run locally

Open index.html directly in a modern browser. All calculations stay on the device. Reset example restores the initial inputs.

Run `node test.js` with Node.js 18 or later. No packages or API keys are required. The tests exercise the logic in model.js independently of the interface in app.js.
