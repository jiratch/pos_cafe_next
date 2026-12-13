export const instant = false

export default async function ContentPage({
  params,
}: {
  params: Promise<{ slug: string; id: string }>;
}) {
  const { slug, id } = await params;

  return (
    <div>
      <h1>Slug is ... {slug}</h1>
      <h1>id is ... {id}</h1>
    </div>
  );
}
