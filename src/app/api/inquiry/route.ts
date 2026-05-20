import { NextResponse } from "next/server";
import { Resend } from "resend";
import { getSupabase } from "@/lib/supabase";

const ADMIN_EMAIL = process.env.ADMIN_EMAIL ?? "jjg8911@naver.com";

const HEADCOUNT_OPTIONS = [
  "10명 이하",
  "10~30명",
  "30~50명",
  "50명 이상",
] as const;

type InquiryBody = {
  name?: string;
  phone?: string;
  company?: string;
  headcount?: string;
  message?: string;
};

function trim(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  let body: InquiryBody;

  try {
    body = (await request.json()) as InquiryBody;
  } catch {
    return NextResponse.json(
      { error: "잘못된 요청입니다." },
      { status: 400 }
    );
  }

  const name = trim(body.name);
  const phone = trim(body.phone);
  const company = trim(body.company) || null;
  const headcountRaw = trim(body.headcount);
  const message = trim(body.message) || null;

  if (!name) {
    return NextResponse.json(
      { error: "이름을 입력해 주세요." },
      { status: 400 }
    );
  }

  if (!phone) {
    return NextResponse.json(
      { error: "연락처를 입력해 주세요." },
      { status: 400 }
    );
  }

  const headcount =
    headcountRaw &&
    HEADCOUNT_OPTIONS.includes(
      headcountRaw as (typeof HEADCOUNT_OPTIONS)[number]
    )
      ? headcountRaw
      : null;

  const supabase = getSupabase();
  if (!supabase) {
    return NextResponse.json(
      { error: "서버 설정이 완료되지 않았습니다." },
      { status: 503 }
    );
  }

  const { error: dbError } = await supabase.from("inquiries").insert({
    name,
    phone,
    company,
    headcount,
    message,
  });

  if (dbError) {
    console.error("Supabase insert error:", dbError);
    return NextResponse.json(
      { error: "상담 신청 저장에 실패했습니다. 잠시 후 다시 시도해 주세요." },
      { status: 500 }
    );
  }

  const resendKey = process.env.RESEND_API_KEY;
  if (resendKey) {
    try {
      const resend = new Resend(resendKey);
      const from =
        process.env.RESEND_FROM ?? "매일한상 <onboarding@resend.dev>";

      await resend.emails.send({
        from,
        to: ADMIN_EMAIL,
        subject: `[매일한상] 상담 신청 - ${name}`,
        text: [
          "새 상담 신청이 접수되었습니다.",
          "",
          `이름: ${name}`,
          `연락처: ${phone}`,
          `회사명: ${company ?? "-"}`,
          `인원 수: ${headcount ?? "-"}`,
          "",
          "문의 내용:",
          message ?? "-",
        ].join("\n"),
      });
    } catch (emailError) {
      console.error("Resend email error:", emailError);
    }
  }

  return NextResponse.json({ success: true });
}
