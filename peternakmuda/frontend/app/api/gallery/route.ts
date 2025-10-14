import { NextResponse } from "next/server";
import gallery from "@/data/gallery.json";

export async function GET() {
    return NextResponse.json(gallery);
}