
import React, { useState, useRef, useEffect } from 'react';
import { type ChatMessage, MessageAuthor } from '../types';
import { getAssistantResponse } from '../services/geminiService';
import { SparklesIcon } from './icons/SparklesIcon';
import { PaperAirplaneIcon } from './icons/PaperAirplaneIcon';

const ChatBubble: React.FC<{ message: ChatMessage }> = ({ message }) => {
    const isUser = message.author === MessageAuthor.User;
    const bubbleClasses = isUser
        ? 'bg-blue-600 self-end'
        : 'bg-gray-700 self-start';
    const textClasses = isUser ? 'text-white' : 'text-gray-200';

    return (
        <div className={`max-w-md w-fit rounded-2xl px-4 py-3 ${bubbleClasses} ${textClasses}`}>
            <p className="whitespace-pre-wrap">{message.text}</p>
        </div>
    );
};


const LoadingBubble: React.FC = () => (
    <div className="bg-gray-700 self-start rounded-2xl px-4 py-3 flex items-center space-x-2">
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse [animation-delay:-0.3s]"></div>
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse [animation-delay:-0.15s]"></div>
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"></div>
    </div>
);


export const AssistantChat: React.FC = () => {
    const [messages, setMessages] = useState<ChatMessage[]>([
        { author: MessageAuthor.AI, text: "Hello! I'm your PC AI Guardian. How can I help you today?" }
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isLoading]);

    const handleSend = async () => {
        if (input.trim() === '' || isLoading) return;

        const userMessage: ChatMessage = { author: MessageAuthor.User, text: input };
        const newMessages = [...messages, userMessage];
        setMessages(newMessages);
        setInput('');
        setIsLoading(true);

        const aiResponseText = await getAssistantResponse(newMessages, input);
        const aiMessage: ChatMessage = { author: MessageAuthor.AI, text: aiResponseText };

        setMessages(prevMessages => [...prevMessages, aiMessage]);
        setIsLoading(false);
    };

    const handleKeyPress = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSend();
        }
    };


    return (
        <div className="bg-gray-800 rounded-xl shadow-2xl border border-gray-700 h-[48rem] flex flex-col">
            <div className="p-4 border-b border-gray-700 flex items-center">
                <SparklesIcon className="w-6 h-6 text-cyan-300" />
                <h2 className="text-xl font-semibold ml-3 text-cyan-300">Personal Assistant</h2>
            </div>
            <div className="flex-1 p-6 overflow-y-auto space-y-4">
                {messages.map((msg, index) => (
                    <ChatBubble key={index} message={msg} />
                ))}
                {isLoading && <LoadingBubble />}
                <div ref={messagesEndRef} />
            </div>
            <div className="p-4 border-t border-gray-700">
                <div className="flex items-center bg-gray-700 rounded-lg">
                    <textarea
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={handleKeyPress}
                        placeholder="Ask me anything..."
                        className="flex-1 bg-transparent p-3 text-gray-200 focus:outline-none resize-none"
                        rows={1}
                        disabled={isLoading}
                    />
                    <button
                        onClick={handleSend}
                        disabled={isLoading || input.trim() === ''}
                        className="p-3 text-gray-400 hover:text-cyan-400 disabled:text-gray-600 disabled:cursor-not-allowed transition-colors"
                    >
                        <PaperAirplaneIcon className="w-6 h-6" />
                    </button>
                </div>
            </div>
        </div>
    );
};
