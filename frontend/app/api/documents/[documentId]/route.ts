import { backendUrl } from "@/lib/backend";

type RouteContext = { params: Promise<{ documentId: string }> };

export async function DELETE(request: Request, { params }: RouteContext) {
  const { documentId } = await params;
  try {
    const response = await fetch(backendUrl(`/documents/${encodeURIComponent(documentId)}`), {
      method: "DELETE",
      headers: { Authorization: request.headers.get("authorization") ?? "" },
      cache: "no-store",
    });
    return Response.json(await response.json(), { status: response.status });
  } catch {
    return Response.json({ detail: "Python 서버에 연결할 수 없어요." }, { status: 502 });
  }
}
