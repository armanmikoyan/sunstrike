import { connectInfra, disconnectInfra } from "@/infra";
import { logger } from "@/infra/logger";
import { fake } from "@/modules/fake";
import { generations } from "@/modules/generations";
import { media } from "@/modules/media";
import { notifications } from "@/modules/notifications";

async function startWorker(): Promise<void> {
  logger.info("Worker process starting");

  await connectInfra();

  const controller = new AbortController();
  const stopListening = notifications.listen();
  const shutdown = (signal: NodeJS.Signals) => {
    logger.info({ signal }, "Worker shutdown requested");
    controller.abort();
  };

  process.once("SIGINT", shutdown);
  process.once("SIGTERM", shutdown);

  logger.info("Notification listener attached");
  media.runUploadSweeper(controller.signal);
  logger.info("Upload sweeper running");
  logger.info(
    { provider: fake.provider.name, jobs: ["generations", "upload-sweeper", "notifications"] },
    "Worker bootstrapped",
  );

  try {
    // Temporary: swap for the Runware provider when the fake module is removed.
    await generations.runWorker(controller.signal, fake.provider);
  } finally {
    stopListening();
    await disconnectInfra();
    logger.info("Worker process stopped");
  }
}

await startWorker();
