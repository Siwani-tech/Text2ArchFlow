import type { ArchitectureResponse } from "../types/diagram";

export async function generateArchitecture(
  query: string
): Promise<ArchitectureResponse> {
  const response = await fetch(
    "http://localhost:8080/generate",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ query }),
    }
  );

  return response.json();
}