import { slugToTitle } from "@/lib/utils/slug";

export default function InspectorProfilePage({
  params,
}: {
  params: { id: string };
}) {
  return (
    <div className="mx-auto max-w-[1200px] px-6 py-20">
      <h1 className="font-heading text-3xl font-bold text-foreground">
        {slugToTitle(params.id)}
      </h1>
      <p className="mt-2 text-muted-foreground">
        Full inspector profile coming soon.
      </p>
    </div>
  );
}
