export async function loginUser(data) {
  const response = await fetch("/api/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Authorization": "Bearer token"
    },
    body: JSON.stringify(data)
  });

  return response.json();
}
