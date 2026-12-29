import { NextResponse } from "next/server";
import { SITE_CONTACT } from "@/data/site";
import { processContactSubmission } from "@/lib/contactService";

const MAX_CONTACT_BODY_BYTES = 16 * 1024;

/** Handle contact form POST submissions via `processContactSubmission` with an explicit 16 KB body cap. */
export async function POST(request: Request) {
  try {
    const contentLengthHeader = request.headers.get("content-length");
    if (contentLengthHeader) {
      const parsedLength = Number.parseInt(contentLengthHeader, 10);
      if (Number.isFinite(parsedLength) && parsedLength > MAX_CONTACT_BODY_BYTES) {
        return NextResponse.json(
          { success: false, message: "İstek boyutu izin verilen sınırı aşıyor." },
          { status: 413 }
        );
      }
    }

    const rawText = await request.text();
    if (Buffer.byteLength(rawText, "utf8") > MAX_CONTACT_BODY_BYTES) {
      return NextResponse.json(
        { success: false, message: "İstek boyutu izin verilen sınırı aşıyor." },
        { status: 413 }
      );
    }

    let body: unknown;
    try {
      body = JSON.parse(rawText);
    } catch {
      return NextResponse.json(
        { success: false, message: "Geçersiz istek formatı." },
        { status: 400 }
      );
    }

    const result = await processContactSubmission(body);
    return NextResponse.json(
      { success: result.ok, message: result.message },
      { status: result.status }
    );
  } catch (error: unknown) {
    console.error(
      "Contact API error:",
      error instanceof Error ? error.message : "Unknown error"
    );
    return NextResponse.json(
      {
        success: false,
        message: `Bir hata oluştu. Lütfen ${SITE_CONTACT.phoneDisplay} numarasından doğrudan arayınız.`,
      },
      { status: 500 }
    );
  }
}
