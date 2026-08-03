import { NextResponse } from "next/server";
import { cmsService } from "@/lib/cms/cmsService";

export async function GET() {
  try {
    const orders = await cmsService.getAllOrders();
    return NextResponse.json({ success: true, orders });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
