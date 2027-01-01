import { cookies } from "next/headers";

export async function getServerCookie(key: string) {
  const cookieStore = await cookies();
  return cookieStore.get(key)?.value;
}
