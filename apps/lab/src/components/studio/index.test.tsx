import { Provider } from "jotai";
import { fireEvent, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { testMediaItems, testModels, testTemplates } from "@/test/fixtures";
import { Studio } from ".";
import { StudioSkeleton } from "./studio-skeleton";
import type { GenerationMode } from "./types";
import { TooltipProvider } from "@/ui/tooltip";
import { fetchMock, setPathname, setSearchParams } from "~/vitest.setup";

const GENERATE_LABEL: Record<GenerationMode, string> = {
  video: "Generate video",
  image: "Generate image",
  audio: "Generate audio",
};

async function renderStudio(mode: GenerationMode = "video") {
  const view = render(
    <Provider>
      <TooltipProvider>
        <Studio
          initialMode={mode}
          models={testModels}
          takes={testMediaItems.slice(0, 4)}
          templates={testTemplates}
          balance={10.54}
        />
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
    expect(screen.getByRole("button", { name: "Generate video" })).toBeInTheDocument();
  });

  it("opens in image mode", async () => {
    await renderStudio("image");
    expect(screen.getByText("Image Studio")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Generate image" })).toBeInTheDocument();
  });

  it("opens in audio mode", async () => {
    await renderStudio("audio");
    expect(screen.getByText("Audio Studio")).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Generate audio" })).toBeInTheDocument();
    expect(screen.queryByText("Aspect ratio")).not.toBeInTheDocument();
    expect(screen.getByText("Format")).toBeInTheDocument();
  });

  it("seeds the prompt from a shared hook", async () => {
    setSearchParams("prompt=A%20freediver%20descends%20through%20sunlight");
    await renderStudio("video");

    expect(screen.getByRole("textbox", { name: "Prompt" })).toHaveValue("A freediver descends through sunlight");
  });

  it("links to the other studio", async () => {
    await renderStudio("video");
    const links = screen.getAllByRole("link").map((link) => link.getAttribute("href"));

    expect(links).toContain("/create/video");
    expect(links).toContain("/create/image");
    expect(links).toContain("/create/audio");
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

  it("attaches a reference file", async () => {
    const { container } = await renderStudio("video");
    const input = container.querySelector('input[type="file"]');

    expect(input).not.toBeNull();
    fireEvent.change(input as HTMLInputElement, {
      target: {
        files: [new File(["frame"], "frame.png", { type: "image/png" })],
      },
    });

    expect(screen.getByText("frame.png")).toBeInTheDocument();
  });

  it("swaps the template from the dropdown", async () => {
    await renderStudio("video");

    await userEvent.click(screen.getByRole("button", { name: "No template" }));
    await userEvent.click(screen.getByRole("menuitemradio", { name: /Product turntable/ }));

    expect(screen.getByRole("button", { name: "Product turntable" })).toBeInTheDocument();

    await userEvent.click(screen.getByRole("button", { name: "Product turntable" }));
    await userEvent.click(screen.getByRole("menuitemradio", { name: /No template/ }));

    expect(screen.getByRole("button", { name: "No template" })).toBeInTheDocument();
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
    { path: "/create/image", title: "Image Studio", generate: "Generate image", duration: false, format: false },
    { path: "/create/video", title: "Video Studio", generate: "Generate video", duration: true, format: false },
    { path: "/create/audio", title: "Audio Studio", generate: "Generate audio", duration: true, format: true },
  ])("matches the $path chrome before the studio loads", ({ path, title, generate, duration, format }) => {
    setPathname(path);
    render(<StudioSkeleton />);

    expect(screen.getByText(title)).toBeInTheDocument();
    expect(screen.getByText("Prompt")).toBeInTheDocument();
    expect(screen.getByText("References")).toBeInTheDocument();
    expect(screen.getByText(generate)).toBeInTheDocument();
    expect(screen.queryByText("Duration") !== null).toBe(duration);
    expect(screen.queryByText("Format") !== null).toBe(format);
    expect(screen.queryByText("Aspect ratio") !== null).toBe(!format);
  });
});
