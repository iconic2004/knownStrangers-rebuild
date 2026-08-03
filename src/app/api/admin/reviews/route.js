import { NextResponse } from "next/server";
import { cmsService } from "@/lib/cms/cmsService";

export async function GET() {
  try {
    const reviews = await cmsService.getReviews();
    return NextResponse.json({ success: true, reviews });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function PUT(req) {
  try {
    const { id, ...updateData } = await req.json();
    const updated = await cmsService.updateReview(id, updateData);
    return NextResponse.json({ success: true, review: updated });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function DELETE(req) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ success: false, error: "ID required" }, { status: 400 });

    await cmsService.deleteReview(id);
    return NextResponse.json({ success: true, message: "Review deleted" });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
