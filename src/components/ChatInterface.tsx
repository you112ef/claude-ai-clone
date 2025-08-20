'use client';

import { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Separator } from '@/components/ui/separator';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Send, Paperclip, Code, Image, FileText, Settings } from 'lucide-react';
import MessageList from './MessageList';
import CodeEditor from './CodeEditor';
import ToolsPanel from './ToolsPanel';

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  type?: 'text' | 'code' | 'image';
}

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      content: 'مرحباً! أنا Claude AI - مساعدك الذكي الشامل. يمكنني مساعدتك في البرمجة، التطوير، التحليل، الكتابة، والكثير من المهام الأخرى. كيف يمكنني مساعدتك اليوم؟',
      sender: 'ai',
      timestamp: new Date(),
      type: 'text'
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [activeTab, setActiveTab] = useState('chat');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const simulateAIResponse = async (userMessage: string): Promise<string> => {
    // محاكاة تفكير الذكي الاصطناعي
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

    const responses = {
      // استجابات البرمجة
      programming: [
        'سأساعدك في كتابة هذا الكود. إليك حل مفصل مع الشرح:',
        'هذا مثال ممتاز للبرمجة! دعني أكتب لك الكود المطلوب:',
        'يمكنني إنشاء هذا التطبيق خطوة بخطوة. سأبدأ بالهيكل الأساسي:'
      ],
      // استجابات التحليل
      analysis: [
        'بناءً على تحليلي للبيانات، إليك النتائج:',
        'بعد دراسة المعطيات، يمكنني أن أقدم لك هذا التحليل:',
        'سأحلل هذا الموضوع من عدة زوايا:'
      ],
      // استجابات عامة
      general: [
        'هذا سؤال رائع! دعني أفكر في أفضل طريقة للإجابة:',
        'يسعدني مساعدتك في هذا الموضوع. إليك ما أعرفه:',
        'بناءً على خبرتي وتدريبي، يمكنني أن أخبرك التالي:'
      ]
    };

    // تحديد نوع الاستجابة بناءً على محتوى الرسالة
    let responseType = 'general';
    if (userMessage.includes('كود') || userMessage.includes('برمجة') || userMessage.includes('تطبيق')) {
      responseType = 'programming';
    } else if (userMessage.includes('تحليل') || userMessage.includes('بيانات') || userMessage.includes('إحصائيات')) {
      responseType = 'analysis';
    }

    const responseArray = responses[responseType as keyof typeof responses];
    const baseResponse = responseArray[Math.floor(Math.random() * responseArray.length)];

    // إنشاء استجابة مخصصة بناءً على السؤال
    if (userMessage.includes('موقع') || userMessage.includes('تطبيق ويب')) {
      return `${baseResponse}

سأقوم بإنشاء موقع ويب متكامل لك. سأستخدم أحدث التقنيات:

**التقنيات المستخدمة:**
- React.js للواجهة الأمامية
- Next.js للأداء المحسن
- Tailwind CSS للتصميم
- TypeScript للأمان البرمجي

**الميزات المطلوبة:**
✅ تصميم متجاوب
✅ أداء سريع
✅ واجهة مستخدم حديثة
✅ أمان عالي

هل تريد أن أبدأ بكتابة الكود الآن؟`;
    }

    return `${baseResponse}

${userMessage}

هذا موضوع مثير للاهتمام! يمكنني مساعدتك في تطوير هذه الفكرة أكثر. سأعمل على إنشاء حل شامل يتضمن:

• التخطيط والتصميم
• الكتابة والبرمجة
• التحليل والتطوير
• الاختبار والتحسين

هل تريد أن نبدأ بخطوة معينة أو لديك تفاصيل إضافية؟`;
  };

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    // إضافة رسالة المستخدم
    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputMessage,
      sender: 'user',
      timestamp: new Date(),
      type: 'text'
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);

    // محاكاة استجابة الذكي الاصطناعي
    try {
      const aiResponse = await simulateAIResponse(inputMessage);
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        content: aiResponse,
        sender: 'ai',
        timestamp: new Date(),
        type: 'text'
      };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error('Error generating AI response:', error);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  return (
    <div className="flex h-screen bg-[#fbfbfb]">
      {/* الشريط الجانبي */}
      <div className="w-80 bg-white border-r border-[#dcdcdc] flex flex-col">
        <div className="p-4 border-b border-[#dcdcdc]">
          <h2 className="text-lg font-semibold text-[#222222] mb-2">Claude AI</h2>
          <p className="text-sm text-[#7c7c7c]">مساعدك الذكي الشامل</p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="flex-1 flex flex-col">
          <TabsList className="grid w-full grid-cols-3 m-4">
            <TabsTrigger value="chat" className="text-xs">المحادثة</TabsTrigger>
            <TabsTrigger value="tools" className="text-xs">الأدوات</TabsTrigger>
            <TabsTrigger value="code" className="text-xs">الكود</TabsTrigger>
          </TabsList>

          <TabsContent value="chat" className="flex-1 p-4">
            <div className="space-y-3">
              <Button variant="outline" className="w-full justify-start text-right" size="sm">
                <FileText className="ml-2 h-4 w-4" />
                محادثة جديدة
              </Button>
              <Button variant="outline" className="w-full justify-start text-right" size="sm">
                <Code className="ml-2 h-4 w-4" />
                مشروع برمجي
              </Button>
              <Button variant="outline" className="w-full justify-start text-right" size="sm">
                <Image className="ml-2 h-4 w-4" />
                معالجة صور
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="tools" className="flex-1">
            <ToolsPanel />
          </TabsContent>

          <TabsContent value="code" className="flex-1">
            <div className="p-4">
              <CodeEditor />
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* منطقة المحادثة الرئيسية */}
      <div className="flex-1 flex flex-col">
        {/* منطقة الرسائل */}
        <ScrollArea className="flex-1 p-6">
          <MessageList messages={messages} isTyping={isTyping} />
        </ScrollArea>

        <Separator />

        {/* منطقة إدخال الرسالة */}
        <div className="p-6 bg-white">
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <Textarea
                ref={textareaRef}
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="اكتب رسالتك هنا... (اضغط Enter للإرسال، Shift+Enter لسطر جديد)"
                className="min-h-[80px] pl-12 pr-20 text-right resize-none border-[#dcdcdc] focus:border-[#222222]"
                dir="rtl"
              />

              {/* أيقونة المرفقات */}
              <Button
                size="icon"
                variant="ghost"
                className="absolute left-3 bottom-3 h-8 w-8 text-[#7c7c7c] hover:text-[#222222]"
              >
                <Paperclip className="h-4 w-4" />
              </Button>

              {/* زر الإرسال */}
              <Button
                onClick={handleSendMessage}
                size="icon"
                className="absolute right-3 bottom-3 h-8 w-8 bg-[#222222] hover:bg-[#333333]"
                disabled={!inputMessage.trim() || isTyping}
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>

            <div className="flex items-center justify-between mt-3 text-xs text-[#9d9d9d]">
              <span>Claude AI يمكنه مساعدتك في البرمجة، التحليل، الكتابة والمزيد</span>
              <span>{inputMessage.length}/4000</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
