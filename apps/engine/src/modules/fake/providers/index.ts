import type { GenerationProvider } from "@/modules/generations";
import { FAKE_PROVIDER } from "./constants";
import { renderFakeOutput } from "./render";
import { asksToFail } from "./utils";

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Stands in for Runware: waits a moment, then renders a random-colored image or
 * still clip sized from the job, or fails for good when the prompt says to.
 */
export const fakeProvider: GenerationProvider = {
  name: FAKE_PROVIDER.name,
  async run(job) {
    await sleep(FAKE_PROVIDER.renderDelayMs);

    if (asksToFail(job.prompt)) return { ok: false, code: FAKE_PROVIDER.failureCode, retryable: false };

    return { ok: true, output: await renderFakeOutput(job) };
  },
};
