import { Handler } from "@netlify/functions";
import * as crypto from "crypto";

const DATA_DIR = "/tmp/data";

interface User {
  username: string;
  passwordHash: string;
}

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
    if (trimmedUsername.length < 3) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          success: false,
          message: "Le nom d'utilisateur doit contenir au moins 3 caractères.",
        }),
      };
    }

    if (password.length < 4) {
      return {
        statusCode: 400,
        body: JSON.stringify({
          success: false,
          message: "Le mot de passe doit contenir au moins 4 caractères.",
        }),
      };
    }

    // Note: On Netlify, use a database instead of file system
    // This is a placeholder - you'll need to configure a database
    const token = Buffer.from(trimmedUsername).toString("base64");

    return {
      statusCode: 200,
      body: JSON.stringify({
        success: true,
        message: "Inscription réussie !",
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
        message: "Erreur serveur lors de l'inscription.",
      }),
    };
  }
};
