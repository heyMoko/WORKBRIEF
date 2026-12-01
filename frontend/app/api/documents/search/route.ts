import { backendUrl } from "@/lib/backend";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const query = url.searchParams.get("q") ?? "";
  const mode = url.searchParams.get("mode") ?? "keyword";
  try {
    const response = await fetch(
      backendUrl(`/documents/search?query=${encodeURIComponent(query)}&mode=${encodeURIComponent(mode)}`),
      { headers: { Authorization: request.headers.get("authorization") ?? "" }, cache: "no-store" },
    );
    return Response.json(await response.json(), { status: response.status });
  } catch {
    return Response.json(
      { detail: "Python 서버에 연결할 수 없어요. 8000번 서버가 켜져 있는지 확인해주세요." },
      { status: 502 },
    );
  }
}
