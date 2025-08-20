'use client';

import { useEffect, useRef } from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Card } from '@/components/ui/card';
import { Copy, ThumbsUp, ThumbsDown, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  type?: 'text' | 'code' | 'image';
}

interface MessageListProps {
  messages: Message[];
  isTyping: boolean;
}

export default function MessageList({ messages, isTyping }: MessageListProps) {
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('ar-EG', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const renderMessage = (message: Message) => {
    const isUser = message.sender === 'user';

    return (
      <div
        key={message.id}
        className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-6`}
      >
        <div className={`flex ${isUser ? 'flex-row-reverse' : 'flex-row'} max-w-[80%] items-start space-x-3 space-x-reverse`}>
          {/* الصورة الرمزية */}
          <Avatar className="w-8 h-8 mt-1">
            <AvatarImage
              src={isUser ? "/user-avatar.png" : "/claude-avatar.png"}
              alt={isUser ? "المستخدم" : "Claude"}
            />
            <AvatarFallback className={isUser ? "bg-[#222222] text-white" : "bg-blue-500 text-white"}>
              {isUser ? "أ" : "C"}
            </AvatarFallback>
          </Avatar>

          {/* محتوى الرسالة */}
          <div className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
            <Card className={`p-4 max-w-none ${
              isUser
                ? 'bg-[#222222] text-white border-[#222222]'
                : 'bg-white border-[#dcdcdc] hover:border-[#bcbcbc] transition-colors'
            }`}>
              <div className={`prose prose-sm max-w-none ${isUser ? 'prose-invert' : ''}`} dir="rtl">
                {message.content.split('\n').map((line, index) => {
                  // تحقق من وجود تنسيق خاص
                  if (line.startsWith('**') && line.endsWith('**')) {
                    return (
                      <h4 key={index} className="font-bold text-lg mb-2 mt-4">
                        {line.slice(2, -2)}
                      </h4>
                    );
                  }

                  if (line.startsWith('```')) {
                    return (
                      <div key={index} className="bg-gray-900 text-gray-100 p-3 rounded-lg font-mono text-sm my-3 overflow-x-auto">
                        <code>{line.slice(3)}</code>
                      </div>
                    );
                  }

                  if (line.startsWith('•') || line.startsWith('✅')) {
                    return (
                      <div key={index} className="flex items-center mb-1" dir="rtl">
                        <span className="ml-2">{line.charAt(0)}</span>
                        <span>{line.slice(1).trim()}</span>
                      </div>
                    );
                  }

                  return line.trim() ? (
                    <p key={index} className="mb-2 leading-relaxed">
                      {line}
                    </p>
                  ) : (
                    <br key={index} />
                  );
                })}
              </div>
            </Card>

            {/* معلومات إضافية */}
            <div className={`flex items-center mt-2 space-x-2 space-x-reverse text-xs text-[#9d9d9d] ${isUser ? 'flex-row-reverse' : 'flex-row'}`}>
              <span>{formatTime(message.timestamp)}</span>

              {!isUser && (
                <>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="h-6 w-6 hover:bg-gray-100"
                    onClick={() => copyToClipboard(message.content)}
                  >
                    <Copy className="h-3 w-3" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="h-6 w-6 hover:bg-gray-100"
                  >
                    <ThumbsUp className="h-3 w-3" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="h-6 w-6 hover:bg-gray-100"
                  >
                    <ThumbsDown className="h-3 w-3" />
                  </Button>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="h-6 w-6 hover:bg-gray-100"
                  >
                    <RotateCcw className="h-3 w-3" />
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-1">
      {messages.map(renderMessage)}

      {/* مؤشر الكتابة */}
      {isTyping && (
        <div className="flex justify-start mb-6">
          <div className="flex items-start space-x-3 space-x-reverse">
            <Avatar className="w-8 h-8 mt-1">
              <AvatarFallback className="bg-blue-500 text-white">C</AvatarFallback>
            </Avatar>
            <Card className="p-4 bg-white border-[#dcdcdc]">
              <div className="flex items-center space-x-1">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-[#7c7c7c] rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-[#7c7c7c] rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-[#7c7c7c] rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
                <span className="text-sm text-[#7c7c7c] mr-2">Claude يكتب...</span>
              </div>
            </Card>
          </div>
        </div>
      )}

      <div ref={messagesEndRef} />
    </div>
  );
}
