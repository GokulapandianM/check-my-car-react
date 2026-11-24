import { slugToTitle } from "@/lib/utils/slug";

export default function ServiceDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  return (
    <div className="mx-auto max-w-[1200px] px-6 py-20">
      <h1 className="font-heading text-3xl font-bold text-foreground">
        {slugToTitle(params.slug)}
      </h1>
      <p className="mt-2 text-muted-foreground">
        Detailed service information coming soon.
      </p>
    </div>
  );
}
