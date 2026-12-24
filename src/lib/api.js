
const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export async function fetcher(url, options = {}) {
  if (!BASE_URL) {
    throw new Error("API URL is not configured");
  }

  const res = await fetch(`${BASE_URL}${url}`, {
    ...options,
    credentials: "include",
    headers: {
      ...(options.body instanceof FormData
        ? {}
        : { "Content-Type": "application/json" }),
      ...options.headers,
    },
  });

  const contentType = res.headers.get("content-type");

  let data;

  if (contentType?.includes("application/json")) {
    data = await res.json();
  } else {
    const text = await res.text();
    data = { message: text || "Unexpected server response" };
  }

  if (!res.ok) {
    throw new Error(
      data.message || `Request failed with status ${res.status}`
    );
  }

  return data;
}
