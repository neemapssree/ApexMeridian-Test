'use client'

import { X } from "lucide-react";

const Modal = ({ isOpen, onClose, children }) => {
    if (!isOpen) return null;

    return (
        // Overlay for the background
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[100] animate-in fade-in duration-300">
            <div
                className="bg-white p-8 rounded-2xl shadow-2xl relative max-w-lg w-full mx-4 animate-in zoom-in-95 duration-300"
                onClick={(e) => e.stopPropagation()}
            >
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
                >
                    <X size={24} />
                </button>
                {children}
            </div>
        </div>
    )
}

export default Modal;