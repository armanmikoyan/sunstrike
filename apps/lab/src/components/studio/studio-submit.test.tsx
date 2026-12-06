import { Provider } from "jotai";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { TooltipProvider } from "@/ui/tooltip";
import { testMediaItems, testModels } from "@/test/fixtures";
import { Studio } from ".";
import type { EngineGeneration, GenerationMode, GenerationTask } from "./types";

const submitGenerationMock = vi.hoisted(() => vi.fn());

vi.mock("./actions", () => ({ submitGeneration: submitGenerationMock }));

const GENERATE: Record<GenerationMode, RegExp> = {
  video: /^Generate video/,
  image: /^Generate image/,
  audio: /^Generate audio/,
};

const generation: EngineGeneration = {
  id: "99999999-9999-4999-8999-999999999999",
  status: "queued",
  priceMicros: 430_000,
  currency: "USD",
  outputAssetId: null,
  failureCode: null,
  createdAt: "2026-11-26T09:00:00.000Z",
  completedAt: null,
};

function renderStudio(mode: GenerationMode = "video", assets = testMediaItems, models = testModels) {
  return render(
    <Provider>
      <TooltipProvider>
        <Studio initialMode={mode} models={models} takes={testMediaItems.slice(0, 4)} assets={assets} balance={10.54} />
      </TooltipProvider>
    </Provider>,
  );
}

async function generate(mode: GenerationMode = "video", text = "a lighthouse") {
  await userEvent.type(screen.getByRole("textbox", { name: "Prompt" }), text);
  await userEvent.click(screen.getByRole("button", { name: GENERATE[mode] }));
}

