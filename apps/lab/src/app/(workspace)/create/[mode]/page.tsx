import { Suspense } from "react";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { Studio } from "@/components/studio";
import { StudioSkeleton } from "@/components/studio/studio-skeleton";
import type { GenerationMode } from "@/components/studio/types";
import type { CreatePageProps } from "./types";

export async function generateMetadata({ params }: CreatePageProps): Promise<Metadata> {
  const { mode } = await params;
  return {
    title: mode === "image" ? "Image Studio" : mode === "audio" ? "Audio Studio" : "Video Studio",
  };
}

export function generateStaticParams() {
  return [{ mode: "video" }, { mode: "image" }, { mode: "audio" }];
}

export default function Page({ params }: CreatePageProps) {
  return (
    <Suspense fallback={<StudioSkeleton />}>
      <CreateStudio params={params} />
    </Suspense>
  );
}

async function CreateStudio({ params }: CreatePageProps) {
  const { mode } = await params;
  if (mode !== "video" && mode !== "image" && mode !== "audio") notFound();

  return <Studio initialMode={mode as GenerationMode} />;
}
