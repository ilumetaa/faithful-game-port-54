import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Home - Classroom" },
      {
        name: "description",
        content:
          "Smash Wen's House to pieces in a first-person voxel demolition sandbox. Sledgehammer, shotgun, rockets, fire and TNT, right in your browser.",
      },
      { property: "og:title", content: "Home - Classroom" },
      {
        property: "og:description",
        content:
          "Smash Wen's House to pieces in a first-person voxel demolition sandbox. Sledgehammer, shotgun, rockets, fire and TNT, right in your browser.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

// The original game ships as a self-contained page (public/smashdown.html), embedded unchanged.
function Index() {
  return (
    <iframe
      src="/smashdown.html"
      title="Home - Classroom"
      className="fixed inset-0 h-full w-full border-0"
      allow="fullscreen; pointer-lock; autoplay"
    />
  );
}
