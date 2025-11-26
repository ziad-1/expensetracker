import { AlertCircle, Check, X } from 'lucide-react'
import React from 'react'

export default function Toast({toast,removeToast}) {
  return (
    <div className='fixed top-4 right-4 z-50 space-y-2 '>
        {/* map method logic */}
        {
          toast.map((t)=>(
            <div key={t.id} className={`flex items-center p-4 rounded-lg shadow-lg 
                            backdrop-blur-sm border transform transition-all 
                            duration-300 ease-in-out
                            ${t.type === "success" 
                            ? "bg-green-900/80 border-green-700 text-green-100" 
                            : t.type === "error" 
                            ? "bg-red-900/80 border-red-700 text-red-100" 
                            : "bg-yellow-900 border-yellow-700 text-yellow-100"}`}>
                {/* conditional rendering */}
                {
                  t.type === "success" && (<Check className='w-5 h-5 mr-2 shrink-0'/>)
                }
                {/* conditional rendering */}
                {
                  t.type === "error" && (<AlertCircle className='w-5 h-5 mr-2 shrink-0'/>)
                }
                {/* conditional rendering */}
                {
                  t.type === "info" && (<AlertCircle className='w-5 h-5 mr-2 shrink-0'/>)
                }
                <span className='mr-2'>{t.message}</span>
                <button 
                    onClick={() => removeToast(t.id)}
                    className='ml-auto text-gray-300 hover:text-white transition-colors'>
                    <X className='w-4 h-4'/>
                </button>
            </div>
          ))
        }
    </div>
  )
}
