export async function GET(
  request: Request,
  { params }: { params: Promise<Record<string, string>> },
) {
  const { id, code, belt } = await params;
  return Response.json({
    name: "belt",
    id: id,
    code: code,
    belt: belt,
  });
}