describe("studio generation submit", () => {
  beforeEach(() => {
    submitGenerationMock.mockReset();
  });

  it("submits the prompt and shows the accepted state", async () => {
    submitGenerationMock.mockResolvedValue({ ok: true, generation });

    renderStudio();
    await generate();

    expect(await screen.findByText("Rendering your video…")).toBeInTheDocument();
    expect(screen.getByRole("tab", { name: /Output/ })).toHaveAttribute("aria-selected", "true");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(submitGenerationMock).toHaveBeenCalledWith(
      expect.objectContaining({
        prompt: "a lighthouse",
        idempotencyKey: expect.any(String),
        inputs: [],
        settings: expect.objectContaining({ task: "text_to_video" }),
      }),
    );
  });

  it("shows how many references a slot takes and closes the picker when full", async () => {
    renderStudio();
    await userEvent.click(screen.getByRole("button", { name: "Create Video" }));

    expect(screen.getByText("0/9")).toBeInTheDocument();
    await userEvent.click(screen.getAllByRole("button", { name: /Add reference/ })[0]);

    expect(screen.getByRole("region", { name: /Reference/ })).toHaveTextContent("Choose up to 9 from your assets.");
    await userEvent.click(screen.getByRole("button", { name: "Image Frame 02" }));

    expect(screen.getByText("1/9")).toBeInTheDocument();
    expect(screen.getByRole("region", { name: /Reference/ })).toBeInTheDocument();
    await userEvent.click(screen.getByRole("button", { name: "Done" }));
    expect(screen.queryByRole("region", { name: /Reference/ })).not.toBeInTheDocument();
  });

  it("closes the picker from the same add button or an outside click", async () => {
    renderStudio();
    await userEvent.click(screen.getByRole("button", { name: "Create Video" }));

    const add = screen.getAllByRole("button", { name: /Add reference/ })[0];

    await userEvent.click(add);
    expect(screen.getByRole("region", { name: /Reference/ })).toBeInTheDocument();

    await userEvent.click(add);
    expect(screen.queryByRole("region", { name: /Reference/ })).not.toBeInTheDocument();

    await userEvent.click(add);
    expect(screen.getByRole("region", { name: /Reference/ })).toBeInTheDocument();

    await userEvent.click(document.body);
    expect(screen.queryByRole("region", { name: /Reference/ })).not.toBeInTheDocument();
  });

  it("keeps the add button visible but disabled when a slot is full", async () => {
    renderStudio();
    await userEvent.click(screen.getByRole("button", { name: "Motion Control" }));

    const add = screen.getByRole("button", { name: "Add reference: Motion video" });
    await userEvent.click(add);
    await userEvent.click(screen.getByRole("button", { name: "Motion Clip 01" }));

    expect(screen.getByRole("button", { name: "Add reference: Motion video" })).toBeDisabled();
  });

  it("filters references by source and search", async () => {
    const assets = testMediaItems.map((asset, index) => ({
      ...asset,
      origin: index < 7 ? ("generated" as const) : ("uploaded" as const),
    }));

    renderStudio("video", assets);
    await userEvent.click(screen.getByRole("button", { name: "Create Video" }));
    await userEvent.click(screen.getAllByRole("button", { name: /Add reference/ })[0]);

    await userEvent.click(screen.getByRole("button", { name: /^Generated/ }));
    expect(screen.getByRole("button", { name: "Image Frame 02" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Image Frame 08" })).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: /^All/ }));
    await userEvent.type(screen.getByRole("searchbox", { name: "Search assets" }), "frame 10");
    expect(screen.getByRole("button", { name: "Image Frame 10" })).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Image Frame 02" })).not.toBeInTheDocument();
  });

  it("shows every asset again when a filter hides them all", async () => {
    const uploads = testMediaItems.map((asset) => ({ ...asset, origin: "uploaded" as const }));

    renderStudio("video", uploads);
    await userEvent.click(screen.getByRole("button", { name: "Create Video" }));
    await userEvent.click(screen.getAllByRole("button", { name: /Add reference/ })[0]);

    await userEvent.click(screen.getByRole("button", { name: /^Generated/ }));
    expect(screen.getByText("No assets match this filter.")).toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "Show all assets" }));
    expect(screen.getByRole("button", { name: "Image Frame 02" })).toBeInTheDocument();
  });

  it("removes inputs and tasks the selected model cannot run", async () => {
    const fullTasks: GenerationTask[] = ["text_to_video", "reference_image"];
    const basicTasks: GenerationTask[] = ["text_to_video"];
    const models = testModels
      .filter((model) => model.capabilities.modes.includes("video"))
      .map((model, index) => ({
        ...model,
        displayName: index === 0 ? "Full Model" : "Basic Model",
        capabilities: {
          ...model.capabilities,
          tasks: index === 0 ? fullTasks : basicTasks,
        },
      }));

    submitGenerationMock.mockResolvedValue({ ok: true, generation });

    renderStudio("video", testMediaItems, models);
    await userEvent.click(screen.getAllByRole("button", { name: /Add reference/ })[0]);
    await userEvent.click(screen.getByRole("button", { name: "Image Frame 02" }));
    await userEvent.click(screen.getByRole("button", { name: "Done" }));

    expect(screen.getByText("Reference images")).toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "Full Model" }));
    await userEvent.click(screen.getByRole("menuitemradio", { name: /Basic Model/ }));

    expect(screen.queryByText("Reference images")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Edit Video" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "Motion Control" })).toBeDisabled();

    await userEvent.type(screen.getByRole("textbox", { name: "Prompt" }), "a lighthouse");
    await userEvent.click(screen.getByRole("button", { name: GENERATE.video }));

    expect(submitGenerationMock).toHaveBeenCalledWith(
      expect.objectContaining({
        inputs: [],
        settings: expect.objectContaining({ task: "text_to_video" }),
      }),
    );
  });

  it("submits Motion Control with its motion clip and character image", async () => {
    submitGenerationMock.mockResolvedValue({ ok: true, generation });

    renderStudio();
    await userEvent.click(screen.getByRole("button", { name: "Motion Control" }));

    await userEvent.click(screen.getAllByRole("button", { name: /Add reference/ })[0]);
    await userEvent.click(screen.getByRole("button", { name: "Motion Clip 01" }));

    await userEvent.click(screen.getByRole("button", { name: "Add reference: Character image" }));
    await userEvent.click(screen.getByRole("button", { name: "Image Frame 02" }));

    await userEvent.click(screen.getByRole("checkbox"));
    await userEvent.click(screen.getByRole("button", { name: GENERATE.video }));

    expect(submitGenerationMock).toHaveBeenCalledWith(
      expect.objectContaining({
        settings: expect.objectContaining({ task: "motion_control" }),
        inputs: [
          { assetId: "01", role: "reference_video" },
          { assetId: "02", role: "reference_image" },
        ],
      }),
    );
  });

  it("marks Motion Control fields until its inputs and consent are present", async () => {
    submitGenerationMock.mockResolvedValue({ ok: true, generation });

    renderStudio();
    await userEvent.click(screen.getByRole("button", { name: "Motion Control" }));
    await userEvent.click(screen.getByRole("button", { name: GENERATE.video }));

    expect(screen.getByRole("checkbox")).toHaveAttribute("aria-invalid", "true");
    expect(submitGenerationMock).not.toHaveBeenCalled();

    await userEvent.click(screen.getAllByRole("button", { name: /Add reference/ })[0]);
    await userEvent.click(screen.getByRole("button", { name: "Motion Clip 01" }));
    await userEvent.click(screen.getByRole("button", { name: "Add reference: Character image" }));
    await userEvent.click(screen.getByRole("button", { name: "Image Frame 02" }));

    expect(screen.getByRole("checkbox")).toHaveAttribute("aria-invalid", "true");

    await userEvent.click(screen.getByRole("checkbox"));
    await userEvent.click(screen.getByRole("button", { name: GENERATE.video }));

    expect(submitGenerationMock).toHaveBeenCalled();
  });

  it("marks the prompt as required instead of submitting", async () => {
    renderStudio();

    await userEvent.click(screen.getByRole("button", { name: GENERATE.video }));

    const prompt = screen.getByRole("textbox", { name: "Prompt" });
    expect(prompt).toHaveAttribute("aria-invalid", "true");
    expect(prompt.className).not.toContain("border-destructive");
    expect(prompt.closest(".field-shake")).not.toBeNull();
    expect(screen.getByText("Required")).toBeInTheDocument();
    expect(submitGenerationMock).not.toHaveBeenCalled();

    await userEvent.type(prompt, "a lighthouse");

    expect(screen.getByRole("textbox", { name: "Prompt" })).not.toHaveAttribute("aria-invalid");
  });

  it("routes a short balance to top-ups", async () => {
    submitGenerationMock.mockResolvedValue({ ok: false, status: 402, message: "Insufficient funds." });

    renderStudio();
    await generate();

    expect(await screen.findByText("Not enough balance")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Top up" })).toHaveAttribute("href", "/pricing");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("asks a signed-out user to sign in", async () => {
    submitGenerationMock.mockResolvedValue({ ok: false, status: 401, message: "Unauthorized." });

    renderStudio();
    await generate();

    expect(await screen.findByText("Sign in to generate")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Sign in" })).toHaveAttribute("href", "/login");
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("shows the engine's rejection and retries with a fresh key", async () => {
    submitGenerationMock.mockResolvedValue({ ok: false, status: 400, message: "Invalid settings." });

    renderStudio();
    await generate();
    expect(await screen.findByText("Invalid settings.")).toBeInTheDocument();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();

    submitGenerationMock.mockResolvedValueOnce({ ok: true, generation });
    await userEvent.click(screen.getByRole("button", { name: "Try again" }));

    expect(await screen.findByText("Rendering your video…")).toBeInTheDocument();
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("keeps audio out of the catalog for now", async () => {
    renderStudio("audio");
    await generate("audio");

    expect(await screen.findByText("Audio generation isn't available yet.")).toBeInTheDocument();
    expect(submitGenerationMock).not.toHaveBeenCalled();
  });
});
