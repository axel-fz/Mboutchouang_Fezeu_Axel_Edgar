import { NextResponse } from "next/server";
import fs from "node:fs/promises";
import path from "node:path";

export async function GET() {
  const resumeDir = path.join(process.cwd(), "resume");

  try {
    const entries = await fs.readdir(resumeDir);
    const pdfFile = entries.find((file) => file.toLowerCase().endsWith(".pdf"));

    if (!pdfFile) {
      return NextResponse.json({ error: "Resume not found" }, { status: 404 });
    }

    const filePath = path.join(resumeDir, pdfFile);
    const fileBuffer = await fs.readFile(filePath);

    return new NextResponse(new Uint8Array(fileBuffer), {
      status: 200,
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `attachment; filename="${pdfFile}"`,
        "Cache-Control": "public, max-age=3600",
      },
    });
  } catch {
    return NextResponse.json({ error: "Failed to load resume" }, { status: 500 });
  }
}
