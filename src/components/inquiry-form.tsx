"use client";

import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const HEADCOUNT_OPTIONS = [
  { value: "", label: "선택해 주세요" },
  { value: "10명 이하", label: "10명 이하" },
  { value: "10~30명", label: "10~30명" },
  { value: "30~50명", label: "30~50명" },
  { value: "50명 이상", label: "50명 이상" },
] as const;

const inputClass =
  "w-full rounded-lg border border-orange-200 bg-white px-4 py-3 text-gray-900 outline-none transition-colors placeholder:text-gray-400 focus:border-[#FF6B2B] focus:ring-2 focus:ring-[#FF6B2B]/20";

const labelClass = "mb-1.5 block text-sm font-medium text-gray-700";

export function InquiryForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">(
    "idle"
  );
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    const form = e.currentTarget;
    const data = new FormData(form);

    const payload = {
      name: String(data.get("name") ?? "").trim(),
      phone: String(data.get("phone") ?? "").trim(),
      company: String(data.get("company") ?? "").trim(),
      headcount: String(data.get("headcount") ?? "").trim(),
      message: String(data.get("message") ?? "").trim(),
    };

    if (!payload.name || !payload.phone) {
      setStatus("error");
      setErrorMessage("이름과 연락처는 필수입니다.");
      return;
    }

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = (await res.json()) as { error?: string };

      if (!res.ok) {
        setStatus("error");
        setErrorMessage(result.error ?? "신청에 실패했습니다. 다시 시도해 주세요.");
        return;
      }

      setStatus("success");
      form.reset();
    } catch {
      setStatus("error");
      setErrorMessage("네트워크 오류가 발생했습니다. 다시 시도해 주세요.");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-2xl border-2 border-[#FF6B2B] bg-white p-8 text-center shadow-sm md:p-12">
        <p className="text-xl font-bold text-[#FF6B2B] md:text-2xl">
          상담 신청이 완료됐습니다!
        </p>
        <p className="mt-3 text-gray-600">1-2일 내로 연락드리겠습니다.</p>
        <Button
          type="button"
          variant="outline"
          className="mt-6 border-[#FF6B2B] text-[#FF6B2B] hover:bg-[#FFF8F0]"
          onClick={() => setStatus("idle")}
        >
          추가 신청하기
        </Button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-orange-100 bg-white p-6 shadow-sm md:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="inquiry-name" className={labelClass}>
            이름 <span className="text-[#FF6B2B]">*</span>
          </label>
          <input
            id="inquiry-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            className={inputClass}
            placeholder="홍길동"
            disabled={status === "loading"}
          />
        </div>
        <div>
          <label htmlFor="inquiry-phone" className={labelClass}>
            연락처 <span className="text-[#FF6B2B]">*</span>
          </label>
          <input
            id="inquiry-phone"
            name="phone"
            type="tel"
            required
            autoComplete="tel"
            className={inputClass}
            placeholder="010-0000-0000"
            disabled={status === "loading"}
          />
        </div>
        <div>
          <label htmlFor="inquiry-company" className={labelClass}>
            회사명
          </label>
          <input
            id="inquiry-company"
            name="company"
            type="text"
            autoComplete="organization"
            className={inputClass}
            placeholder="(선택)"
            disabled={status === "loading"}
          />
        </div>
        <div>
          <label htmlFor="inquiry-headcount" className={labelClass}>
            인원 수
          </label>
          <select
            id="inquiry-headcount"
            name="headcount"
            className={cn(inputClass, "appearance-none")}
            disabled={status === "loading"}
            defaultValue=""
          >
            {HEADCOUNT_OPTIONS.map((opt) => (
              <option key={opt.value || "empty"} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>
      <div className="mt-5">
        <label htmlFor="inquiry-message" className={labelClass}>
          문의 내용
        </label>
        <textarea
          id="inquiry-message"
          name="message"
          rows={4}
          className={cn(inputClass, "resize-y")}
          placeholder="궁금한 점을 자유롭게 적어 주세요. (선택)"
          disabled={status === "loading"}
        />
      </div>
      {status === "error" && errorMessage && (
        <p className="mt-4 text-sm text-red-600" role="alert">
          {errorMessage}
        </p>
      )}
      <Button
        type="submit"
        disabled={status === "loading"}
        className="mt-6 h-12 w-full bg-[#FF6B2B] text-base text-white hover:bg-[#e55a1f] sm:w-auto sm:px-10"
      >
        {status === "loading" ? "신청 중..." : "신청하기"}
      </Button>
    </form>
  );
}
