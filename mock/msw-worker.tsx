"use client";

import { useEffect } from "react";
import { startWorker } from "./browser";

export default function MswWorker() {
  useEffect(() => {
    void startWorker();
  }, []);

  return null;
}
