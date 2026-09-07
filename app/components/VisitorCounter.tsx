"use client";
import { useEffect, useState } from "react";

type Counts = { total: number; today: number };
let visitRequest: Promise<Counts> | undefined;
function recordVisit() {
  if (!visitRequest)
    visitRequest = fetch("/api/visitor", {
      method: "POST",
      credentials: "same-origin",
      cache: "no-store",
    })
      .then(async (response) => {
        if (!response.ok) throw new Error("Visitor count unavailable");
        const data = await response.json();
        if (
          !Number.isSafeInteger(data.total) ||
          !Number.isSafeInteger(data.today) ||
          data.total < 0 ||
          data.today < 0
        )
          throw new Error("Invalid visitor count");
        return data as Counts;
      })
      .catch((error) => {
        visitRequest = undefined;
        throw error;
      });
  return visitRequest;
}
export function VisitorCounter() {
  const [counts, setCounts] = useState<Counts | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let mounted = true;
    recordVisit()
      .then((value) => {
        if (mounted) setCounts(value);
      })
      .catch(() => {
        if (mounted) setFailed(true);
      });
    return () => {
      mounted = false;
    };
  }, []);
  return (
    <span
      className="yds-visitors"
      aria-label={
        counts
          ? `오늘 방문 브라우저 ${counts.today}개, 전체 방문 브라우저 ${counts.total}개`
          : failed
            ? "방문자 집계 연결 중단"
            : "방문자 집계 중"
      }
      title="브라우저 쿠키 기준 · 오늘은 한국 시간 기준 · 새로고침 중복 제외"
    >
      <span>
        TODAY <strong>{counts ? counts.today.toLocaleString() : "—"}</strong>
      </span>
      <span>
        TOTAL <strong>{counts ? counts.total.toLocaleString() : "—"}</strong>
      </span>
      {failed && <span>집계 연결 중단</span>}
    </span>
  );
}

export function VisitorTracker() {
  useEffect(() => {
    void recordVisit().catch(() => undefined);
  }, []);
  return null;
}
