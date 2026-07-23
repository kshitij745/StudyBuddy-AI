"use client";

import { Suspense } from "react";
import QuizClient from "./QuizClient";

export default function QuizPage() {
  return (
    <Suspense fallback={<h2 style={{ padding: "30px" }}>Loading Quiz...</h2>}>
      <QuizClient />
    </Suspense>
  );
}