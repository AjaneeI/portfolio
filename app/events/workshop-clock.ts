import { connection } from "next/server";

// Read the clock only after the server has an incoming request.
export async function getWorkshopTime(): Promise<number> {
  await connection();
  return Date.now();
}

