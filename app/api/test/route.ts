import client from "@/lib/mongodb";

import { NextResponse } from "next/server";
export async function GET() {
    await client.connect();

return NextResponse.json({
  message: "MongoDB Connected Successfully",
});

}