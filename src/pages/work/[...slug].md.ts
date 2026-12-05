import type { APIRoute } from "astro";
import { type CollectionEntry, getCollection } from "astro:content";

export async function getStaticPaths() {
  const items = await getCollection("work");
  return items.map((item) => ({
    params: { slug: item.slug },
    props: { item },
  }));
}

type Props = { item: CollectionEntry<"work"> };

export const GET: APIRoute = async ({ props }) => {
  const { item } = props as Props;
  const endDate = item.data.dateEnd
    ? typeof item.data.dateEnd === "string"
      ? item.data.dateEnd
      : item.data.dateEnd.toISOString().slice(0, 10)
    : "Present";
  const body = item.body ?? "";
  return new Response(
    [
      `# ${item.data.role} at ${item.data.company}`,
      "",
      `${item.data.dateStart.toISOString().slice(0, 10)} to ${endDate}`,
      "",
      `URL: ${new URL(`/work/${item.slug}/`, import.meta.env.SITE).href}`,
      "",
      body,
      "",
    ].join("\n"),
    {
      headers: {
        "Content-Type": "text/markdown; charset=utf-8",
        "Vary": "Accept, Accept-Encoding",
      },
    },
  );
};
