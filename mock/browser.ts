import { setupWorker } from "msw/browser";
import { handlers } from "./handlers";

export const worker = setupWorker(...handlers);

let workerStartPromise: ReturnType<typeof worker.start> | undefined;

export function startWorker() {
  if (!workerStartPromise) {
    workerStartPromise = worker.start({
      onUnhandledFrame: "bypass",
    });
  }

  return workerStartPromise;
}
