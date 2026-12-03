import { NextResponse } from "next/server";
import { z } from "zod";

export const runtime = "nodejs";

const MAIL_API_TIMEOUT_MS = 15_000;
const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX_REQUESTS = 5;

const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

const TELEPHONE_REGEX = /^[+\d\s().-]{7,35}$/;

const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Please enter your full name.")
    .max(120, "Full name must be 120 characters or fewer."),
  email: z
    .string()
    .trim()
    .toLowerCase()
    .pipe(z.email("Please enter a valid email address.").max(254)),
  telephone: z
    .string()
    .trim()
    .max(35, "Telephone number is too long.")
    .optional()
    .default("")
    .refine(
      (val) =>
        val === "" ||
        (TELEPHONE_REGEX.test(val) && val.replace(/\D/g, "").length >= 6),
      { message: "Please enter a valid telephone number." },
    ),
  subject: z
    .string()
    .trim()
    .min(2, "Please enter a subject.")
    .max(160, "Subject must be 160 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(10, "Please enter a message of at least 10 characters.")
    .max(5000, "Message must be 5000 characters or fewer."),
  website: z.string().optional().default(""),
});

function getClientIp(request: Request): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    return forwardedFor.split(",")[0].trim();
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();

  if (rateLimitStore.size > 500) {
    for (const [key, entry] of rateLimitStore.entries()) {
      if (entry.resetAt <= now) {
        rateLimitStore.delete(key);
      }
    }
  }

  const existing = rateLimitStore.get(ip);
  if (!existing || existing.resetAt <= now) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (existing.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }

  existing.count += 1;
  return false;
}

function sanitizeSingleLine(value: string): string {
  return value.replace(/[\r\n\t]+/g, " ").trim();
}

function isValidHttpUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  const clientIp = getClientIp(request);
  if (isRateLimited(clientIp)) {
    return NextResponse.json(
      { error: "Too many requests. Please wait a moment and try again." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 },
    );
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0]?.message;
    return NextResponse.json(
      { error: firstIssue || "Please check the form fields and try again." },
      { status: 400 },
    );
  }

  const data = parsed.data;

  // Honeypot check for automated spam bots
  if (data.website.trim().length > 0) {
    return NextResponse.json(
      { error: "Unable to process request." },
      { status: 400 },
    );
  }

  const mailApiUrl = process.env.MAIL_API_URL?.trim() || "";
  const mailApiKey = process.env.MAIL_API_KEY?.trim() || "";
  const receiverEmail =
    process.env.CONTACT_RECEIVER_EMAIL?.trim() || "info@consmarine.com";

  if (
    !mailApiUrl ||
    !mailApiKey ||
    mailApiUrl === "YOUR_ACTUAL_MAIL_API_ENDPOINT" ||
    mailApiKey === "YOUR_MAIL_API_KEY" ||
    !isValidHttpUrl(mailApiUrl)
  ) {
    console.error("Mail API configuration is missing or invalid.");
    return NextResponse.json(
      {
        error:
          "We couldn't send your message right now. Please try again or contact us directly by email.",
      },
      { status: 503 },
    );
  }

  const payload = {
    to: receiverEmail,
    fullName: sanitizeSingleLine(data.fullName),
    email: data.email,
    telephone: sanitizeSingleLine(data.telephone),
    subject: sanitizeSingleLine(data.subject),
    message: data.message,
  };

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), MAIL_API_TIMEOUT_MS);

  try {
    const upstreamResponse = await fetch(mailApiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${mailApiKey}`,
      },
      body: JSON.stringify(payload),
      signal: controller.signal,
      cache: "no-store",
    });

    const contentType = upstreamResponse.headers.get("content-type") || "";
    let upstreamResult: unknown = null;

    if (contentType.toLowerCase().includes("application/json")) {
      try {
        upstreamResult = await upstreamResponse.json();
      } catch {
        upstreamResult = null;
      }
    } else {
      await upstreamResponse.text().catch(() => "");
    }

    if (!upstreamResponse.ok) {
      if (upstreamResponse.status === 401 || upstreamResponse.status === 403) {
        console.error(
          "Mail API authentication error. Status:",
          upstreamResponse.status,
        );
      } else {
        console.error(
          "Mail API request failed. Status:",
          upstreamResponse.status,
        );
      }
      return NextResponse.json(
        {
          error:
            "We couldn't send your message right now. Please try again or contact us directly by email.",
        },
        { status: 502 },
      );
    }

    if (
      !contentType.toLowerCase().includes("application/json") ||
      upstreamResult === null ||
      typeof upstreamResult !== "object"
    ) {
      console.error("Mail API returned a non-JSON or empty response.");
      return NextResponse.json(
        {
          error:
            "We couldn't send your message right now. Please try again or contact us directly by email.",
        },
        { status: 502 },
      );
    }

    const resultObj = upstreamResult as Record<string, unknown>;
    if (
      resultObj.success === false ||
      resultObj.ok === false ||
      (typeof resultObj.error === "string" && resultObj.error.length > 0)
    ) {
      console.error("Mail API reported a delivery failure.");
      return NextResponse.json(
        {
          error:
            "We couldn't send your message right now. Please try again or contact us directly by email.",
        },
        { status: 502 },
      );
    }

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    if (error instanceof Error && error.name === "AbortError") {
      console.error("Mail API request timed out.");
      return NextResponse.json(
        {
          error:
            "We couldn't send your message right now. Please try again or contact us directly by email.",
        },
        { status: 504 },
      );
    }

    console.error(
      "Mail API network error:",
      error instanceof Error ? error.name : "UnknownError",
    );
    return NextResponse.json(
      {
        error:
          "We couldn't send your message right now. Please try again or contact us directly by email.",
      },
      { status: 502 },
    );
  } finally {
    clearTimeout(timeoutId);
  }
}
