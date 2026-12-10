import { NextResponse } from "next/server";
import { SITE_CONTACT } from "@/data/site";
import { processContactSubmission } from "@/lib/contactService";

/** Handle contact form POST submissions via `processContactSubmission`. */
export async function POST(request: Request) {
  try {
    let body: unknown;
    try {
      body = await request.json();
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
