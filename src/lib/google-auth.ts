import { makeRedirectUri } from "expo-auth-session";
import * as WebBrowser from "expo-web-browser";

import { supabase } from "@/lib/supabase";

/**
 * Google sign-in through Supabase's browser OAuth flow (dev only: no native Google SDK).
 * Supabase redirects back to the app with the session tokens in the URL.
 */

// Closes the auth popup on web. Does nothing on iOS and Android.
WebBrowser.maybeCompleteAuthSession();

/**
 * Reads params from both the query (?error=...) and the fragment (#access_token=...).
 * Same job as expo-auth-session's QueryParams.getQueryParams, which SDK 58 no longer exports.
 */
function getUrlParams(url: string): Record<string, string> {
  const [beforeHash, hash = ""] = url.split("#");
  const query = beforeHash.split("?")[1] ?? "";
  return {
    ...Object.fromEntries(new URLSearchParams(query)),
    ...Object.fromEntries(new URLSearchParams(hash)),
  };
}

/**
 * Opens Google sign-in in the browser and saves the Supabase session.
 * Returns the session, or null if the user closed the browser.
 * Throws on any other failure.
 */
export async function signInWithGoogle() {
  // Expo Go: exp://<host>:<port>. Dev build: longhornstudies://
  // This exact URL must be allowed under Supabase → Authentication → URL Configuration.
  const redirectTo = makeRedirectUri();
  console.log("[google-auth] redirectTo:", redirectTo);

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: { redirectTo, skipBrowserRedirect: true },
  });
  if (error) throw new Error(`Google sign-in failed to start: ${error.message}`);
  if (!data.url) throw new Error("Google sign-in failed to start: Supabase returned no URL.");

  console.log("auth url:", data.url);
  const result = await WebBrowser.openAuthSessionAsync(data.url, redirectTo);
  if (result.type === "cancel" || result.type === "dismiss") return null;
  if (result.type !== "success") {
    throw new Error(`Google sign-in did not finish (browser result: ${result.type}).`);
  }

  // Tokens come back in the URL fragment (#access_token=...).
  const params = getUrlParams(result.url);
  if (params.error) {
    throw new Error(`Google sign-in was rejected: ${params.error_description ?? params.error}`);
  }

  const { access_token, refresh_token } = params;
  if (!access_token || !refresh_token) {
    throw new Error(
      "Google sign-in returned no tokens. Check that the redirect URL logged above is in Supabase's allowed redirect URLs."
    );
  }

  const { data: sessionData, error: sessionError } = await supabase.auth.setSession({
    access_token,
    refresh_token,
  });
  if (sessionError) throw new Error(`Could not save the Google session: ${sessionError.message}`);

  return sessionData.session;
}
