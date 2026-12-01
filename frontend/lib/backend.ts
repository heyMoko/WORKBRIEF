const backendBaseUrl = process.env.WORKBRIEF_API_URL ?? "http://127.0.0.1:8000";

export function backendUrl(path: string) {
  return `${backendBaseUrl.replace(/\/$/, "")}${path.startsWith("/") ? path : `/${path}`}`;
}
