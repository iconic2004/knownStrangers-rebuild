import { NextResponse } from "next/server";
import { cmsService } from "@/lib/cms/cmsService";
import fs from "fs/promises";
import path from "path";

export async function GET() {
  try {
    const media = await cmsService.getMedia();
    return NextResponse.json({ success: true, media });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function POST(req) {
  try {
    const formData = await req.formData();
    const file = formData.get("file");

    if (!file) {
      return NextResponse.json({ success: false, error: "No file provided" }, { status: 400 });
    }

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Validate size (max 10MB)
    if (buffer.length > 10 * 1024 * 1024) {
      return NextResponse.json({ success: false, error: "Image size must be less than 10MB" }, { status: 400 });
    }

    const uploadsDir = path.join(process.cwd(), "public", "uploads");
    await fs.mkdir(uploadsDir, { recursive: true });

    const ext = path.extname(file.name) || ".png";
    const filename = `ks_${Date.now()}_${Math.random().toString(36).substring(2, 7)}${ext}`;
    const filePath = path.join(uploadsDir, filename);

    await fs.writeFile(filePath, buffer);

    const asset = {
      id: `med-${Date.now()}`,
      filename: file.name,
      url: `/uploads/${filename}`,
      sizeBytes: buffer.length,
      mimeType: file.type || "image/png",
      uploadedAt: new Date().toISOString(),
    };

    await cmsService.addMediaAsset(asset);

    return NextResponse.json({ success: true, media: asset });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}

export async function DELETE(req) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");
    if (!id) return NextResponse.json({ success: false, error: "ID required" }, { status: 400 });

    await cmsService.deleteMediaAsset(id);
    return NextResponse.json({ success: true, message: "Media deleted" });
  } catch (error) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
