import { NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export async function POST(request: Request) {
  try {
    const updatedContent = await request.json();

    if (!updatedContent || typeof updatedContent !== "object") {
      return NextResponse.json(
        { error: "Invalid content payload structure." },
        { status: 400 }
      );
    }

    const filePath = path.join(process.cwd(), "app", "data", "content.json");
    
    // Write formatted JSON back to the content database file
    fs.writeFileSync(filePath, JSON.stringify(updatedContent, null, 2), "utf-8");

    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    console.error("API Save Content error:", error);
    const errorMessage = error instanceof Error ? error.message : "Failed to update content.";
    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}
