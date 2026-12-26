// config/installGuides.js
// Install steps shown on /apk. The English edition has no APK: Android installs through Chrome.

export const ANDROID_PWA_STEPS = [
  { title: "Open in Chrome", description: "Tap the install button for Android on the app you want. The web app opens in Chrome." },
  { title: "Open the Chrome menu", description: "Tap the three-dot icon in the top right corner of Chrome." },
  { title: "Choose Install app", description: "Choose \"Install app\" or \"Add to Home screen\"." },
  { title: "Confirm", description: "Tap \"Install\" in the pop-up that appears." },
  { title: "Done", description: "The app icon appears on your home screen and opens like a regular app. No need to allow installs from unknown sources." }
];

export const IOS_STEPS = [
  { title: "Open in Safari", description: "Open the app link in Safari (it has to be Safari, not another browser)." },
  { title: "Tap Share", description: "Tap the Share icon (a square with an arrow pointing up) in the Safari toolbar." },
  { title: "Add to Home Screen", description: "Choose \"Add to Home Screen\" from the list of options." },
  { title: "Add", description: "Tap \"Add\" in the top right corner to confirm." },
  { title: "Done", description: "The app icon appears on your Home Screen, ready to open any time." }
];

export const WINDOWS_STEPS = [
  { title: "Open the Windows link", description: "Click the Windows button on the app you want to install. You will be taken to the web app." },
  { title: "Install from the browser", description: "In Chrome or Edge, click the install icon (a monitor with a down arrow) in the address bar." },
  { title: "Choose Install", description: "Confirm by clicking \"Install\" in the pop-up." },
  { title: "Done", description: "The app is installed like a Windows program and appears in the Start Menu and on the Desktop." }
];
