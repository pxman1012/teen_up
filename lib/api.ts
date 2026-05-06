export async function api(url: string, options?: any) {
  const res = await fetch(url, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });

  const data = await res.json();

  if (!res.ok) throw new Error(data.error || "API error");

  return data;
}
