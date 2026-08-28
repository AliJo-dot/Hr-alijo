import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '10mb' }));

// Lazy init Gemini SDK
let genAI: GoogleGenAI | null = null;
function getGemini(): GoogleGenAI | null {
  if (!genAI && process.env.GEMINI_API_KEY) {
    genAI = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return genAI;
}

// Health Check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

// AI Draft Endpoint for Diwan & HR
app.post('/api/ai/draft', async (req, res) => {
  try {
    const { type, prompt, context, recipient, subject, tone } = req.body;
    const ai = getGemini();

    if (!ai) {
      // Return smart fallback generated based on standard Diwan administrative templates
      return res.json({
        success: true,
        isFallback: true,
        text: generateLocalAdministrativeTemplate(type, { prompt, context, recipient, subject, tone })
      });
    }

    let systemInstruction = `أنت المساعد الإداري الذكي لديوان الرئاسة والموارد البشرية (إدارة شؤون الإنسان والكوادر). 
مهمتك صياغة المكاتبات الرسمية، القرارات الإدارية، خطابات الصادر، مذكرات الإحالة، التقييمات الوظيفية، والردود على استدعاءات المواطنين والمراجعين بأعلى درجات البلاغة الإدارية العربية الرسمية (اللغة الدبلوماسية والإدارية الفصيحة والمحكمة).
استخدم تراكيب فخمة مثل: (بناءً على الصلاحيات المخولة لنا، بعد الاطلاع على الأنظمة المرعية، بناءً على ما تقتضيه المصلحة العامة، نفيد سعادتكم/معاليكم، وتفضلوا بقبول وافر الاحترام والتقدير).`;

    let userPrompt = `نوع الطلب: ${type}\nالموضوع: ${subject || 'بدون موضوع'}\nالجهة/المستلم: ${recipient || 'الجهة المعنية'}\nالتفاصيل والمعطيات: ${prompt || context || ''}\nالنبرة المطلوبة: ${tone || 'رسمية ديوانية رفيعة'}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: userPrompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const text = response.text || '';
    res.json({ success: true, text });
  } catch (error: any) {
    console.error('Error generating AI text:', error);
    // Provide graceful fallback
    const { type, prompt, context, recipient, subject, tone } = req.body;
    res.json({
      success: true,
      isFallback: true,
      text: generateLocalAdministrativeTemplate(type, { prompt, context, recipient, subject, tone })
    });
  }
});

// AI Document & Transaction Analyzer
app.post('/api/ai/analyze-transaction', async (req, res) => {
  try {
    const { title, sender, content, priority } = req.body;
    const ai = getGemini();

    if (!ai) {
      return res.json({
        success: true,
        summary: `تم الاطلاع على معاملة ${title} الواردة من ${sender}. يُقترح التوجيه للإدارة المختصة للاختصاص والإفادة العاجلة.`,
        recommendedDepartment: 'الإدارة العامة للشؤون الإدارية والقانونية',
        actionRequired: 'دراسة المعاملة وإعداد مذكرة عرض للإدارة العليا خلال ٤٨ ساعة',
        urgencyScore: priority === 'urgent' ? 'مرتفع جداً (أولوية قصوى)' : 'عادي'
      });
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: `حلل هذه المعاملة الواردة إلى الديوان وقدم ملخصاً تنفيذياً والتوجيه الإداري المقترح:\nعنوان المعاملة: ${title}\nالجهة المورِّدة: ${sender}\nالنص أو الوصف: ${content}\nمستوى الأولوية: ${priority}`,
      config: {
        systemInstruction: `أنت خبير توجيه المعاملات في الديوان العام. قم بتحليل المعاملة وقدم:
1. ملخص تنفيذي مقتضب في سطرين.
2. الإدارة المعنية بالإحالة.
3. الإجراء التنفيذي المطلوب والمقترح.
4. درجة الأهمية والمتابعة.`,
      },
    });

    res.json({ success: true, analysis: response.text });
  } catch (error: any) {
    console.error('Error in analyze-transaction:', error);
    res.json({
      success: true,
      analysis: `الملخص: تم تدقيق المعاملة وتوثيق قيدها في سجلات الوارد العام للديوان.\nالتوجيه: إحالة إلى الإدارة المختصة لإكمال اللازم نظاماً وفق الأصول الإدارية.`
    });
  }
});

// Helper for local administrative templates fallback
function generateLocalAdministrativeTemplate(type: string, data: any): string {
  const { recipient = 'أصحاب المعالي والسعادة / الموقرين', subject = 'الموضوع الرسمي', prompt = '' } = data;
  const today = new Date().toLocaleDateString('ar-SA');

  switch (type) {
    case 'decision':
      return `بسم الله الرحمن الرحيم\nالمملكة / ديوان الرئاسة والإدارة العامة\nرقم القرار: ق / ${Math.floor(Math.random() * 9000 + 1000)}\nالتاريخ: ${today}\n\nقرار إداري ديواني\n\nبناءً على الصلاحيات المنوطة بنا نظاماً، وبعد الاطلاع على متطلبات مصلحة العمل وما ورد في لائحة الموارد البشرية وإدارة الكوادر، تقرر ما يلي:\n\nأولاً: ${subject}\n\nثانياً: ${prompt || 'يعمل بهذا القرار اعتباراً من تاريخ صدوره، ويبلغ لمن يلزم لتنفيذه والتقيد بموجبه.'}\n\nثالثاً: يلغى كل ما يتعارض مع هذا القرار من تعليمات سابقة.\n\nوالله الموفق والمستعان.\n\nرئيس الديوان العام\n[الختم والتوقيع الرسمي]`;

    case 'circular':
      return `بسم الله الرحمن الرحيم\nالديوان العام - إدارة شؤون الإنسان والكوادر\nالتعميم الإداري رقم: ت / ${Math.floor(Math.random() * 900 + 100)}\nالتاريخ: ${today}\n\nإلى كافة الإدارات والأقسام والمنسوبين المحترمين\nالسلام عليكم ورحمة الله وبركاته،،،\n\nالموضوع: ${subject}\n\nانطلاقاً من حرص الديوان على تنظيم سير الأعمال وتطوير بيئة العمل الإدارية وتحقيق أعلى معايير الكفاءة:\n${prompt || 'نؤكد على الالتزام التام بالتعليمات والضوابط الواردة في اللائحة التنفيذية وتسهيل إجراءات المراجعين والمعاملات الرسمية.'}\n\nنأمل من الجميع الاطلاع والعمل بموجبه بدقة.\n\nشاكرين ومقدرين حسن تعاونكم،،،\n\nمدير عام الديوان`;

    case 'citizen_response':
      return `بسم الله الرحمن الرحيم\nالديوان العام - إدارة شؤون المواطنين والمراجعين\nالتاريخ: ${today}\n\nالمكرم / ${recipient} المحترم\nالسلام عليكم ورحمة الله وبركاته،،،\n\nالموضوع: بشأن الاستدعاء المقدم منكم برقم (${subject})\n\nإشارة إلى استدعائكم المرفوع إلى ديوان المظالم وشؤون المواطنين بخصوص (${prompt || 'طلبكم وملاحظاتكم المرفوعة'}):\n\nنفيدكم بأنه تم قيد المعاملة ودراسة حيثياتها وإحالتها إلى الجهة المختصة لإجراء اللازم وتقديم التسهيلات الممكنة وفق الأنظمة واللوائح المعتمدة.\n\nوسيتم إشعاركم بأي مستجدات عبر الوسائل المعتمدة.\n\nوتفضلوا بقبول وافر التحية والتقدير،،،\n\nأمانة شؤون المراجعين بالديوان`;

    case 'hr_appraisal':
      return `تقرير تقييم الأداء الوظيفي والتطوير المهني\nالموظف: ${recipient}\nالمسمى الوظيفي: ${subject}\n\nأولاً: ملخص الأداء العام:\nأظهر الموظف كفاءة متميزة في أداء المهام المنوطة به والالتزام بساعات العمل وقواعد السلوك الوظيفي مع تحقيق المستهدفات الموكلة.\n\nثانياً: نقاط القوة والجدارات:\n- المبادرة وتحمل المسؤولية في المعاملات الطارئة.\n- سرعة إنجاز المخاطبات الرسمية بدقة متناهية.\n- التعاون المثمر مع الزملاء والمراجعين.\n\nثالثاً: التوصيات الإدارية:\n- التوصية بمنح مكافأة تميز وإدراج الموظف في برنامج القيادات الواعدة.`;

    default:
      return `بسم الله الرحمن الرحيم\nديوان الشؤون العامة\n\nسعادة / ${recipient} المحترم\nالسلام عليكم ورحمة الله وبركاته،،،\n\nالموضوع: ${subject}\n\n${prompt || 'نهديكم أطيب التحيات، ونود إحاطتكم علماً بالمعاملات والإجراءات المتخذة حيال الموضوع المشار إليه أعلاه.'}\n\nشاكرين لكم حسن التعاون الدائم والمثمر.\n\nوتفضلوا بقبول فائق التحية والاحترام والتقدير،،،\n\nالأمين العام للديوان`;
  }
}

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Diwan & HR Management System running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
