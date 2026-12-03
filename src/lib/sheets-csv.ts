import type { TriageLabel } from "./triage";

export interface EnquiryRecord {
  id: string;
  timestamp: string;
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
  label: TriageLabel;
}

/**
 * RFC-4180 compliant CSV parser supporting quoted fields, embedded commas,
 * escaped quotes (""), and CRLF/LF newlines.
 */
export function parseCsv(text: string): string[][] {
  const rows: string[][] = [];
  let row: string[] = [];
  let field = "";
  let inQuotes = false;

  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    const next = text[i + 1];

    if (inQuotes) {
      if (ch === '"' && next === '"') {
        field += '"';
        i++;
      } else if (ch === '"') {
        inQuotes = false;
      } else {
        field += ch;
      }
      continue;
    }

    if (ch === '"') {
      inQuotes = true;
    } else if (ch === ",") {
      row.push(field.trim());
      field = "";
    } else if (ch === "\r" && next === "\n") {
      row.push(field.trim());
      if (row.some((cell) => cell.length > 0)) rows.push(row);
      row = [];
      field = "";
      i++;
    } else if (ch === "\n" || ch === "\r") {
      row.push(field.trim());
      if (row.some((cell) => cell.length > 0)) rows.push(row);
      row = [];
      field = "";
    } else {
      field += ch;
    }
  }

  if (field.length > 0 || row.length > 0) {
    row.push(field.trim());
    if (row.some((cell) => cell.length > 0)) rows.push(row);
  }

  return rows;
}

function normalizeLabel(raw: string | undefined): TriageLabel {
  const upper = (raw ?? "").trim().toUpperCase();
  if (upper === "HOT" || upper === "WARM" || upper === "CHECK") {
    return upper;
  }
  return "WARM";
}

export const DEMO_ENQUIRIES: EnquiryRecord[] = [
  {
    id: "demo-1",
    timestamp: "26 Nov 2026, 04:15 PM",
    name: "Chinedu Okafor",
    email: "chinedu.okafor@example.com",
    phone: "0803 456 7890",
    service: "JAMB, Post-UTME & Exam Registration",
    message: "Coming tomorrow at 8:30 AM to complete my UTME registration. NIN and profile code ready.",
    label: "HOT",
  },
  {
    id: "demo-2",
    timestamp: "26 Nov 2026, 02:40 PM",
    name: "Tega Akpovire",
    email: "tega.akpovire@example.com",
    phone: "0809 111 2233",
    service: "Profile Code / Biometric / Portal Issue",
    message: "Sent NIN to 55019 twice since yesterday and no profile code SMS has arrived yet.",
    label: "CHECK",
  },
  {
    id: "demo-3",
    timestamp: "26 Nov 2026, 12:10 PM",
    name: "Eseosa Iguodala",
    email: "eseosa.i@example.com",
    phone: "0812 888 0912",
    service: "High-Speed Printing, Photocopy & Binding",
    message: "How much is spiral binding and colour printing for a 65-page UNIBEN final-year project?",
    label: "WARM",
  },
  {
    id: "demo-4",
    timestamp: "26 Nov 2026, 10:05 AM",
    name: "Osasere Omoregie",
    email: "osasere@example.com",
    phone: "0706 321 4455",
    service: "Document Typing & Online Applications",
    message: "Need to book a slot this afternoon to type my SIWES logbook summary and generate Remita RRR.",
    label: "HOT",
  },
];

