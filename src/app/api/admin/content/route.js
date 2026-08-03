import { NextResponse } from "next/server";
import { cmsService } from "@/lib/cms/cmsService";

export async function GET() {
  try {
    const content = await cmsService.getSiteContent();
    return NextResponse.json({ success: true, content });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const body = await req.json();
    const updated = await cmsService.saveSiteContent(body);
    return NextResponse.json({ success: true, content: updated });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
