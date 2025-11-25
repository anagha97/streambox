// services/auth.service.ts

// We'll still call a real online API so everything is "through services"
const AUTH_BASE_URL = "https://reqres.in/api";

// Toggle this to false later if you actually want strict auth
const DEMO_IGNORE_AUTH_ERRORS = true;

export type AuthUser = {
  email: string;
  name: string;
};

export type AuthResult =
  | { success: true; user: AuthUser }
  | { success: false; message: string };

export async function loginWithOnlineApi(
  rawEmail: string,
  rawPassword: string
): Promise<AuthResult> {
  const email = rawEmail.trim();
  const password = rawPassword.trim();

  try {
    console.log("[auth] Login request →", { email });

    const res = await fetch(`${AUTH_BASE_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    let data: any = null;
    try {
      data = await res.json();
    } catch {
      // ignore JSON parse errors
    }

    console.log("[auth] Login response →", res.status, data);

    if (!res.ok) {
      // Here is where your backend says "Missing API key".
      console.warn("[auth] Auth API returned error, using demo behavior.", data);

      if (DEMO_IGNORE_AUTH_ERRORS) {
        // ✅ DEMO: allow login anyway, but log the backend error.
        const nameFromEmail = email.split("@")[0] || "User";
        return {
          success: true,
          user: { email, name: nameFromEmail },
        };
      }

      // Strict mode (if you ever disable demo mode)
      return {
        success: false,
        message: "Invalid email or password.",
      };
    }

    // Success from API
    const nameFromEmail = email.split("@")[0] || "User";

    return {
      success: true,
      user: {
        email,
        name: nameFromEmail,
      },
    };
  } catch (error) {
    console.error("[auth] Network/login error:", error);
    if (DEMO_IGNORE_AUTH_ERRORS) {
      // Even if network fails completely, still log the user in for demo
      const nameFromEmail = email.split("@")[0] || "User";
      return {
        success: true,
        user: { email, name: nameFromEmail },
      };
    }

    return {
      success: false,
      message: "Unable to reach the login service. Please try again.",
    };
  }
}

export async function signupWithOnlineApi(
  name: string,
  rawEmail: string,
  rawPassword: string
): Promise<AuthResult> {
  const email = rawEmail.trim();
  const password = rawPassword.trim();

  try {
    console.log("[auth] Signup request →", { email });

    const res = await fetch(`${AUTH_BASE_URL}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    let data: any = null;
    try {
      data = await res.json();
    } catch {
      // ignore JSON parse errors
    }

    console.log("[auth] Signup response →", res.status, data);

    if (!res.ok) {
      console.warn("[auth] Signup API returned error, using demo behavior.", data);

      if (DEMO_IGNORE_AUTH_ERRORS) {
        // DEMO: assume signup is fine, even if API complains.
        return {
          success: true,
          user: { email, name },
        };
      }

      return {
        success: false,
        message: "Failed to create account. Please check your details and try again.",
      };
    }

    return {
      success: true,
      user: {
        email,
        name,
      },
    };
  } catch (error) {
    console.error("[auth] Network/signup error:", error);
    if (DEMO_IGNORE_AUTH_ERRORS) {
      return {
        success: true,
        user: { email, name },
      };
    }

    return {
      success: false,
      message: "Unable to reach the signup service. Please try again.",
    };
  }
}
