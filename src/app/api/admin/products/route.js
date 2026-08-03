import { NextResponse } from "next/server";
import { cmsService } from "@/lib/cms/cmsService";

export async function GET() {
  try {
    const products = await cmsService.getAllProducts();
    return NextResponse.json({ success: true, products });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const body = await req.json();
    const product = await cmsService.saveProduct(body);
    return NextResponse.json({ success: true, product });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
