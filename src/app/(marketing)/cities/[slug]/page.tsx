import { slugToTitle } from "@/lib/utils/slug";

export default function CityDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  return (
    <div className="mx-auto max-w-[1200px] px-6 py-20">
      <h1 className="font-heading text-3xl font-bold text-foreground">
        Car Inspection in {slugToTitle(params.slug)}
      </h1>
      <p className="mt-2 text-muted-foreground">
        City-specific coverage details coming soon.
      </p>
    </div>
  );
}
