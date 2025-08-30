// main.js
import { OktaAuth } from "https://cdn.jsdelivr.net/npm/@okta/okta-auth-js/+esm";

// Initialize OktaAuth with your app details
const oktaAuth = new OktaAuth({
  clientId: "0oaumq1r3bqU1zG8s697",   // replace with your app's Client ID
  issuer: "https://trial-6298068.okta.com/oauth2/default",
  redirectUri: "http://localhost:3000",
  scopes: ["openid", "profile", "email"],
  pkce: true
});

// Handle login button
document.getElementById("login-btn").addEventListener("click", async () => {
  await oktaAuth.token.getWithRedirect();  // starts /authorize PKCE flow
});

// Handle redirect callback after login
if (window.location.search.includes("code=")) {
  try {
    const { tokens } = await oktaAuth.token.parseFromUrl();
    oktaAuth.tokenManager.setTokens(tokens);
    console.log("✅ Logged in!");
    console.log("ID Token:", tokens.idToken);
    document.body.innerHTML = `<h2>Welcome, ${tokens.idToken.claims.name}</h2>`;
  } catch (err) {
    console.error("Error parsing tokens", err);
  }
}
