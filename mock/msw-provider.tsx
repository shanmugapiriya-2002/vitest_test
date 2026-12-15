"use client";

import dynamic from "next/dynamic";

const MswWorker = dynamic(() => import("./msw-worker"), {
  ssr: false,
});

export default function MswProvider() {
  return <MswWorker />;
}
