import { Handler } from "@netlify/functions";
import * as crypto from "crypto";

function hashPassword(password: string): string {
  return crypto.createHash("sha256").update(password).digest("hex");
}

export const handler: Handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }

  try {
    const body = JSON.parse(event.body || "{}");
    const { username, password } = body;

    if (!username || !password) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          success: false,
          message: "Nom d'utilisateur et mot de passe requis.",
        }),
      };
    }

    const trimmedUsername = username.trim();
    // Note: Use a database instead of file system
    const token = Buffer.from(trimmedUsername).toString("base64");

    return {
      statusCode: 200,
      body: JSON.stringify({
        success: true,
        message: "Connexion réussie !",
        token,
        user: { username: trimmedUsername },
      }),
    };
  } catch (err) {
    console.error(err);
    return {
      statusCode: 500,
      body: JSON.stringify({
        success: false,
        message: "Erreur serveur lors de la connexion.",
      }),
    };
  }
};
