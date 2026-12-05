import type { APIRoute } from "astro";
import { ABOUT } from "@consts";

export const GET: APIRoute = () =>
  new Response(
    [
      "# about",
      "",
      `> ${ABOUT.DESCRIPTION}`,
      "",
      "I am Adam Byrne. First cohort alum of ISE. I work at BJF Research & Development as a Sr Software Engineer, working on self-healing architectures, AI driven tooling and platforms. This site collects the placements I have worked, the things I have written, talks I have given, and a reading list of books and papers I recommend.",
      "",
      "I studied through ISE (MSc), a programme built around graded industry residencies, so half the degree was spent shipping real code rather than studying it. That path took me through regulated medical device software, industrial inspection, and desktop application work before I specialised in infrastructure.",
      "",
      "In my spare time I build tau (https://tau.bxrne.com), a bitemporal database built around the idea that corrections are appends not edits over multi-dimensional layers. You can travel both time axes perfectly: perfect time travel. I also maintain dstest, deterministic simulation testing for Docker workloads scripted in Lua, and contribute to Kubernetes upstream.",
      "",
    ].join("\n"),
    {
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        "Vary": "Accept, Accept-Encoding",
      },
    },
  );
