"use client";

import axios from "axios";
import { useState } from "react";

export function ChatBox() {
    const [message, setMessage] = useState("");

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
                        onClick={() => {
                        axios.post("");
                        }}
                    >
                    Send
                    </button>
                </span>
            </div>
        </div>
    )
}