export async function fetchEnquiriesFromSheet(): Promise<{
  mode: "live" | "demo";
  enquiries: EnquiryRecord[];
  warning?: string;
}> {
  const webAppUrl = process.env.GOOGLE_SHEET_WEB_APP_URL?.trim();
  const apiToken = process.env.GOOGLE_SHEET_API_TOKEN?.trim();

  if (!webAppUrl || !apiToken) {
    console.info(
      "[NetPoint][Admin] Google Sheets web app URL or API token not set — returning local preview data."
    );
    return {
      mode: "demo",
      enquiries: DEMO_ENQUIRIES,
      warning:
        "Google Sheets connection is not configured yet. Showing preview rows.",
    };
  }

  try {
    const endpoint = new URL(webAppUrl);
    endpoint.searchParams.set("token", apiToken);
    endpoint.searchParams.set("action", "csv");
    const response = await fetch(endpoint, {
      cache: "no-store",
      redirect: "follow",
      signal: AbortSignal.timeout(25000),
    });

    if (!response.ok) {
      throw new Error(`Google Sheet CSV HTTP ${response.status}`);
    }

    const csvText = await response.text();
    const trimmedResponse = csvText.trimStart();
    if (trimmedResponse.startsWith("<")) {
      throw new Error("Google Sheets returned an HTML page instead of CSV");
    }
    if (trimmedResponse.startsWith("{")) {
      let errorText = "Google Sheets returned an unexpected JSON response";
      try {
        const payload = JSON.parse(trimmedResponse) as { error?: unknown };
        if (typeof payload.error === "string" && /unauthori[sz]ed/i.test(payload.error)) {
          errorText = "Google Sheets rejected the API token";
        } else if (typeof payload.error === "string") {
          errorText = `Google Sheets reported an error: ${payload.error}`;
        }
      } catch {
        // Keep the generic response error when the body is not valid JSON.
      }
      throw new Error(errorText);
    }

    const matrix = parseCsv(csvText);

    if (matrix.length === 0) {
      return { mode: "live", enquiries: [] };
    }

    // Google Sheets CSV can include a UTF-8 BOM and harmless spacing/case
    // differences in the first row. Normalize those before mapping columns.
    const header = matrix[0].map((col) =>
      col.replace(/^\uFEFF/, "").trim().toLowerCase()
    );
    const hasHeader =
      header.some((col) => col.includes("name")) &&
      header.some((col) => /message|enquir|inquir/.test(col));

    if (!hasHeader) {
      throw new Error("Google Sheets response did not contain the expected enquiry headers");
    }

    const dataRows = hasHeader ? matrix.slice(1) : matrix;

    const findCol = (key: string, fallbackIndex: number) => {
      if (!hasHeader) return fallbackIndex;
      const aliases: Record<string, string[]> = {
        timestamp: ["timestamp", "date", "submitted at"],
        name: ["name", "full name"],
        email: ["email", "email address"],
        phone: ["phone", "phone number", "mobile"],
        service: ["service", "service category"],
        message: ["message", "enquiry", "inquiry"],
        label: ["label", "triage", "status"],
      };
      const names = aliases[key] ?? [key];
      const idx = header.findIndex((col) => names.some((name) => col === name || col.includes(name)));
      return idx >= 0 ? idx : fallbackIndex;
    };

    const tsIdx = findCol("timestamp", 0);
    const nameIdx = findCol("name", 1);
    const emailIdx = findCol("email", 2);
    const phoneIdx = findCol("phone", 3);
    const serviceIdx = findCol("service", 4);
    const messageIdx = findCol("message", 5);
    const labelIdx = findCol("label", 6);

    const parsed: EnquiryRecord[] = dataRows
      .map((cols, index) => ({
        id: `row-${index + 1}`,
        timestamp: cols[tsIdx] || "—",
        name: cols[nameIdx] || "Unknown",
        email: cols[emailIdx] || "—",
        phone: cols[phoneIdx] || "N/A",
        service: cols[serviceIdx] || "General Enquiry",
        message: cols[messageIdx] || "",
        label: normalizeLabel(cols[labelIdx]),
      }))
      .reverse(); // Newest first

    return { mode: "live", enquiries: parsed };
  } catch (error) {
    console.error("[NetPoint][Admin] Failed to fetch Google Sheet CSV:", error);
    const message = error instanceof Error ? error.message : "Unknown connection error";
    const causeCode =
      error instanceof Error && typeof error.cause === "object" && error.cause !== null && "code" in error.cause
        ? String((error.cause as { code?: unknown }).code ?? "")
        : "";
    let reason = "Check the Apps Script deployment and Vercel function logs.";

    if (message.includes("HTTP ")) {
      reason = `${message}. Check the Apps Script deployment access and token.`;
    } else if (/rejected the API token/i.test(message)) {
      reason = "The Apps Script token does not match GOOGLE_SHEET_API_TOKEN in Vercel.";
    } else if (/HTML page/i.test(message)) {
      reason = "Google returned a sign-in or deployment page. Set the web app access to Anyone and verify its /exec URL.";
    } else if (/timed out|timeout/i.test(message)) {
      reason = "The Google Sheets request timed out. Try refreshing again shortly.";
    } else if (/expected enquiry headers/i.test(message)) {
      reason = "The deployed Apps Script returned an unexpected sheet format. Deploy the latest script version.";
    } else if (/reported an error:/i.test(message)) {
      reason = message;
    } else if (/fetch failed|network/i.test(message) && causeCode) {
      reason = `Vercel could not reach Apps Script (${causeCode}). Check the deployed /exec URL and the Apps Script web app availability.`;
    } else if (/fetch failed|network/i.test(message)) {
      reason = "Vercel could not reach Apps Script. Check the deployed /exec URL and the Apps Script web app availability.";
    } else {
      // Keep the diagnostic useful in the authenticated admin UI without
      // exposing the private URL or token if either appears in an error.
      const safeMessage = message
        .replaceAll(apiToken, "[redacted]")
        .replaceAll(webAppUrl, "[configured Apps Script URL]")
        .slice(0, 180);
      reason = `Unexpected Sheets response (${safeMessage}). Check the Vercel function log for details.`;
    }

    return {
      mode: "demo",
      enquiries: DEMO_ENQUIRIES,
      warning: `Could not fetch the live Google Sheet. ${reason} Showing preview rows.`,
    };
  }
}
