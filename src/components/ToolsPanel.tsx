'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  Search,
  Image,
  FileText,
  Calculator,
  Globe,
  Palette,
  Code2,
  Database,
  Zap,
  Brain
} from 'lucide-react';

export default function ToolsPanel() {
  const [searchQuery, setSearchQuery] = useState('');
  const [textToAnalyze, setTextToAnalyze] = useState('');
  const [calculatorInput, setCalculatorInput] = useState('');
  const [translationText, setTranslationText] = useState('');

  const tools = [
    {
      id: 'search',
      name: 'البحث الذكي',
      icon: Search,
      description: 'ابحث في الإنترنت والمعرفة',
      color: 'bg-blue-500'
    },
    {
      id: 'image',
      name: 'معالج الصور',
      icon: Image,
      description: 'تحليل وتعديل الصور',
      color: 'bg-purple-500'
    },
    {
      id: 'text',
      name: 'معالج النصوص',
      icon: FileText,
      description: 'تحليل وتحسين النصوص',
      color: 'bg-green-500'
    },
    {
      id: 'calc',
      name: 'الحاسبة الذكية',
      icon: Calculator,
      description: 'حسابات رياضية معقدة',
      color: 'bg-orange-500'
    },
    {
      id: 'translate',
      name: 'المترجم',
      icon: Globe,
      description: 'ترجمة بين اللغات',
      color: 'bg-red-500'
    },
    {
      id: 'design',
      name: 'مولد التصاميم',
      icon: Palette,
      description: 'إنشاء تصاميم وألوان',
      color: 'bg-pink-500'
    },
    {
      id: 'code-gen',
      name: 'مولد الكود',
      icon: Code2,
      description: 'توليد كود برمجي',
      color: 'bg-indigo-500'
    },
    {
      id: 'data',
      name: 'محلل البيانات',
      icon: Database,
      description: 'تحليل وفهم البيانات',
      color: 'bg-teal-500'
    }
  ];

  const performSearch = () => {
    // محاكاة البحث
    console.log('البحث عن:', searchQuery);
  };

  const analyzeText = () => {
    // محاكاة تحليل النص
    console.log('تحليل النص:', textToAnalyze);
  };

  const calculate = () => {
    try {
      // حساب آمن للعمليات الرياضية
      const result = eval(calculatorInput.replace(/[^0-9+\-*/().\s]/g, ''));
      alert(`النتيجة: ${result}`);
    } catch (error) {
      alert('خطأ في الحساب');
    }
  };

  const translateText = () => {
    // محاكاة الترجمة
    console.log('ترجمة النص:', translationText);
  };

  return (
    <div className="h-full overflow-y-auto">
      <Tabs defaultValue="tools" className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-4">
          <TabsTrigger value="tools">الأدوات</TabsTrigger>
          <TabsTrigger value="quick">سريع</TabsTrigger>
        </TabsList>

        <TabsContent value="tools" className="space-y-3">
          {tools.map((tool) => (
            <Card key={tool.id} className="p-3 hover:shadow-md transition-shadow cursor-pointer">
              <div className="flex items-center space-x-3 space-x-reverse">
                <div className={`p-2 rounded-lg ${tool.color}`}>
                  <tool.icon className="h-4 w-4 text-white" />
                </div>
                <div className="flex-1 text-right">
                  <h4 className="text-sm font-medium text-[#222222]">{tool.name}</h4>
                  <p className="text-xs text-[#7c7c7c]">{tool.description}</p>
                </div>
              </div>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="quick" className="space-y-4">
          {/* البحث السريع */}
          <Card className="p-4">
            <h3 className="text-sm font-medium mb-2 text-right">🔍 بحث سريع</h3>
            <div className="flex space-x-2 space-x-reverse">
              <Input
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="ابحث عن أي شيء..."
                className="text-right"
                dir="rtl"
              />
              <Button size="sm" onClick={performSearch}>بحث</Button>
            </div>
          </Card>

          {/* تحليل النصوص */}
          <Card className="p-4">
            <h3 className="text-sm font-medium mb-2 text-right">📝 تحليل النص</h3>
            <Textarea
              value={textToAnalyze}
              onChange={(e) => setTextToAnalyze(e.target.value)}
              placeholder="اكتب النص للتحليل..."
              className="mb-2 text-right"
              dir="rtl"
            />
            <Button size="sm" onClick={analyzeText} className="w-full">تحليل</Button>
          </Card>

          {/* الحاسبة */}
          <Card className="p-4">
            <h3 className="text-sm font-medium mb-2 text-right">🧮 حاسبة سريعة</h3>
            <div className="flex space-x-2 space-x-reverse">
              <Input
                value={calculatorInput}
                onChange={(e) => setCalculatorInput(e.target.value)}
                placeholder="2 + 2 * 3"
                className="text-right"
                dir="ltr"
              />
              <Button size="sm" onClick={calculate}>=</Button>
            </div>
          </Card>

          {/* الترجمة */}
          <Card className="p-4">
            <h3 className="text-sm font-medium mb-2 text-right">🌍 ترجمة سريعة</h3>
            <Textarea
              value={translationText}
              onChange={(e) => setTranslationText(e.target.value)}
              placeholder="اكتب النص للترجمة..."
              className="mb-2 text-right"
              dir="rtl"
            />
            <div className="flex space-x-2 space-x-reverse">
              <Button size="sm" onClick={translateText} className="flex-1">إلى الإنجليزية</Button>
              <Button size="sm" variant="outline" onClick={translateText} className="flex-1">إلى العربية</Button>
            </div>
          </Card>

          {/* معلومات النظام */}
          <Card className="p-4 bg-gradient-to-r from-blue-50 to-purple-50">
            <div className="flex items-center space-x-2 space-x-reverse mb-2">
              <Brain className="h-4 w-4 text-blue-600" />
              <h3 className="text-sm font-medium text-blue-900">حالة النظام</h3>
            </div>
            <div className="space-y-1 text-xs text-blue-800">
              <p>✅ جميع الأنظمة تعمل بشكل طبيعي</p>
              <p>🚀 السرعة: ممتازة</p>
              <p>🧠 الذاكرة: متاحة</p>
              <p>🔒 الأمان: مفعل</p>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
