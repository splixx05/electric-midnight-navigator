// -----------------------------------------------------------------------------
// Google OAuth
// -----------------------------------------------------------------------------

export async function getGoogleToken(interactive = false) {
  try {
    const result = await chrome.identity.getAuthToken({
      interactive,
      enableGranularPermissions: true,
    });

    if (!result?.token) {
      throw new Error("Google authentication did not return a token.");
    }

    return result.token;
  } catch (error) {
    console.error("[Google Auth] Failed to get token:", error);
    throw error;
  }
}

// -----------------------------------------------------------------------------
// API request helper
// -----------------------------------------------------------------------------

export async function googleFetch(url, options = {}) {
  const token = await getGoogleToken(false);

  const response = await fetch(url, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  if (response.ok) {
    return response;
  }

  // Token may have expired or been revoked.
  if (response.status === 401) {
    await chrome.identity.removeCachedAuthToken({
      token,
    });

    const retryToken = await getGoogleToken(true);

    return fetch(url, {
      ...options,
      headers: {
        Authorization: `Bearer ${retryToken}`,
        "Content-Type": "application/json",
        ...options.headers,
      },
    });
  }

  const errorText = await response.text();

  throw new Error(
    `Google API request failed (${response.status}): ${errorText}`,
  );
}
