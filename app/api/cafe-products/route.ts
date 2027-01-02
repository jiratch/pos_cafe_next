import { getCafeProducts } from "@/lib/cafe-products";
import { NextResponse } from "next/server";

export async function GET(): Promise<NextResponse> {
  try {
    const data = await getCafeProducts();
    return NextResponse.json(data);
  } catch (err) {
    const message = err instanceof Error ? err.message : "BFF error";
    return NextResponse.json({ error: message }, { status: 502 });
  }
}
