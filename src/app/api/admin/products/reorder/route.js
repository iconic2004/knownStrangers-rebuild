import { NextResponse } from "next/server";
import { cmsService } from "@/lib/cms/cmsService";

export async function POST(req) {
  try {
    const { productIds } = await req.json();
    if (!Array.isArray(productIds)) {
      return NextResponse.json({ success: false, error: "Invalid array of productIds" }, { status: 400 });
    }
    const products = await cmsService.reorderProducts(productIds);
    return NextResponse.json({ success: true, products });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
