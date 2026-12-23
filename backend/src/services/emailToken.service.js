import { generateOneTimeToken } from "../utils/generate.util.js";
import { sendEmail } from "./sendEmail.service.js";

export const clientLink = (path, token) => {
  const clientUrl = process.env.CLIENT_URL || process.env.VERIFICATION_URL;
  if (!clientUrl) throw new Error("CLIENT_URL or VERIFICATION_URL is not configured");

  const url = new URL(clientUrl);
  if (!["http:", "https:"].includes(url.protocol)) throw new Error("Verification URL must use HTTP or HTTPS");
  url.pathname = `${url.pathname.replace(/\/$/, "")}/${path}`;
  url.searchParams.set("token", token);
  return url.toString();
};

export const sendVerificationEmail = async (user) => {
  const { token, tokenHash } = generateOneTimeToken();
  user.emailVerificationTokenHash = tokenHash;
  user.emailVerificationExpires = new Date(Date.now() + 60 * 60 * 1000);
  await user.save();

  await sendEmail({
    action: "verify-account",
    receiverEmail: user.email,
    link: clientLink("verify-email", token),
  });
};
