import { io } from "next/cache";

export async function CurrentYear() {
  await io();
  const year = new Date().getFullYear();

  return <time dateTime={String(year)}>{year}</time>;
}
