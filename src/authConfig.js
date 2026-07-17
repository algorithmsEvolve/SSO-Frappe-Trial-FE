export const OAUTH_CONFIG = {
  clientId: "bjgsfoprfl",
  clientSecret: "db66b25ce9",
  frappeUrl: "http://frappe.iarpi.orb.local",
  redirectUri: "http://localhost:5173/callback",
  scope: "openid all",
};

export const getAuthorizeUrl = () => {
  const params = new URLSearchParams({
    client_id: OAUTH_CONFIG.clientId,
    redirect_uri: OAUTH_CONFIG.redirectUri,
    response_type: "code",
    scope: OAUTH_CONFIG.scope,
    state: crypto.randomUUID(),
  });
  return `${OAUTH_CONFIG.frappeUrl}/api/method/frappe.integrations.oauth2.authorize?${params.toString()}`;
};
