import { listProfessionals } from "../../../services/professionals";

export const dynamic = "force-static";

export async function GET() {
  return Response.json(await listProfessionals());
}
