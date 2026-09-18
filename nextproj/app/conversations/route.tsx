import { NextRequest } from "next/server";
import { db } from "../../../src/prisma/db";

export async function POST(req: NextRequest) {
    const body = await req.json();
    const response = await db.orm.public.Conversation.create({
        initialPrompt: body.prompt,
    });
    await db.orm.public.Message.create({
        conversationId: response.id,
        message: body.prompt,
        role: "User",
    });
    return Response.json({ message: "convo started..", id: response.id });
}


// export async function GET(req: NextRequest) {
//     const messageId = req.nextUrl.searchParams.get("messageId");
//     return Response.json({ message: "GET request received" });
// }
