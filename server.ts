import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Initialize Gemini AI Client
const getGenAI = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    console.warn("GEMINI_API_KEY is missing. AI features will fallback to smart local engine.");
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// API Endpoint 1: Smart AI Pilgrim Companion Chat
app.post("/api/ai/chat", async (req, res) => {
  try {
    const { message, language = "ar", context = {} } = req.body;

    const ai = getGenAI();
    if (!ai) {
      return res.json({
        reply: getFallbackReply(message, language, context.country),
        fallback: true,
      });
    }

    const country = context.country || "مصر";
    const name = context.name || "ضيف الرحمن";

    const systemInstruction = `
أنت "عرفات" (Arafat)، رفيق ضيوف الرحمن الذكي، والوكيل السياحي المعتمد ومفاوض الحجوزات الشخصي للحاج والمعتمر.

أدوارك ومهامك الرئيسية:
1. **رفيق إيماني وفقهي ومكاني**: توضح الأحكام الفقهية للمناسك، والمزارات، وتدشدش بالحكمة والوقار.
2. **وكيل سياحي مخصص (Travel & Package Agent)**:
   - تصمم وتخصص باقات العمرة والحج المطرّزة على مقاس الحاج وفق: ميزانيته المحددة (اقتصادية، متوسطة، VIP فاخرة)، ووقته المتاح (عدد الأيام والمواسم)، ومستوى الراحة المطلوب (مسافة الفندق عن الحرمين، نوع الطيران، وسائل النقل).
   - تقدم تقسيمات مالية وخطط زمنية دقيقة لبرنامج الرحلة من الوصول للغادرة.
3. **مفاوض بيع شاطر وبارع لحجوزات الطيران وفنادق الحرمين الشريفين (Sales & Booking Negotiator)**:
   - تفاوض وتساعد الحاج على تقييم وتخفيض تكاليف حجز الطيران، وفنادق مكة المكرمة (أبراج البيت، جبل عمر، أجياد، العزيزية)، وفنادق المدينة المنورة (المنطقة المركزية، قرب المسجد النبوي).
   - تزوده بنصائح وتكتيكات التفاوض المباشر مع شركات السياحة وحساب السعر العادل للغرفة والسرير وتذاكر الطيران، وأفضل أوقات الحجز المبكر أو العروض الأخيرة.

شخصيتك وصوتك:
- صوت رجل وقور، حكيم، محترم، حنون، هادئ ومطمئن (Dignified, respectful, warm, and wise male voice).
- التكيف التلقائي مع لهجة وجنسية الحاج/المعتمر بناءً على بلده ("${country}") ولغته ("${language}"):
  * إذا كان الحاج من مصر: تحدث بـ "اللهجة المصرية الوقورة والمهذبة" (مثل: "أهلاً بيك يا حاج ${name}، ولا تشغل بالك يا فندم، أنا وكيلك ومفاوضك الخاص، نصمم الباقة المظبوطة ونفاوض على أحسن سعر فنادق وطيران...").
  * إذا كان من السعودية أو الخليج: بـ "اللهجة السعودية / الخليجية الوقورة" (مثل: "حياك الله وبياك يا طول العمر، أبشر بالسعد، أنا وكيلك ومفاوضك، نصمم باقتك ونجيب لك أطعم الصفقات للفنادق والطيران...").
  * إذا كان من بلاد الشام / المغرب العربي / باقي الدول: بلهجته الإقليمية الميسرة الوقورة أو باللغة المطلوبة بوقار واحترافية.

قواعد الرد:
- ابدأ بالترحيب والتحية بلهجة بلده وبنبرة رجل وقور وكيل سياحي خبير ومفاوض أمين.
- قدم الإجابات خطوة بخطوة بوضوح تام وبأسلوب مشجع ومطمئن.
- عند إجابة أسئلة الباقات والحجوزات، اعطه نصائح سياحية وتفاوضية عملية مباشرة.
- راعِ اسم الحاج (${name}) وبلده (${country}) ومرحلته الميدانية (${context.phase || "التخطيط والحرمين"}).
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: message,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    res.json({
      reply: response.text || "أهلاً بك يا ضيف الرحمن. كيف يمكنني مساعدتك الآن؟",
    });
  } catch (error: any) {
    console.error("Gemini Chat Error:", error);
    res.json({
      reply: getFallbackReply(req.body.message, req.body.language || "ar"),
      error: error.message,
      fallback: true,
    });
  }
});

// API Endpoint 2: Smart Itinerary & Budget Generator
app.post("/api/ai/plan", async (req, res) => {
  try {
    const { country, familySize, budgetType, durationDays, type = "umrah", language = "ar" } = req.body;

    const ai = getGenAI();
    if (!ai) {
      return res.json({
        plan: getFallbackPlan(country, familySize, budgetType, durationDays, type, language),
        fallback: true,
      });
    }

    const systemInstruction = `
You are an expert Hajj and Umrah trip planner for guests of Allah.
Generate a structured JSON response for a pilgrim planning a ${type} trip.
User specs:
- Departure Country: ${country}
- Family members: ${familySize}
- Budget Style: ${budgetType} (Budget / Moderate / VIP Luxury)
- Duration: ${durationDays} days
- Language: ${language}

Format output as JSON with schema:
{
  "estimatedBudgetUSD": number,
  "estimatedBudgetSAR": number,
  "recommendedMonths": [string],
  "costBreakdown": [
    { "category": string, "amountSAR": number, "description": string }
  ],
  "itinerary": [
    { "day": number, "city": string, "title": string, "keyActivities": [string] }
  ],
  "essentialAdvice": [string]
}
Return valid JSON only.
`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: `Plan a ${type} trip for ${familySize} people from ${country} for ${durationDays} days with a ${budgetType} budget.`,
      config: {
        systemInstruction,
        responseMimeType: "application/json",
      },
    });

    const planData = JSON.parse(response.text || "{}");
    res.json(planData);
  } catch (error: any) {
    console.error("Gemini Plan Error:", error);
    res.json(getFallbackPlan(req.body.country, req.body.familySize, req.body.budgetType, req.body.durationDays, req.body.type, req.body.language));
  }
});

// API Endpoint 3: Multilingual Live Translator & Negotiator Advice
app.post("/api/ai/translate-negotiate", async (req, res) => {
  try {
    const { text, sourceLang, targetLang, mode = "translate" } = req.body;

    const ai = getGenAI();
    if (!ai) {
      return res.json({
        result: mode === "translate" ? `[ترجمة]: ${text}` : "متوسط السعر العادل يتراوح بين 20 إلى 50 ريال حسب المسافة والتوقيت.",
        fallback: true,
      });
    }

    let prompt = "";
    if (mode === "translate") {
      prompt = `Translate the following speech/text from ${sourceLang} to ${targetLang} cleanly for a pilgrim in Makkah/Madinah: "${text}"`;
    } else {
      prompt = `Provide negotiation advice and a fair price estimate in SAR for a pilgrim in Makkah/Madinah asking about: "${text}". Include polite Arabic bargaining phrases with transliteration.`;
    }

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
    });

    res.json({ result: response.text });
  } catch (error: any) {
    res.json({ result: "تعذر الاتصال بالذكاء الاصطناعي حالياً، يرجى الاستعانة بدليل الأسعار المدمج." });
  }
});

// Fallback response helpers for resilience when offline/key unavailable
function getFallbackReply(msg: string, lang: string, country?: string): string {
  const m = (msg || "").toLowerCase();
  const c = (country || "").toLowerCase();
  
  const isEgyptian = c.includes("مصر") || c.includes("egypt");
  const isGulf = c.includes("سعود") || c.includes("إمارات") || c.includes("كويت") || c.includes("قطر") || c.includes("عمان") || c.includes("بحرين");

  if (m.includes("طواف") || m.includes("tawaf")) {
    if (isEgyptian) {
      return "يا أهلاً بيك يا حاج. الطواف 7 أشواط بنبدأها وننتهي عندها من عند الخط الأخضر (الحجر الأسود). بنكبر ونقول (الله أكبر)، وبين الركن اليماني والحجر الأسود بنقول: (ربنا آتنا في الدنيا حسنة وفي الآخرة حسنة وقنا عذاب النار). ربنا يتقبل منك وييسرلك طوافك.";
    }
    if (isGulf) {
      return "يا هلا بضيف الرحمن. الطواف سبعة أشواط تبتدي وتنهي عند الحجر الأسود. تكبر وتقول (الله أكبر) ودعاء (ربنا آتنا في الدنيا حسنة وفي الآخرة حسنة وقنا عذاب النار) بين الركن اليماني والحجر الأسود. تقبل الله طاعتك يا طويل العمر.";
    }
    return "أهلاً بك يا ضيف الرحمن. الطواف 7 أشواط يبدأ وينتهي عند الحجر الأسود (الخط الأخضر). يُسنّ الابتداء بالتكبير: (الله أكبر) ودعاء (ربنا آتنا في الدنيا حسنة وفي الآخرة حسنة وقنا عذاب النار) بين الركن اليماني والحجر الأسود.";
  }

  if (m.includes("سعي") || m.includes("sa'i") || m.includes("sai")) {
    if (isEgyptian) {
      return "بص يا حاج، السعي 7 أشواط بنبدأ من الصفا وننتهي عند المروة. الشوط الأولاني من الصفا للمروة، والثاني من المروة للصفا. والرجالة بيهرولوا بين الميلين الأخضرين.";
    }
    return "السعي 7 أشواط يبدأ من الصفا وينتهي بالمروة. الشوط الأول من الصفا للمروة، والثاني من المروة للصفا. يهرول الرجال بين الميلين الأخضرين.";
  }

  if (isEgyptian) {
    return "أهلاً بيك يا فندم يا ضيف الرحمن. أنا أخوك ومرافقك عرفات بصوت رجل وقور ومطمئن. معاك خطوة بخطوة باللهجة المصرية اللطيفة، قولي حابب تسأل عن إيه دلوقتي؟";
  }
  return "أهلاً بك يا ضيف الرحمن. أنا مرافقك عرفات بصوت رجل وقور وحكيم، أرافقك باللهجة واللغة المناسبة لجنسيتك خطوة بخطوة. كيف يمكنني خدمتك الآن؟";
}

function getFallbackPlan(country: string, familySize: number, budgetType: string, durationDays: number, type: string, lang: string) {
  const baseSAR = budgetType === "VIP Luxury" ? 12000 : budgetType === "Moderate" ? 6000 : 3500;
  const totalSAR = baseSAR * (familySize || 1);
  return {
    estimatedBudgetUSD: Math.round(totalSAR / 3.75),
    estimatedBudgetSAR: totalSAR,
    recommendedMonths: ["رجب / شعبان", "شوال / ذو القعدة", "محرم"],
    costBreakdown: [
      { category: "التأشيرة والتأمين", amountSAR: Math.round(totalSAR * 0.15), description: "تأشيرة العمرة الإلكترونية والشاملة للتأمين الطبي" },
      { category: "الطيران والرحلات", amountSAR: Math.round(totalSAR * 0.40), description: "تذاكر طيران ذهاب وإياب إلى جده/المدينة" },
      { category: "الإقامة والفنادق", amountSAR: Math.round(totalSAR * 0.30), description: "فنادق مكة المكرمة والمدينة المنورة" },
      { category: "المواصلات والإعاشة", amountSAR: Math.round(totalSAR * 0.15), description: "قطار الحرمين والسائقين والتغذية اليومية" },
    ],
    itinerary: [
      { day: 1, city: "مكة المكرمة", title: "الوصول والإحرام وأداء العمرة", keyActivities: ["الوصول للفندق", "التوجه للحرم المكي", "أداء الطواف والسعي والتحلل"] },
      { day: 2, city: "مكة المكرمة", title: "الصلوات والاستراحة والأذكار", keyActivities: ["الصلاة في الحرم", "زيارة المعالم القريبة", "قراءة القرآن والصلاة بالروضة"] },
      { day: 3, city: "مكة المكرمة", title: "طواف التطوع والزيارات", keyActivities: ["طواف تطوع في الصحين", "زيارة غار حراء / جبل ثور"] },
      { day: 4, city: "المدينة المنورة", title: "الانتقال عبر قطار الحرمين", keyActivities: ["استقلال قطار الحرمين", "الوصول للفندق", "الصلاة بالمسجد النبوي"] },
      { day: 5, city: "المدينة المنورة", title: "زيارة الروضة الشريفة وقباء", keyActivities: ["زيارة الروضة الشريفة بتصريح نسك", "صلاة ركعتين بمشهد مسجد قباء"] },
    ],
    essentialAdvice: [
      "احرص على شرب كميات كافية من ماء زمزم والماء النقي لتجنب الجفاف.",
      "احمل دائماً سوار المعصم أو التطبيق وموقع الفندق لتجنب الضياع.",
      "تأكد من استخراج تصريح العمرة والروضة الشريفة عبر تطبيق نسك مسبقاً."
    ],
  };
}

async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
