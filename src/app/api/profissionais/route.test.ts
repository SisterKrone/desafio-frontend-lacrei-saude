import { expect, test } from "vitest";
import { GET } from "./route";

test("GET /api/profissionais entrega dez perfis distintos e completos", async () => {
  const response = await GET();
  expect(response.status).toBe(200);
  expect(response.headers.get("content-type")).toContain("application/json");
  const profiles = await response.json();
  expect(profiles).toHaveLength(10);
  expect(new Set(profiles.map(({ id }: { id: string }) => id)).size).toBe(10);
  const filled = expect.stringMatching(/\S/);
  for (const profile of profiles) {
    expect(profile).toMatchObject({
      id: filled,
      name: filled,
      specialty: filled,
      city: filled,
      state: expect.stringMatching(/^[A-Z]{2}$/),
      pronouns: filled,
      mode: expect.stringMatching(/^(Online|Presencial)$/),
      badges: expect.arrayContaining([filled]),
      hours: filled,
      care: filled,
    });
  }
});
