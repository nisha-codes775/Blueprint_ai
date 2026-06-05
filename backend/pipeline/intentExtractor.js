export async function extractIntent(userPrompt) {

  return {
    appName: "CRM Platform",
    appType: "CRM",
    features: [
      "login",
      "dashboard",
      "payments"
    ],
    roles: [
      "admin",
      "user"
    ],
    pages: [
      "dashboard",
      "billing",
      "login"
    ]
  };

}