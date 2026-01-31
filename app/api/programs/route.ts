import { NextResponse } from "next/server";
import { PROGRAMS } from "@/lib/data/universities";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const universityId = searchParams.get("universityId");
  const field = searchParams.get("field");
  let list = [...PROGRAMS];
  if (universityId) list = list.filter((p) => p.universityId === universityId);
  if (field) list = list.filter((p) => p.field.toLowerCase().includes(field.toLowerCase()));
  return NextResponse.json(list);
}
