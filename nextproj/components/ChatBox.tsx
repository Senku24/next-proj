"use client";
import axios from "axios";
import { useRouter } from "next/dist/client/components/navigation";
import { useState } from "react";

export function ChatBox() {
    const [message, setMessage] = useState("");
    const router = useRouter();

    return(
        <div>
            <div className="flex justify-center">
                <span className="border rounded ">
                    <input type="text" placeholder="start typing..." 
                    className="w-128 p-6"
                    onChange={(e) => setMessage(e.target.value)}
                    />
                    <button 
                        className="bg-blue-200 text-black p-6 rounded m-2 cursor-pointer"
                        onClick={async () => {
                        const response = await axios.post("/conversations", {
                            prompt: message
                        });
                        router.push(`/conversations/${response.data.id}`);
                        // alert(`Conversation ID: ${response.data.id}`);
                        }}
                        
                    >
                    Send
                    </button>
                </span>
            </div>
        </div>
    )
}
