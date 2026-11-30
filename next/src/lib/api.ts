const API_URL = process.env.NEXT_PUBLIC_API_URL!;

export async function authenticatedFetch(
  path: string,
  options: RequestInit = {},
) {
  const requestOptions: RequestInit = {
    ...options,
    credentials: "include",
  };

  const response = await fetch(`${API_URL}${path}`, requestOptions);

  if (response.status !== 401) {
    return response;
  }

  const refreshResponse = await fetch(`${API_URL}/api/auth/refresh`, {
    method: "POST",
    credentials: "include",
    signal: options.signal,
  });

  if (!refreshResponse.ok) {
    return response;
  }
  return fetch(`${API_URL}${path}`, requestOptions);
}
