# Call Traceback Filler (prototype)

Fills the National Do Not Call List complaint form from your Community Call Traceback log.

## Privacy

- Reads only your own log and details from the site's page, and stores them in the extension's local storage.
- Makes no network requests. Nothing is uploaded or shared.
- Runs only on this project's site and on lnnte-dncl.gc.ca.
- Never submits anything. You review every step and press Submit yourself.

## Install (Chrome / Edge)

1. Download this repo as a ZIP from GitHub and unzip it.
2. Open chrome://extensions and turn on Developer mode.
3. Choose Load unpacked and select the `extension` folder.

## Install (Firefox)

1. Open about:debugging, choose This Firefox, then Load Temporary Add-on.
2. Select `extension/manifest.json`. Temporary add-ons last until Firefox restarts.

## Use

1. Open the site, save your details, and log a call. The extension syncs automatically while the site is open.
2. Open the Do Not Call List complaint form.
3. Click the extension icon, pick the call, and press Fill this page.
4. Repeat on each step of the form. Fields it could not match are listed so you can fill them by hand.

## Status

Prototype. It matches fields by their visible labels, so some may need adjusting after testing on the live form. Please open an issue with the step name and the labels that were missed.
