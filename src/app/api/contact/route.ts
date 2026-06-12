import { NextResponse } from "next/server";
import { COMPANY } from "@/constants/company";

type ContactPayload = {
  companyName?: unknown;
  phone?: unknown;
};

type ValidationErrors = {
  companyName?: string;
  phone?: string;
};

function validatePayload(payload: ContactPayload) {
  const companyName =
    typeof payload.companyName === "string" ? payload.companyName.trim() : "";
  const phone = typeof payload.phone === "string" ? payload.phone.trim() : "";
  const errors: ValidationErrors = {};

  if (!companyName) {
    errors.companyName = "Company name is required.";
  }

  if (!phone) {
    errors.phone = "Phone is required.";
  } else if (phone.length < 7) {
    errors.phone = "Phone should be at least 7 characters.";
  }

  return {
    companyName,
    phone,
    errors,
  };
}

export async function POST(request: Request) {
  let payload: ContactPayload;

  try {
    payload = (await request.json()) as ContactPayload;
  } catch {
    return NextResponse.json(
      { message: "Invalid request body." },
      { status: 400 },
    );
  }

  const { companyName, phone, errors } = validatePayload(payload);

  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { message: "Validation failed.", errors },
      { status: 400 },
    );
  }

  const botToken = process.env.TELEGRAM_BOT_TOKEN;
  const chatId = process.env.TELEGRAM_CHAT_ID;

  if (!botToken || !chatId) {
    return NextResponse.json(
      { message: "Telegram integration is not configured." },
      { status: 500 },
    );
  }

  const text = [
    "📩 New Website Lead",
    "",
    `🏢 Company: ${companyName}`,
    `📞 Phone: ${phone}`,
    "",
    `Website: ${COMPANY.name}`,
  ].join("\n");

  try {
    const telegramResponse = await fetch(
      `https://api.telegram.org/bot${botToken}/sendMessage`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: chatId,
          text,
        }),
      },
    );

    if (!telegramResponse.ok) {
      return NextResponse.json(
        { message: "Telegram message failed to send." },
        { status: 502 },
      );
    }
  } catch {
    return NextResponse.json(
      { message: "Telegram message failed to send." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}
