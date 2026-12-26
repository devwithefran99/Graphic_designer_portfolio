import nodemailer from "nodemailer";
import { getSettings } from "./settings";

const oneLine = (value) => String(value).replace(/\s+/g, " ").trim();

/**
 * Emails a new contact-form message to the contact address from Settings.
 * Needs GMAIL_USER and GMAIL_APP_PASSWORD (a Google "App password").
 * Never throws: the message is already saved in the dashboard by now.
 */
export async function sendMessageAlert({ name, email, projectType, message }) {
  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;

  if (!user || !pass) {
    console.warn(
      "Email alert skipped: GMAIL_USER / GMAIL_APP_PASSWORD are not set."
    );
    return;
  }

  try {
    const { contactEmail } = await getSettings();

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      // Google shows app passwords in groups separated by spaces.
      auth: { user, pass: pass.replace(/\s/g, "") },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    });

    await transporter.sendMail({
      from: { name: "Portfolio contact form", address: user },
      to: contactEmail,
      replyTo: { name: oneLine(name), address: email },
      subject: `New message from ${oneLine(name)}`,
      text: [
        `Name: ${oneLine(name)}`,
        `Email: ${email}`,
        `Project type: ${oneLine(projectType) || "-"}`,
        "",
        message,
        "",
        "Reply to this email to answer directly.",
      ].join("\n"),
    });
  } catch (error) {
    console.error("Could not send the email alert:", error?.message);
  }
}
