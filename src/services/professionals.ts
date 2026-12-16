import profiles from "../mocks/professionals.json";

export type Professional = {
  id: string;
  name: string;
  specialty: string;
  mode: "Online" | "Presencial";
  city: string;
  state: string;
  pronouns: string;
  badges: string[];
  hours: string;
  care: string;
};

export async function listProfessionals(): Promise<Professional[]> {
  return profiles.map((profile) => {
    const { mode } = profile;
    if (mode !== "Online" && mode !== "Presencial")
      throw new Error("Modalidade inválida");
    return { ...profile, mode };
  });
}
