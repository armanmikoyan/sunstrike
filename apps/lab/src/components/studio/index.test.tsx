import { Provider } from "jotai";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { testMediaItems, testModels } from "@/test/fixtures";
import { Studio } from ".";
import { StudioSkeleton } from "./studio-skeleton";
import type { GenerationMode } from "./types";
import { TooltipProvider } from "@/ui/tooltip";
import { fetchMock, setPathname, setSearchParams } from "~/vitest.setup";

const GENERATE_LABEL: Record<GenerationMode, RegExp> = {
  video: /^Generate video/,
  image: /^Generate image/,
  audio: /^Generate audio/,
};

async function renderStudio(mode: GenerationMode = "video", models = testModels, takes = testMediaItems.slice(0, 4)) {
  const view = render(
    <Provider>
      <TooltipProvider>
        <Studio initialMode={mode} models={models} takes={takes} assets={testMediaItems} balance={10.54} />
      </TooltipProvider>
    </Provider>,
  );

  await screen.findByRole("button", { name: GENERATE_LABEL[mode] });

  return view;
}

const priced = (amount: string) => (_: string, node: Element | null) =>
  node?.textContent === amount && Boolean(node?.classList.contains("tabular-nums"));

describe("studio", () => {
  it("opens in video mode", async () => {
    await renderStudio("video");
    expect(screen.getByText("Video Studio")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: GENERATE_LABEL.video })).toBeInTheDocument();
  });

  it("opens in image mode", async () => {
    await renderStudio("image");
    expect(screen.getByText("Image Studio")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: GENERATE_LABEL.image })).toBeInTheDocument();
  });

  it("opens in audio mode", async () => {
    await renderStudio("audio");
    expect(screen.getByText("Audio Studio")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: GENERATE_LABEL.audio })).toBeInTheDocument();
    expect(screen.queryByText("Aspect ratio")).not.toBeInTheDocument();
    expect(screen.getByText("Format")).toBeInTheDocument();
  });

  it("seeds the prompt from a shared hook", async () => {
    setSearchParams("prompt=A%20freediver%20descends%20through%20sunlight");
    await renderStudio("video");

    expect(screen.getByRole("textbox", { name: "Prompt" })).toHaveValue("A freediver descends through sunlight");
  });

  it("offers video tasks instead of repeating the nav's modes", async () => {
    await renderStudio("video");

    expect(screen.getByRole("button", { name: "Create Video" })).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("button", { name: "Edit Video" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Motion Control" })).toBeInTheDocument();

    const links = screen.getAllByRole("link").map((link) => link.getAttribute("href"));
    expect(links).not.toContain("/create/video");
    expect(links).not.toContain("/create/image");
  });

  it("prices the generation from the engine quote", async () => {
    await renderStudio("video");
    expect((await screen.findAllByText(priced("$0.43"))).length).toBeGreaterThan(0);
  });

  it("lists the engine's models with their rates", async () => {
    await renderStudio("video");

    await userEvent.click(screen.getByRole("button", { name: "Chronolab Motion 2" }));

    expect(screen.getByRole("menuitemradio", { name: /Seedance/ })).toHaveTextContent("$0.09/s");
    expect(screen.queryByRole("menuitemradio", { name: /Chronolab Image 2/ })).not.toBeInTheDocument();
  });

  it("re-quotes when the model changes", async () => {
    await renderStudio("video");

    await userEvent.click(screen.getByRole("button", { name: "Chronolab Motion 2" }));
    await userEvent.click(screen.getByRole("menuitemradio", { name: /Seedance/ }));

    expect((await screen.findAllByText(priced("$0.45"))).length).toBeGreaterThan(0);
  });

  it("lists audio models with their rates", async () => {
    await renderStudio("audio");

    await userEvent.click(screen.getByRole("button", { name: "Chronolab Voice" }));

    expect(screen.getByRole("menuitemradio", { name: /Chronolab Score/ })).toHaveTextContent("$0.024/s");
    expect(screen.queryByRole("menuitemradio", { name: /Chronolab Motion 2/ })).not.toBeInTheDocument();
  });

  it("says so when the models cannot load", async () => {
    fetchMock.mockResolvedValueOnce(new Response(null, { status: 503 }));
    render(
      <Provider>
        <TooltipProvider>
          <Studio initialMode="video" />
        </TooltipProvider>
      </Provider>,
    );

    expect(await screen.findByText("Models are unavailable")).toBeInTheDocument();
    expect(screen.getByText("Video Studio")).toBeInTheDocument();
  });

  it("shows the aspect ratio presets", async () => {
    await renderStudio("video");
    expect(screen.getAllByRole("button", { name: /Landscape|Portrait|Square/ }).length).toBeGreaterThan(0);
  });

  it("gives each video task its own controls", async () => {
    await renderStudio("video");

    expect(screen.getByText("Reference images")).toBeInTheDocument();
    expect(screen.getByRole("textbox", { name: "Prompt" })).toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "Motion Control" }));

    expect(screen.getByText("Motion video")).toBeInTheDocument();
    expect(screen.getByText("Character image")).toBeInTheDocument();
    expect(screen.queryByText("Inputs")).not.toBeInTheDocument();
    expect(screen.queryByRole("textbox", { name: "Prompt" })).not.toBeInTheDocument();
    expect(screen.queryByText("Aspect ratio")).not.toBeInTheDocument();
    expect(screen.getByRole("checkbox")).toBeInTheDocument();
  });

  it("explains the selected task until a take is chosen", async () => {
    await renderStudio("video");

    expect(screen.getByText("Describe a shot and the model generates an original clip.")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: "Play preview" })).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "Motion Control" }));

    expect(screen.getByText("Transfer motion from a short clip onto a character image.")).toBeInTheDocument();
    expect(screen.getByText("Add motion")).toBeInTheDocument();
    expect(screen.getByText("Add a character")).toBeInTheDocument();
    expect(screen.queryByText("Describe the shot")).not.toBeInTheDocument();
    expect(screen.queryByText("Describe a shot and the model generates an original clip.")).not.toBeInTheDocument();
  });

  it("uses motion-control clips that match its inputs", async () => {
    const { container } = await renderStudio("video");

    await userEvent.click(screen.getByRole("button", { name: "Motion Control" }));

    const clips = [...container.querySelectorAll("video")].map((video) => video.getAttribute("src"));
    expect(clips).toEqual(["/studio/guides/motion.mp4", "/studio/guides/character.mp4", "/studio/guides/generate.mp4"]);
  });

  it("switches between how it works and history without an output tab", async () => {
    await renderStudio("video");

    expect(screen.getByRole("tab", { name: /How it works/ })).toHaveAttribute("aria-selected", "true");
    expect(screen.queryByRole("tab", { name: /Output/ })).not.toBeInTheDocument();
    expect(screen.getByText("Describe a shot and the model generates an original clip.")).toBeInTheDocument();

    await userEvent.click(screen.getByRole("tab", { name: /History/ }));

    expect(screen.getByRole("tab", { name: /History/ })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByText("Recent takes")).toBeInTheDocument();
    expect(screen.queryByRole("tab", { name: /Output/ })).not.toBeInTheDocument();
    expect(screen.queryByText("Describe a shot and the model generates an original clip.")).not.toBeInTheDocument();
  });

  it("shows an empty history state", async () => {
    await renderStudio("video", testModels, []);

    await userEvent.click(screen.getByRole("tab", { name: /History/ }));

    expect(screen.getByText("No takes yet")).toBeInTheDocument();
  });

  it("reveals output only after a take is selected", async () => {
    await renderStudio("video");

    expect(screen.queryByRole("tab", { name: /Output/ })).not.toBeInTheDocument();

    await userEvent.click(screen.getByRole("tab", { name: /History/ }));
    await userEvent.click(screen.getByRole("button", { name: /Motion Clip 01/ }));

    expect(screen.getByRole("tab", { name: /Output/ })).toHaveAttribute("aria-selected", "true");
    expect(screen.getByRole("button", { name: "Play preview" })).toBeInTheDocument();
    expect(screen.queryByText("Describe a shot and the model generates an original clip.")).not.toBeInTheDocument();
  });

  it("shows image take details without video duration", async () => {
    await renderStudio("image", testModels, [testMediaItems[1]]);

    await userEvent.click(screen.getByRole("tab", { name: /History/ }));
    await userEvent.click(screen.getByRole("button", { name: /Image Frame 02/ }));

    expect(screen.getAllByText("Image Frame 02").length).toBeGreaterThan(0);
    expect(screen.getByRole("button", { name: "Play preview" })).toBeInTheDocument();
  });

  it("shows audio take details without a video stage", async () => {
    await renderStudio("audio", testModels, [testMediaItems[0]]);

    await userEvent.click(screen.getByRole("tab", { name: /History/ }));
    await userEvent.click(screen.getByRole("button", { name: /Motion Clip 01/ }));

    expect(screen.getAllByText("Motion Clip 01").length).toBeGreaterThan(0);
    expect(screen.getByRole("button", { name: "Play preview" })).toBeInTheDocument();
  });

  it("returns home from its back control", async () => {
    await renderStudio("video");
    expect(screen.getByRole("link", { name: "Back home" })).toHaveAttribute("href", "/");
  });

  it("does not sell credits", async () => {
    const { container } = await renderStudio("video");
    expect(container.textContent).not.toMatch(/credit/i);
  });
});

describe("studio skeleton", () => {
  it.each([
    {
      path: "/create/image",
      title: "Image Studio",
      generate: "Generate image",
      assets: false,
      duration: false,
      format: false,
    },
    {
      path: "/create/video",
      title: "Video Studio",
      generate: "Generate video",
      assets: true,
      duration: true,
      format: false,
    },
    {
      path: "/create/audio",
      title: "Audio Studio",
      generate: "Generate audio",
      assets: false,
      duration: true,
      format: true,
    },
  ])("matches the $path chrome before the studio loads", ({ path, title, generate, assets, duration, format }) => {
    setPathname(path);
    render(<StudioSkeleton />);

    expect(screen.getByText(title)).toBeInTheDocument();
    expect(screen.getByText("Prompt")).toBeInTheDocument();
    expect(screen.queryByText("Assets") !== null).toBe(assets);
    expect(screen.queryByText(/Assets have numbers/) !== null).toBe(assets);
    expect(screen.getByText(generate, { exact: false })).toBeInTheDocument();
    expect(screen.queryByText("Duration") !== null).toBe(duration);
    expect(screen.queryByText("Format") !== null).toBe(format);
    expect(screen.queryByText("Aspect ratio") !== null).toBe(!format);
  });
});
