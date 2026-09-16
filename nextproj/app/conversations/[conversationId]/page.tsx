"use client";

export default function() {
    return (
        <div className="flex flex-col justify-between h-screen w-screen">
            <div className="flex-1"></div>
            <div className="border rounded">
                
                <input type="text" placeholder="start typing..." 
                className="w-336 m-2 p-6 bg-gray-50 border rounded"
                />
                <button 
                    className="bg-blue-200 text-black p-6 rounded m-2 cursor-pointer"
                    onClick={async () => {
                    }}  
                >
                Send
                </button>
            </div>
        </div>
    )
}