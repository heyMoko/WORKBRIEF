import { backendUrl } from "@/lib/backend";

export async function GET(request: Request) {
  try {
    const response = await fetch(backendUrl("/auth/me"), { headers: { Authorization: request.headers.get("authorization") ?? "" }, cache: "no-store" });
    return Response.json(await response.json(), { status: response.status });
  } catch { return Response.json({ detail: "Python 서버에 연결할 수 없어요." }, { status: 502 }); }
}
