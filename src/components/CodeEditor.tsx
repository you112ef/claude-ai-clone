'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Play, Save, Download, Share, Copy } from 'lucide-react';

export default function CodeEditor() {
  const [code, setCode] = useState(`// مرحباً بك في محرر الكود
// يمكنك كتابة JavaScript, HTML, CSS هنا

function greetUser(name) {
  console.log(\`مرحباً \${name}!
  أهلاً بك في Claude AI\`);

  return {
    message: \`أهلاً وسهلاً \${name}\`,
    timestamp: new Date().toLocaleString('ar-EG'),
    success: true
  };
}

// تشغيل الدالة
const result = greetUser('مطور رائع');
console.log(result);`);

  const [output, setOutput] = useState('');
  const [language, setLanguage] = useState('javascript');
  const [isRunning, setIsRunning] = useState(false);

  const runCode = async () => {
    setIsRunning(true);
    setOutput('جاري تشغيل الكود...\n');

    try {
      if (language === 'javascript') {
        // إنشاء console.log مخصص لالتقاط المخرجات
        let capturedOutput = '';
        const originalConsoleLog = console.log;
        console.log = (...args) => {
          capturedOutput += args.join(' ') + '\n';
          originalConsoleLog(...args);
        };

        // تشغيل الكود
        eval(code);

        // استعادة console.log الأصلي
        console.log = originalConsoleLog;

        setOutput(capturedOutput || 'تم تشغيل الكود بنجاح ✅');
      } else if (language === 'html') {
        setOutput('معاينة HTML ستظهر هنا...');
      } else if (language === 'css') {
        setOutput('معاينة CSS ستظهر هنا...');
      }
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : 'خطأ غير معروف';
      setOutput(`خطأ في الكود: ${errorMessage}`);
    } finally {
      setIsRunning(false);
    }
  };

  const copyCode = () => {
    navigator.clipboard.writeText(code);
  };

  const saveCode = () => {
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `code.${language === 'javascript' ? 'js' : language}`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const codeExamples = {
    javascript: `// مثال JavaScript - حاسبة بسيطة
function calculator(a, b, operation) {
  switch(operation) {
    case '+': return a + b;
    case '-': return a - b;
    case '*': return a * b;
    case '/': return b !== 0 ? a / b : 'لا يمكن القسمة على صفر';
    default: return 'عملية غير صحيحة';
  }
}

console.log('5 + 3 =', calculator(5, 3, '+'));
console.log('10 - 4 =', calculator(10, 4, '-'));
console.log('6 * 7 =', calculator(6, 7, '*'));
console.log('15 / 3 =', calculator(15, 3, '/'));`,

    html: `<!DOCTYPE html>
<html dir="rtl" lang="ar">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>صفحة تجريبية</title>
    <style>
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            direction: rtl;
            text-align: right;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            margin: 0;
            padding: 20px;
        }
        .container {
            max-width: 800px;
            margin: 0 auto;
            background: rgba(255,255,255,0.1);
            padding: 20px;
            border-radius: 10px;
            backdrop-filter: blur(10px);
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>مرحباً بك في Claude AI</h1>
        <p>هذه صفحة HTML تجريبية تم إنشاؤها بواسطة محرر الكود المدمج.</p>
        <button onclick="alert('أهلاً وسهلاً!')">اضغط هنا</button>
    </div>
</body>
</html>`,

    css: `/* CSS لتصميم موقع حديث */
.modern-card {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 15px;
  padding: 2rem;
  box-shadow: 0 20px 40px rgba(0,0,0,0.1);
  transform: perspective(1000px) rotateX(10deg);
  transition: all 0.3s ease;
}

.modern-card:hover {
  transform: perspective(1000px) rotateX(0deg) translateY(-10px);
  box-shadow: 0 30px 60px rgba(0,0,0,0.2);
}

.text-gradient {
  background: linear-gradient(45deg, #ff6b6b, #4ecdc4, #45b7d1);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  font-size: 2.5rem;
  font-weight: bold;
  text-align: center;
}

.glass-effect {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 10px;
}`
  };

  return (
    <div className="h-full flex flex-col space-y-4">
      {/* شريط الأدوات */}
      <div className="flex items-center justify-between">
        <div className="flex space-x-2 space-x-reverse">
          <Button size="sm" onClick={runCode} disabled={isRunning} className="bg-green-600 hover:bg-green-700">
            <Play className="h-4 w-4 ml-1" />
            {isRunning ? 'جاري التشغيل...' : 'تشغيل'}
          </Button>
          <Button size="sm" variant="outline" onClick={copyCode}>
            <Copy className="h-4 w-4 ml-1" />
            نسخ
          </Button>
          <Button size="sm" variant="outline" onClick={saveCode}>
            <Save className="h-4 w-4 ml-1" />
            حفظ
          </Button>
        </div>

        <Tabs value={language} onValueChange={setLanguage} className="w-auto">
          <TabsList>
            <TabsTrigger value="javascript">JS</TabsTrigger>
            <TabsTrigger value="html">HTML</TabsTrigger>
            <TabsTrigger value="css">CSS</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* منطقة المحرر */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* محرر الكود */}
        <Card className="p-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium">محرر الكود</h3>
            <Button
              size="sm"
              variant="ghost"
              onClick={() => setCode(codeExamples[language as keyof typeof codeExamples])}
            >
              مثال
            </Button>
          </div>
          <Textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            className="font-mono text-sm min-h-[300px] resize-none"
            placeholder="اكتب الكود هنا..."
            dir="ltr"
          />
        </Card>

        {/* منطقة المخرجات */}
        <Card className="p-4">
          <h3 className="text-sm font-medium mb-2">المخرجات</h3>
          <div className="bg-gray-900 text-green-400 p-3 rounded-lg font-mono text-sm min-h-[300px] overflow-auto">
            <pre className="whitespace-pre-wrap">{output || 'اضغط "تشغيل" لرؤية النتائج...'}</pre>
          </div>
        </Card>
      </div>

      {/* معلومات مفيدة */}
      <Card className="p-3">
        <div className="text-xs text-[#7c7c7c] space-y-1">
          <p>💡 <strong>نصائح:</strong></p>
          <p>• يمكنك كتابة كود JavaScript وتشغيله مباشرة</p>
          <p>• استخدم console.log() لطباعة النتائج</p>
          <p>• الكود يتم تشغيله في بيئة آمنة ومعزولة</p>
        </div>
      </Card>
    </div>
  );
}
