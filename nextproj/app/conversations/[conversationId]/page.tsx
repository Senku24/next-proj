import { db } from "../../../../src/prisma/db";

export default async function ConversationPage({params}: { params: Promise<{ conversationId: string }> }) {
    const { conversationId } = await params;
    const messages = await db.orm.public.Message.where({ conversationId }).all();

    return (
        <div className="flex flex-col justify-between h-screen w-screen">
            <div className="flex-1">
            {messages.map((message) => <div key={message.id} className= "border rounded m-2 p-6 bg-gray-50">
                {message.message }
                </div>)}
            </div>
            <div className="border rounded">
                
                <input type="text" placeholder="start typing..." 
                className="w-336 m-2 p-6 bg-gray-50 border rounded"
                />
                <button 
                    className="bg-blue-200 text-black p-6 rounded m-2 cursor-pointer"
                >
                Send
                </button>
            </div>
        </div>
    )
}
