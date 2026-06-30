const msalConfig = {
  auth: {
    clientId: "9effad9b-4158-4e76-b432-954b4ec357cc",
    authority: "https://ciamtnttest1.ciamlogin.com/9ee36308-dd6d-4093-949b-605ff754a9f0/SignUpSignIn",
    redirectUri: "http://localhost:3000"
  }
};

const msalInstance = new msal.PublicClientApplication(msalConfig);

async function login() {
  const response = await msalInstance.loginPopup({
    scopes: ["openid", "profile"]
  });

  document.getElementById("output").innerText =
    JSON.stringify(response.idTokenClaims, null, 2);
}

function logout() {
  msalInstance.logoutPopup();
}