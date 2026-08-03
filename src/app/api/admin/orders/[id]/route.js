import { NextResponse } from "next/server";
import { cmsService } from "@/lib/cms/cmsService";

export async function PUT(req, { params }) {
  try {
    const { id } = await params;
    const { status, note, trackingNumber } = await req.json();

    const order = await cmsService.updateOrderStatus(id, status, note, trackingNumber);
    return NextResponse.json({ success: true, order });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
