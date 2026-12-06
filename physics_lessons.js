// ملف دروس الفيزياء لمنصة التحصيلي المبكر (Nabthati)
// يغطي 14 موضوعاً أساسياً بـ 70 سؤالاً تفاعلياً (منها 28 سؤالاً برسومات SVG توضيحية)
export const PHYSICS_LESSONS = [
  {
    "id": "tension",
    "order": 1,
    "badge": "الدرس 1 • فيزياء ⚡",
    "title": "قوة الشد (Tension Force)",
    "subtitle": "حساب قوة الشد عند التسارع لأعلى ولأسفل، والاتزان بحبلين مائلين أو أفقي ومائل.",
    "questions": [
      {
        "topic": "الشد مع تسارع لأعلى",
        "svg": "<svg viewBox=\"0 0 320 200\" class=\"w-full max-w-md mx-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm\" xmlns=\"http://www.w3.org/2000/svg\" dir=\"ltr\"><defs><marker id=\"arr-emerald\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#059669\"/></marker><marker id=\"arr-rose\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#e11d48\"/></marker><marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker><marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#d97706\"/></marker><marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#334155\"/></marker></defs>\n                    <line x1=\"160\" y1=\"15\" x2=\"160\" y2=\"85\" stroke=\"#059669\" stroke-width=\"3\" marker-start=\"url(#arr-emerald)\"/>\n                    <text x=\"172\" y=\"45\" font-size=\"14\" font-weight=\"bold\" fill=\"#059669\">T = ?</text>\n                    <rect x=\"120\" y=\"85\" width=\"80\" height=\"55\" rx=\"8\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2.5\"/>\n                    <text x=\"160\" y=\"118\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\">20 kg</text>\n                    <line x1=\"160\" y1=\"140\" x2=\"160\" y2=\"188\" stroke=\"#e11d48\" stroke-width=\"3\" marker-end=\"url(#arr-rose)\"/>\n                    <text x=\"172\" y=\"176\" font-size=\"13\" font-weight=\"bold\" fill=\"#e11d48\">mg</text>\n                    <line x1=\"65\" y1=\"135\" x2=\"65\" y2=\"75\" stroke=\"#2563eb\" stroke-width=\"2.5\" stroke-dasharray=\"4 3\" marker-end=\"url(#arr-blue)\"/>\n                    <text x=\"15\" y=\"108\" font-size=\"12\" font-weight=\"bold\" fill=\"#2563eb\">a = 2 m/s²</text>\n                </svg>",
        "question": "في الشكل المجاور، يُرفع صندوق كتلته $20\\text{ kg}$ بحبل إلى الأعلى بتسارع $a = 2\\text{ m/s}^2$ (اعتبر $g = 9.8\\text{ m/s}^2$). ما مقدار قوة الشد $T$ في الحبل؟",
        "options": [
          "$236\\text{ N}$",
          "$196\\text{ N}$",
          "$156\\text{ N}$",
          "$40\\text{ N}$"
        ],
        "answer": 0,
        "explanation": "بما أن التسارع للأعلى فإن $T - mg = ma \\Rightarrow T = m(g + a) = 20(9.8 + 2) = 20 \\times 11.8 = 236\\text{ N}$."
      },
      {
        "topic": "الشد مع تسارع لأسفل",
        "question": "يُنزَل صندوق كتلته $50\\text{ kg}$ ببطء إلى الأسفل بواسطة حبل بتسارع مقداره $0.8\\text{ m/s}^2$ نحو الأسفل (اعتبر $g = 9.8\\text{ m/s}^2$). ما مقدار قوة الشد في الحبل؟",
        "options": [
          "$530\\text{ N}$",
          "$490\\text{ N}$",
          "$450\\text{ N}$",
          "$40\\text{ N}$"
        ],
        "answer": 2,
        "explanation": "عند النزول بتسارع لأسفل تقل قوة الشد عن الوزن: $T = m(g - a) = 50(9.8 - 0.8) = 50 \\times 9 = 450\\text{ N}$."
      },
      {
        "topic": "اتزان جسم معلق بحبل أفقي وآخر مائل",
        "svg": "<svg viewBox=\"0 0 340 210\" class=\"w-full max-w-md mx-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm\" xmlns=\"http://www.w3.org/2000/svg\" dir=\"ltr\"><defs><marker id=\"arr-emerald\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#059669\"/></marker><marker id=\"arr-rose\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#e11d48\"/></marker><marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker><marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#d97706\"/></marker><marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#334155\"/></marker></defs>\n                    <line x1=\"20\" y1=\"25\" x2=\"310\" y2=\"25\" stroke=\"#334155\" stroke-width=\"4\"/>\n                    <line x1=\"310\" y1=\"25\" x2=\"310\" y2=\"190\" stroke=\"#334155\" stroke-width=\"4\"/>\n                    <line x1=\"160\" y1=\"115\" x2=\"80\" y2=\"25\" stroke=\"#059669\" stroke-width=\"3\"/>\n                    <line x1=\"160\" y1=\"115\" x2=\"310\" y2=\"115\" stroke=\"#2563eb\" stroke-width=\"3\"/>\n                    <line x1=\"160\" y1=\"115\" x2=\"160\" y2=\"155\" stroke=\"#334155\" stroke-width=\"2.5\"/>\n                    <rect x=\"130\" y=\"155\" width=\"60\" height=\"40\" rx=\"6\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\"/>\n                    <text x=\"160\" y=\"180\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">100 N</text>\n                    <text x=\"95\" y=\"80\" font-size=\"13\" font-weight=\"bold\" fill=\"#059669\">T₁</text>\n                    <text x=\"235\" y=\"106\" font-size=\"13\" font-weight=\"bold\" fill=\"#2563eb\">T₂</text>\n                    <path d=\"M 105 25 A 25 25 0 0 1 95 44\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\"/>\n                    <text x=\"108\" y=\"46\" font-size=\"12\" font-weight=\"bold\" fill=\"#d97706\">30°</text>\n                    <circle cx=\"160\" cy=\"115\" r=\"4\" fill=\"#0f172a\"/>\n                </svg>",
        "question": "في الشكل المجاور، جسم وزنه $100\\text{ N}$ في حالة اتزان معلّق بحبلين: حبل أفقي $T_2$ وحبل مائل $T_1$ يصنع زاوية $30^\\circ$ مع السقف الأفقي. ما مقدار قوة الشد $T_1$؟ (علماً أن $\\sin 30^\\circ = 0.5$)",
        "options": [
          "$50\\text{ N}$",
          "$100\\text{ N}$",
          "$150\\text{ N}$",
          "$200\\text{ N}$"
        ],
        "answer": 3,
        "explanation": "بما أن الحبل $T_2$ أفقي بالكامل، فإن المركبة الرأسية $T_1\\sin 30^\\circ$ هي الوحيدة التي تحمل الوزن: $T_1(0.5) = 100 \\Rightarrow T_1 = 200\\text{ N}$."
      },
      {
        "topic": "الحبل الأفقي في الاتزان",
        "question": "في المسألة السابقة نفسها (جسم وزنه $100\\text{ N}$ و $T_1 = 200\\text{ N}$ بزاوية $30^\\circ$ مع الأفقي)، ما مقدار الشد في الحبل الأفقي $T_2$؟ (علماً أن $\\cos 30^\\circ = \\frac{\\sqrt{3}}{2}$)",
        "options": [
          "$100\\text{ N}$",
          "$100\\sqrt{3}\\text{ N}$",
          "$200\\sqrt{3}\\text{ N}$",
          "$50\\sqrt{3}\\text{ N}$"
        ],
        "answer": 1,
        "explanation": "من اتزان القوى الأفقية ($\\sum F_x = 0$): $T_2 = T_1\\cos 30^\\circ = 200 \\times \\frac{\\sqrt{3}}{2} = 100\\sqrt{3}\\text{ N}$."
      },
      {
        "topic": "الشد عند الحركة بسرعة ثابتة",
        "question": "يُرفع مصعد كتلته $400\\text{ kg}$ إلى الأعلى بسرعة ثابتة مقدارها $3\\text{ m/s}$ (اعتبر $g = 9.8\\text{ m/s}^2$). ما مقدار قوة الشد في كابل المصعد؟",
        "options": [
          "$5120\\text{ N}$",
          "$3920\\text{ N}$",
          "$2720\\text{ N}$",
          "$1200\\text{ N}$"
        ],
        "answer": 1,
        "explanation": "بما أن السرعة ثابتة فإن التسارع $a = 0$، وبالتالي تتساوى قوة الشد مع الوزن: $T = mg = 400 \\times 9.8 = 3920\\text{ N}$."
      }
    ]
  },
  {
    "id": "friction",
    "order": 2,
    "badge": "الدرس 2 • فيزياء ⚡",
    "title": "الاحتكاك السكوني والحركي",
    "subtitle": "الفرق بين الاحتكاك السكوني الأقصى والحركي، وحساب التسارع عند السحب الأفقي والمائل.",
    "questions": [
      {
        "topic": "الاحتكاك السكوني أقل من القيمة القصوى",
        "svg": "<svg viewBox=\"0 0 340 160\" class=\"w-full max-w-md mx-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm\" xmlns=\"http://www.w3.org/2000/svg\" dir=\"ltr\"><defs><marker id=\"arr-emerald\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#059669\"/></marker><marker id=\"arr-rose\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#e11d48\"/></marker><marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker><marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#d97706\"/></marker><marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#334155\"/></marker></defs>\n                    <line x1=\"20\" y1=\"125\" x2=\"320\" y2=\"125\" stroke=\"#334155\" stroke-width=\"3\"/>\n                    <rect x=\"125\" y=\"65\" width=\"90\" height=\"60\" rx=\"8\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2.5\"/>\n                    <text x=\"170\" y=\"100\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\">10 kg</text>\n                    <line x1=\"215\" y1=\"95\" x2=\"290\" y2=\"95\" stroke=\"#059669\" stroke-width=\"3\" marker-end=\"url(#arr-emerald)\"/>\n                    <text x=\"252\" y=\"84\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#059669\">F = 30 N</text>\n                    <line x1=\"125\" y1=\"115\" x2=\"55\" y2=\"115\" stroke=\"#e11d48\" stroke-width=\"3\" marker-end=\"url(#arr-rose)\"/>\n                    <text x=\"85\" y=\"104\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#e11d48\">f_s = ?</text>\n                    <text x=\"170\" y=\"148\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#475569\">μ_s = 0.5  |  μ_k = 0.3</text>\n                </svg>",
        "question": "في الشكل المجاور، صندوق كتلته $10\\text{ kg}$ يستقر على سطح أفقي خشن ($\\mu_s = 0.5$، $\\mu_k = 0.3$، $g = 9.8\\text{ m/s}^2$). إذا أثّرت عليه قوة أفقية $F = 30\\text{ N}$، فما مقدار قوة الاحتكاك المؤثرة عليه؟",
        "options": [
          "$49\\text{ N}$",
          "$30\\text{ N}$",
          "$29.4\\text{ N}$",
          "$19\\text{ N}$"
        ],
        "answer": 1,
        "explanation": "نحسب أولاً أقصى احتكاك سكوني: $f_{s,\\max} = \\mu_s mg = 0.5 \\times 10 \\times 9.8 = 49\\text{ N}$. بما أن القوة المؤثرة ($30\\text{ N}$) أقل من $49\\text{ N}$، يبقى الصندوق ساكناً وتساوي قوة الاحتكاك السكوني القوة المؤثرة تماماً: $f_s = 30\\text{ N}$."
      },
      {
        "topic": "أقل قوة لبدء الحركة",
        "question": "صندوق كتلته $15\\text{ kg}$ موضوع على سطح أفقي معامل الاحتكاك السكوني له $\\mu_s = 0.4$ (اعتبر $g = 10\\text{ m/s}^2$). ما أقل قوة أفقية لازمة لبدء تحريك الصندوق؟",
        "options": [
          "$60\\text{ N}$",
          "$150\\text{ N}$",
          "$37.5\\text{ N}$",
          "$40\\text{ N}$"
        ],
        "answer": 0,
        "explanation": "أقل قوة لبدء الحركة تساوي قوة الاحتكاك السكوني القصوى: $F_{\\min} = \\mu_s F_N = 0.4 \\times (15 \\times 10) = 60\\text{ N}$."
      },
      {
        "topic": "التسارع بوجود احتكاك حركي",
        "question": "دُفع صندوق كتلته $10\\text{ kg}$ على سطح أفقي بقوة أفقية مقدارها $60\\text{ N}$ فانزلق، وكان معامل الاحتكاك الحركي $\\mu_k = 0.2$ (اعتبر $g = 10\\text{ m/s}^2$). ما تسارع الصندوق؟",
        "options": [
          "$6\\text{ m/s}^2$",
          "$4\\text{ m/s}^2$",
          "$2\\text{ m/s}^2$",
          "$8\\text{ m/s}^2$"
        ],
        "answer": 1,
        "explanation": "قوة الاحتكاك الحركي $f_k = \\mu_k mg = 0.2 \\times 10 \\times 10 = 20\\text{ N}$. إذن $a = \\frac{F - f_k}{m} = \\frac{60 - 20}{10} = 4\\text{ m/s}^2$."
      },
      {
        "topic": "القوة العمودية عند السحب بزاوية",
        "svg": "<svg viewBox=\"0 0 340 185\" class=\"w-full max-w-md mx-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm\" xmlns=\"http://www.w3.org/2000/svg\" dir=\"ltr\"><defs><marker id=\"arr-emerald\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#059669\"/></marker><marker id=\"arr-rose\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#e11d48\"/></marker><marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker><marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#d97706\"/></marker><marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#334155\"/></marker></defs>\n                    <line x1=\"20\" y1=\"145\" x2=\"320\" y2=\"145\" stroke=\"#334155\" stroke-width=\"3\"/>\n                    <rect x=\"100\" y=\"85\" width=\"90\" height=\"60\" rx=\"8\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2.5\"/>\n                    <text x=\"145\" y=\"120\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\">10 kg</text>\n                    <line x1=\"190\" y1=\"95\" x2=\"285\" y2=\"45\" stroke=\"#059669\" stroke-width=\"3\" marker-end=\"url(#arr-emerald)\"/>\n                    <line x1=\"190\" y1=\"95\" x2=\"285\" y2=\"95\" stroke=\"#94a3b8\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/>\n                    <path d=\"M 225 95 A 35 35 0 0 0 220 79\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\"/>\n                    <text x=\"232\" y=\"89\" font-size=\"12\" font-weight=\"bold\" fill=\"#d97706\">30°</text>\n                    <text x=\"242\" y=\"52\" font-size=\"13\" font-weight=\"bold\" fill=\"#059669\">F = 40 N</text>\n                    <line x1=\"145\" y1=\"85\" x2=\"145\" y2=\"25\" stroke=\"#2563eb\" stroke-width=\"2.5\" marker-end=\"url(#arr-blue)\"/>\n                    <text x=\"153\" y=\"42\" font-size=\"13\" font-weight=\"bold\" fill=\"#2563eb\">F_N = ?</text>\n                </svg>",
        "question": "في الشكل المجاور، يُسحب صندوق كتلته $10\\text{ kg}$ على سطح أفقي بحبل يميل بزاوية $30^\\circ$ فوق الأفقي بقوة $F = 40\\text{ N}$ (اعتبر $g = 10\\text{ m/s}^2$ و $\\sin 30^\\circ = 0.5$). ما مقدار القوة العمودية $F_N$؟",
        "options": [
          "$120\\text{ N}$",
          "$100\\text{ N}$",
          "$80\\text{ N}$",
          "$60\\text{ N}$"
        ],
        "answer": 2,
        "explanation": "المركبة الرأسية للأعلى $F_y = F\\sin 30^\\circ = 40(0.5) = 20\\text{ N}$ تخفّف الضغط على السطح، لذا: $F_N = mg - F_y = 100 - 20 = 80\\text{ N}$."
      },
      {
        "topic": "العلاقة بين معامل الاحتكاك السكوني والحركي",
        "question": "عند دفع صندوق ثقيل على سجادة، لماذا يصبح الاستمرار في دفعه أسهل بمجرد أن يبدأ بالانزلاق؟",
        "options": [
          "لأن وزن الصندوق يقل أثناء الحركة",
          "لأن معامل الاحتكاك الحركي $\\mu_k$ عادةً أقل من معامل الاحتكاك السكوني $\\mu_s$",
          "لأن القوة العمودية تصبح صفراً أثناء الانزلاق",
          "لأن الاحتكاك السكوني والحركي يعملان معاً في نفس الاتجاه"
        ],
        "answer": 1,
        "explanation": "بمجرد بدء الانزلاق يختفي الاحتكاك السكوني ويحل محله الاحتكاك الحركي، وبما أن $\\mu_k < \\mu_s$ دائماً تقريباً، تكون قوة الاحتكاك الحركي أقل."
      }
    ]
  },
  {
    "id": "free_fall",
    "order": 3,
    "badge": "الدرس 3 • فيزياء ⚡",
    "title": "السقوط الحر (Free Fall)",
    "subtitle": "معادلات الحركة بتسارع الجاذبية، والفرق بين السرعة المتجهة والعددية، والإزاحة والمسافة.",
    "questions": [
      {
        "topic": "استقلالية السقوط الحر عن الكتلة",
        "question": "أُسقطت كرة حديدية كتلتها $10\\text{ kg}$ وأخرى كتلتها $2\\text{ kg}$ من السكون ومن الارتفاع نفسه في غياب مقاومة الهواء. أي العبارات التالية صحيحة؟",
        "options": [
          "تصل الكرة الأثقل أولاً بمقدار 5 أضعاف",
          "تصل الكرتان إلى الأرض في اللحظة نفسها",
          "تسارع الكرة الأثقل أكبر من تسارع الكرة الأخف",
          "تصل الكرة الأخف أولاً لأن قصورها الذاتي أقل"
        ],
        "answer": 1,
        "explanation": "في السقوط الحر (بإهمال مقاومة الهواء) تتسارع جميع الأجسام بنفس تسارع الجاذبية الأرضية $g = 9.8\\text{ m/s}^2$ بغض النظر عن كتلتها، فتصل معاً."
      },
      {
        "topic": "السقوط من السكون من حافة جرف",
        "svg": "<svg viewBox=\"0 0 320 200\" class=\"w-full max-w-md mx-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm\" xmlns=\"http://www.w3.org/2000/svg\" dir=\"ltr\"><defs><marker id=\"arr-emerald\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#059669\"/></marker><marker id=\"arr-rose\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#e11d48\"/></marker><marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker><marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#d97706\"/></marker><marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#334155\"/></marker></defs>\n                    <path d=\"M 20 50 L 120 50 L 120 180 L 300 180\" fill=\"none\" stroke=\"#334155\" stroke-width=\"3\"/>\n                    <rect x=\"20\" y=\"50\" width=\"100\" height=\"130\" fill=\"#f1f5f9\"/>\n                    <circle cx=\"145\" cy=\"50\" r=\"10\" fill=\"#059669\"/>\n                    <line x1=\"145\" y1=\"64\" x2=\"145\" y2=\"165\" stroke=\"#059669\" stroke-width=\"2.5\" stroke-dasharray=\"5 4\" marker-end=\"url(#arr-emerald)\"/>\n                    <text x=\"165\" y=\"75\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">v_i = 0</text>\n                    <text x=\"165\" y=\"115\" font-size=\"12\" font-weight=\"bold\" fill=\"#059669\">t = 4 s</text>\n                    <text x=\"165\" y=\"140\" font-size=\"12\" font-weight=\"bold\" fill=\"#e11d48\">a = -9.8 m/s²</text>\n                    <text x=\"52\" y=\"120\" font-size=\"13\" font-weight=\"bold\" fill=\"#475569\">h = ?</text>\n                </svg>",
        "question": "في الشكل المجاور، أُسقط حجر من السكون من أعلى مبنى فوصل إلى الأرض بعد $4\\text{ s}$ (اعتبر $g = 9.8\\text{ m/s}^2$). ما ارتفاع المبنى $h$؟",
        "options": [
          "$39.2\\text{ m}$",
          "$78.4\\text{ m}$",
          "$156.8\\text{ m}$",
          "$19.6\\text{ m}$"
        ],
        "answer": 1,
        "explanation": "بما أن $v_i = 0$ فإن $h = \\frac{1}{2}gt^2 = 0.5 \\times 9.8 \\times 4^2 = 4.9 \\times 16 = 78.4\\text{ m}$."
      },
      {
        "topic": "السرعة المتجهة مقابل العددية",
        "question": "أُسقطت كرة من السكون من حافة جرف. ما **السرعة المتجهة** ($v_f$) للكرة بعد $5\\text{ s}$ من سقوطها (اعتبر $a = -9.8\\text{ m/s}^2$)؟",
        "options": [
          "$+49\\text{ m/s}$",
          "$-49\\text{ m/s}$",
          "$-9.8\\text{ m/s}$",
          "$-122.5\\text{ m/s}$"
        ],
        "answer": 1,
        "explanation": "السرعة المتجهة لها إشارة تدل على الاتجاه (للأسفل سالبة): $v_f = v_i + at = 0 + (-9.8)(5) = -49\\text{ m/s}$."
      },
      {
        "topic": "قذف جسم للأسفل بسرعة ابتدائية",
        "svg": "<svg viewBox=\"0 0 320 200\" class=\"w-full max-w-md mx-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm\" xmlns=\"http://www.w3.org/2000/svg\" dir=\"ltr\"><defs><marker id=\"arr-emerald\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#059669\"/></marker><marker id=\"arr-rose\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#e11d48\"/></marker><marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker><marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#d97706\"/></marker><marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#334155\"/></marker></defs>\n                    <rect x=\"30\" y=\"40\" width=\"80\" height=\"145\" fill=\"#e2e8f0\" stroke=\"#475569\" stroke-width=\"2\"/>\n                    <line x1=\"20\" y1=\"185\" x2=\"300\" y2=\"185\" stroke=\"#334155\" stroke-width=\"3\"/>\n                    <circle cx=\"140\" cy=\"48\" r=\"10\" fill=\"#d97706\"/>\n                    <line x1=\"140\" y1=\"60\" x2=\"140\" y2=\"120\" stroke=\"#e11d48\" stroke-width=\"3\" marker-end=\"url(#arr-rose)\"/>\n                    <text x=\"158\" y=\"88\" font-size=\"13\" font-weight=\"bold\" fill=\"#e11d48\">v_i = -10 m/s</text>\n                    <text x=\"158\" y=\"118\" font-size=\"12\" font-weight=\"bold\" fill=\"#2563eb\">t = 3 s</text>\n                    <text x=\"158\" y=\"145\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">a = -10 m/s²</text>\n                </svg>",
        "question": "في الشكل المجاور، قُذفت كرة إلى الأسفل من أعلى مبنى بسرعة ابتدائية $v_i = -10\\text{ m/s}$ (اعتبر $a = -10\\text{ m/s}^2$). ما الإزاحة الرأسية للكرة بعد $3\\text{ s}$؟",
        "options": [
          "$-45\\text{ m}$",
          "$-75\\text{ m}$",
          "$-30\\text{ m}$",
          "$-120\\text{ m}$"
        ],
        "answer": 1,
        "explanation": "نطبق معادلة الإزاحة: $d = v_i t + \\frac{1}{2}at^2 = (-10)(3) + 0.5(-10)(3^2) = -30 - 45 = -75\\text{ m}$."
      },
      {
        "topic": "حساب زمن السقوط من الارتفاع",
        "question": "أُسقطت صخرة من السكون من ارتفاع $490\\text{ m}$ (اعتبر $g = 9.8\\text{ m/s}^2$). كم ثانية تستغرق الصخرة حتى تصل إلى الأرض؟",
        "options": [
          "$5\\text{ s}$",
          "$10\\text{ s}$",
          "$25\\text{ s}$",
          "$50\\text{ s}$"
        ],
        "answer": 1,
        "explanation": "من $h = \\frac{1}{2}gt^2 \\Rightarrow 490 = 4.9 t^2 \\Rightarrow t^2 = 100 \\Rightarrow t = 10\\text{ s}$."
      }
    ]
  },
  {
    "id": "rotational_motion",
    "order": 4,
    "badge": "الدرس 4 • فيزياء ⚡",
    "title": "الحركة الدورانية (Rotational Motion)",
    "subtitle": "السرعة الزاوية والخطية، التردد والزمن الدوري، والتسارع المركزي والمماسي والمحصّل.",
    "questions": [
      {
        "topic": "مقارنة السرعة الزاوية والخطية على قرص",
        "svg": "<svg viewBox=\"0 0 320 200\" class=\"w-full max-w-md mx-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm\" xmlns=\"http://www.w3.org/2000/svg\" dir=\"ltr\"><defs><marker id=\"arr-emerald\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#059669\"/></marker><marker id=\"arr-rose\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#e11d48\"/></marker><marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker><marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#d97706\"/></marker><marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#334155\"/></marker></defs>\n                    <circle cx=\"160\" cy=\"100\" r=\"78\" fill=\"#f0fdf4\" stroke=\"#059669\" stroke-width=\"3\"/>\n                    <circle cx=\"160\" cy=\"100\" r=\"4\" fill=\"#0f172a\"/>\n                    <line x1=\"160\" y1=\"100\" x2=\"238\" y2=\"100\" stroke=\"#94a3b8\" stroke-width=\"2\" stroke-dasharray=\"4 3\"/>\n                    <circle cx=\"195\" cy=\"100\" r=\"6\" fill=\"#2563eb\"/>\n                    <text x=\"195\" y=\"88\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#2563eb\">A</text>\n                    <circle cx=\"235\" cy=\"100\" r=\"6\" fill=\"#e11d48\"/>\n                    <text x=\"249\" y=\"104\" font-size=\"13\" font-weight=\"bold\" fill=\"#e11d48\">B</text>\n                    <path d=\"M 110 38 A 78 78 0 0 1 160 22\" fill=\"none\" stroke=\"#059669\" stroke-width=\"2.5\" marker-end=\"url(#arr-emerald)\"/>\n                    <text x=\"90\" y=\"38\" font-size=\"13\" font-weight=\"bold\" fill=\"#059669\">ω ثابتة</text>\n                </svg>",
        "question": "قرص صلب يدور بسرعة زاوية ثابتة $\\omega$ كما في الشكل المجاور. إذا كانت النقطة $A$ قريبة من المركز والنقطة $B$ عند الحافة، فأي العبارات التالية صحيحة؟",
        "options": [
          "السرعة الزاوية والسرعة الخطية متساويتان للنقطتين",
          "السرعة الزاوية متساوية للنقطتين، والسرعة الخطية للنقطة $B$ أكبر",
          "السرعة الزاوية للنقطة $B$ أكبر، والسرعة الخطية متساوية",
          "السرعة الخطية للنقطة $A$ أكبر من $B$"
        ],
        "answer": 1,
        "explanation": "جميع نقاط الجسم الصلب تدور بنفس السرعة الزاوية $\\omega$، أما السرعة الخطية $v = \\omega r$ فتزداد بزيادة البعد $r$ عن المركز، لذا $v_B > v_A$."
      },
      {
        "topic": "العلاقة بين السرعة الزاوية والتردد",
        "question": "تدور عجلة بمعدل $30$ دورة كاملة خلال $6\\text{ s}$. ما مقدار سرعتها الزاوية $\\omega$ بوحدة $\\text{rad/s}$؟",
        "options": [
          "$5\\pi\\text{ rad/s}$",
          "$10\\pi\\text{ rad/s}$",
          "$20\\pi\\text{ rad/s}$",
          "$5\\text{ rad/s}$"
        ],
        "answer": 1,
        "explanation": "التردد $f = \\frac{30}{6} = 5\\text{ Hz}$، والسرعة الزاوية $\\omega = 2\\pi f = 2\\pi(5) = 10\\pi\\text{ rad/s}$."
      },
      {
        "topic": "التسارع المركزي بدلالة السرعة الزاوية",
        "question": "يتحرك جسم في مسار دائري نصف قطره $2\\text{ m}$ بسرعة زاوية ثابتة $\\omega = 4\\text{ rad/s}$. ما مقدار تسارعه المركزي $a_c$؟",
        "options": [
          "$8\\text{ m/s}^2$",
          "$16\\text{ m/s}^2$",
          "$32\\text{ m/s}^2$",
          "$64\\text{ m/s}^2$"
        ],
        "answer": 2,
        "explanation": "نعوّض في قانون التسارع المركزي: $a_c = \\omega^2 r = (4)^2 \\times 2 = 16 \\times 2 = 32\\text{ m/s}^2$."
      },
      {
        "topic": "التسارع المماسي",
        "question": "بدأت عجلة نصف قطرها $0.5\\text{ m}$ بالدوران بتسارع زاوي ثابت $\\alpha = 8\\text{ rad/s}^2$. ما مقدار التسارع المماسي $a_t$ لنقطة على حافتها؟",
        "options": [
          "$4\\text{ m/s}^2$",
          "$16\\text{ m/s}^2$",
          "$8\\text{ m/s}^2$",
          "$2\\text{ m/s}^2$"
        ],
        "answer": 0,
        "explanation": "التسارع المماسي يساوي حاصل ضرب التسارع الزاوي في نصف القطر: $a_t = \\alpha r = 8 \\times 0.5 = 4\\text{ m/s}^2$."
      },
      {
        "topic": "التسارع المحصّل في الحركة الدائرية غير المنتظمة",
        "svg": "<svg viewBox=\"0 0 320 190\" class=\"w-full max-w-md mx-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm\" xmlns=\"http://www.w3.org/2000/svg\" dir=\"ltr\"><defs><marker id=\"arr-emerald\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#059669\"/></marker><marker id=\"arr-rose\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#e11d48\"/></marker><marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker><marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#d97706\"/></marker><marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#334155\"/></marker></defs>\n                    <circle cx=\"160\" cy=\"105\" r=\"65\" fill=\"none\" stroke=\"#cbd5e1\" stroke-width=\"2.5\" stroke-dasharray=\"6 4\"/>\n                    <circle cx=\"225\" cy=\"105\" r=\"7\" fill=\"#0f172a\"/>\n                    <line x1=\"225\" y1=\"105\" x2=\"170\" y2=\"105\" stroke=\"#2563eb\" stroke-width=\"3\" marker-end=\"url(#arr-blue)\"/>\n                    <text x=\"195\" y=\"124\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#2563eb\">a_c = 6</text>\n                    <line x1=\"225\" y1=\"105\" x2=\"225\" y2=\"35\" stroke=\"#059669\" stroke-width=\"3\" marker-end=\"url(#arr-emerald)\"/>\n                    <text x=\"262\" y=\"72\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#059669\">a_t = 8</text>\n                    <line x1=\"225\" y1=\"105\" x2=\"175\" y2=\"42\" stroke=\"#e11d48\" stroke-width=\"2.5\" stroke-dasharray=\"4 3\" marker-end=\"url(#arr-rose)\"/>\n                    <text x=\"165\" y=\"34\" font-size=\"12\" font-weight=\"bold\" fill=\"#e11d48\">a_net = ?</text>\n                </svg>",
        "question": "في الشكل المجاور، جسم يدور في مسار دائري بسرعة متزايدة، فكان تسارعه المركزي $a_c = 6\\text{ m/s}^2$ وتسارعه المماسي $a_t = 8\\text{ m/s}^2$. ما مقدار التسارع المحصّل $a_{\\text{net}}$؟",
        "options": [
          "$14\\text{ m/s}^2$",
          "$10\\text{ m/s}^2$",
          "$2\\text{ m/s}^2$",
          "$48\\text{ m/s}^2$"
        ],
        "answer": 1,
        "explanation": "بما أن $a_c$ و $a_t$ متعامدان دائماً، نستخدم نظرية فيثاغورس: $a_{\\text{net}} = \\sqrt{a_c^2 + a_t^2} = \\sqrt{6^2 + 8^2} = \\sqrt{100} = 10\\text{ m/s}^2$."
      }
    ]
  },
  {
    "id": "impulse_momentum",
    "order": 5,
    "badge": "الدرس 5 • فيزياء ⚡",
    "title": "الدفع والزخم والتصادمات",
    "subtitle": "نظرية الدفع-الزخم، قوة تدفق السوائل، وحفظ الزخم في التصادمات المرنة وغير المرنة.",
    "questions": [
      {
        "topic": "نظرية الدفع والزخم",
        "question": "أثّرت قوة أفقية ثابتة مقدارها $50\\text{ N}$ لمدة $4\\text{ s}$ على جسم ساكن كتلته $10\\text{ kg}$ على سطح أملس. ما السرعة النهائية للجسم؟",
        "options": [
          "$20\\text{ m/s}$",
          "$5\\text{ m/s}$",
          "$200\\text{ m/s}$",
          "$12.5\\text{ m/s}$"
        ],
        "answer": 0,
        "explanation": "من نظرية الدفع-الزخم: $F\\Delta t = m\\Delta v \\Rightarrow 50 \\times 4 = 10(v_f - 0) \\Rightarrow v_f = \\frac{200}{10} = 20\\text{ m/s}$."
      },
      {
        "topic": "قوة تدفق المائع (معدل التدفق الكتلي)",
        "svg": "<svg viewBox=\"0 0 340 160\" class=\"w-full max-w-md mx-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm\" xmlns=\"http://www.w3.org/2000/svg\" dir=\"ltr\"><defs><marker id=\"arr-emerald\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#059669\"/></marker><marker id=\"arr-rose\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#e11d48\"/></marker><marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker><marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#d97706\"/></marker><marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#334155\"/></marker></defs>\n                    <rect x=\"20\" y=\"72\" width=\"55\" height=\"22\" rx=\"4\" fill=\"#475569\"/>\n                    <line x1=\"75\" y1=\"83\" x2=\"215\" y2=\"83\" stroke=\"#0284c7\" stroke-width=\"8\" stroke-dasharray=\"10 5\"/>\n                    <line x1=\"120\" y1=\"62\" x2=\"185\" y2=\"62\" stroke=\"#0284c7\" stroke-width=\"2.5\" marker-end=\"url(#arr-blue)\"/>\n                    <text x=\"150\" y=\"52\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#0284c7\">v = 15 m/s</text>\n                    <text x=\"150\" y=\"112\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">Δm/Δt = 4 kg/s</text>\n                    <rect x=\"225\" y=\"45\" width=\"75\" height=\"75\" rx=\"8\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2.5\"/>\n                    <text x=\"262\" y=\"88\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">حاجز</text>\n                </svg>",
        "question": "في الشكل المجاور، يندفع ماء من خرطوم بسرعة $15\\text{ m/s}$ وبمعدل تدفق كتلي $\\frac{\\Delta m}{\\Delta t} = 4\\text{ kg/s}$ ليصطدم بحاجز. ما مقدار القوة التي يؤثر بها الماء على الحاجز؟",
        "options": [
          "$60\\text{ N}$",
          "$3.75\\text{ N}$",
          "$19\\text{ N}$",
          "$120\\text{ N}$"
        ],
        "answer": 0,
        "explanation": "قوة المائع تساوي معدل التدفق الكتلي مضروباً في السرعة: $F = \\frac{\\Delta m}{\\Delta t} v = 4 \\times 15 = 60\\text{ N}$."
      },
      {
        "topic": "التصادم غير المرن (الالتحام)",
        "svg": "<svg viewBox=\"0 0 340 160\" class=\"w-full max-w-md mx-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm\" xmlns=\"http://www.w3.org/2000/svg\" dir=\"ltr\"><defs><marker id=\"arr-emerald\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#059669\"/></marker><marker id=\"arr-rose\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#e11d48\"/></marker><marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker><marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#d97706\"/></marker><marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#334155\"/></marker></defs>\n                    <line x1=\"20\" y1=\"120\" x2=\"320\" y2=\"120\" stroke=\"#334155\" stroke-width=\"3\"/>\n                    <rect x=\"45\" y=\"70\" width=\"60\" height=\"50\" rx=\"6\" fill=\"#dcfce7\" stroke=\"#059669\" stroke-width=\"2.5\"/>\n                    <text x=\"75\" y=\"100\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">4 kg</text>\n                    <line x1=\"108\" y1=\"95\" x2=\"155\" y2=\"95\" stroke=\"#059669\" stroke-width=\"3\" marker-end=\"url(#arr-emerald)\"/>\n                    <text x=\"130\" y=\"84\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#059669\">6 m/s</text>\n                    <rect x=\"195\" y=\"78\" width=\"52\" height=\"42\" rx=\"6\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2.5\"/>\n                    <text x=\"221\" y=\"103\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">2 kg</text>\n                    <text x=\"221\" y=\"68\" text-anchor=\"middle\" font-size=\"11\" font-weight=\"bold\" fill=\"#475569\">v₂ = 0 (ساكن)</text>\n                </svg>",
        "question": "في الشكل المجاور، يتحرك جسم كتلته $4\\text{ kg}$ بسرعة $6\\text{ m/s}$ فيصطدم بجسم ساكن كتلته $2\\text{ kg}$ ويلتحمان معاً بعد التصادم على سطح أملس. ما السرعة النهائية المشتركة لهما؟",
        "options": [
          "$3\\text{ m/s}$",
          "$4\\text{ m/s}$",
          "$6\\text{ m/s}$",
          "$12\\text{ m/s}$"
        ],
        "answer": 1,
        "explanation": "بحفظ الزخم في التصادم غير المرن: $m_1v_1 + m_2v_2 = (m_1 + m_2)v_f \\Rightarrow (4)(6) + 0 = (4+2)v_f \\Rightarrow v_f = \\frac{24}{6} = 4\\text{ m/s}$."
      },
      {
        "topic": "حفظ الطاقة في التصادم غير المرن",
        "question": "في التصادم **غير المرن** (عندما يلتحم الجسمان معاً) وبغياب القوى الخارجية، أي العبارات التالية صحيحة؟",
        "options": [
          "الزخم الكلي والطاقة الحركية كلاهما محفوظ",
          "الزخم الكلي محفوظ، بينما الطاقة الحركية غير محفوظة",
          "الطاقة الحركية محفوظة، بينما الزخم الكلي غير محفوظ",
          "لا الزخم ولا الطاقة الحركية محفوظان"
        ],
        "answer": 1,
        "explanation": "في جميع التصادمات المعزولة يكون الزخم الكلي محفوظاً دائماً، أما الطاقة الحركية فلا تُحفظ إلا في التصادم المرن تماماً (وفي غير المرن يُفقد جزء منها كحرارة أو تشوّه)."
      },
      {
        "topic": "التصادم المرن تماماً (المعادلة المختصرة)",
        "question": "في تصادم **مرن تماماً** في بُعد واحد، كانت سرعة الجسم الأول قبل التصادم $v_1 = 8\\text{ m/s}$ وارتدّ بعد التصادم بسرعة $v_{1f} = -2\\text{ m/s}$. إذا كانت سرعة الجسم الثاني قبل التصادم $v_2 = 1\\text{ m/s}$، فما سرعته النهائية $v_{2f}$؟",
        "options": [
          "$5\\text{ m/s}$",
          "$7\\text{ m/s}$",
          "$9\\text{ m/s}$",
          "$11\\text{ m/s}$"
        ],
        "answer": 0,
        "explanation": "في التصادم المرن في بُعد واحد تتحقق العلاقة $v_1 + v_{1f} = v_2 + v_{2f} \\Rightarrow 8 + (-2) = 1 + v_{2f} \\Rightarrow 6 = 1 + v_{2f} \\Rightarrow v_{2f} = 5\\text{ m/s}$."
      }
    ]
  },
  {
    "id": "net_force",
    "order": 6,
    "badge": "الدرس 6 • فيزياء ⚡",
    "title": "محصلة القوى والتسارع (Net Force)",
    "subtitle": "قانون نيوتن الثاني، حساب القوة المحصلة الأفقية مع الاحتكاك، وربطها بمعادلات الحركة.",
    "questions": [
      {
        "topic": "محصلة القوى الأفقية والتسارع",
        "svg": "<svg viewBox=\"0 0 340 155\" class=\"w-full max-w-md mx-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm\" xmlns=\"http://www.w3.org/2000/svg\" dir=\"ltr\"><defs><marker id=\"arr-emerald\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#059669\"/></marker><marker id=\"arr-rose\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#e11d48\"/></marker><marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker><marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#d97706\"/></marker><marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#334155\"/></marker></defs>\n                    <line x1=\"20\" y1=\"115\" x2=\"320\" y2=\"115\" stroke=\"#334155\" stroke-width=\"3\"/>\n                    <rect x=\"125\" y=\"55\" width=\"90\" height=\"60\" rx=\"8\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2.5\"/>\n                    <text x=\"170\" y=\"90\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\">5 kg</text>\n                    <line x1=\"215\" y1=\"85\" x2=\"300\" y2=\"85\" stroke=\"#059669\" stroke-width=\"3\" marker-end=\"url(#arr-emerald)\"/>\n                    <text x=\"258\" y=\"74\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#059669\">F = 200 N</text>\n                    <line x1=\"125\" y1=\"85\" x2=\"45\" y2=\"85\" stroke=\"#e11d48\" stroke-width=\"3\" marker-end=\"url(#arr-rose)\"/>\n                    <text x=\"85\" y=\"74\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#e11d48\">f = 60 N</text>\n                </svg>",
        "question": "في الشكل المجاور، يُسحب صندوق كتلته $5\\text{ kg}$ إلى اليمين بقوة $200\\text{ N}$ وتعاكسه قوة احتكاك ثابتة مقدارها $60\\text{ N}$. ما تسارع الصندوق؟",
        "options": [
          "$40\\text{ m/s}^2$",
          "$28\\text{ m/s}^2$",
          "$52\\text{ m/s}^2$",
          "$12\\text{ m/s}^2$"
        ],
        "answer": 1,
        "explanation": "القوة المحصلة $F_{\\text{net}} = 200 - 60 = 140\\text{ N}$، ومن قانون نيوتن الثاني: $a = \\frac{F_{\\text{net}}}{m} = \\frac{140}{5} = 28\\text{ m/s}^2$."
      },
      {
        "topic": "ربط التسارع بالإزاحة",
        "question": "انطلق جسم من السكون بتسارع ثابت مقداره $4\\text{ m/s}^2$ تحت تأثير قوة محصلة أفقية. ما المسافة التي يقطعها بعد $10\\text{ s}$؟",
        "options": [
          "$40\\text{ m}$",
          "$200\\text{ m}$",
          "$400\\text{ m}$",
          "$100\\text{ m}$"
        ],
        "answer": 1,
        "explanation": "نستخدم معادلة الحركة: $d = v_i t + \\frac{1}{2}at^2 = 0 + 0.5(4)(10^2) = 200\\text{ m}$."
      },
      {
        "topic": "محصلة القوى عند السحب بزاوية",
        "svg": "<svg viewBox=\"0 0 340 170\" class=\"w-full max-w-md mx-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm\" xmlns=\"http://www.w3.org/2000/svg\" dir=\"ltr\"><defs><marker id=\"arr-emerald\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#059669\"/></marker><marker id=\"arr-rose\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#e11d48\"/></marker><marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker><marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#d97706\"/></marker><marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#334155\"/></marker></defs>\n                    <line x1=\"20\" y1=\"135\" x2=\"320\" y2=\"135\" stroke=\"#334155\" stroke-width=\"3\"/>\n                    <rect x=\"115\" y=\"75\" width=\"85\" height=\"60\" rx=\"8\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2.5\"/>\n                    <text x=\"157\" y=\"110\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"bold\" fill=\"#0f172a\">10 kg</text>\n                    <line x1=\"200\" y1=\"85\" x2=\"290\" y2=\"35\" stroke=\"#059669\" stroke-width=\"3\" marker-end=\"url(#arr-emerald)\"/>\n                    <line x1=\"200\" y1=\"85\" x2=\"290\" y2=\"85\" stroke=\"#94a3b8\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/>\n                    <text x=\"235\" y=\"79\" font-size=\"12\" font-weight=\"bold\" fill=\"#d97706\">60°</text>\n                    <text x=\"250\" y=\"42\" font-size=\"13\" font-weight=\"bold\" fill=\"#059669\">F = 200 N</text>\n                    <line x1=\"115\" y1=\"115\" x2=\"40\" y2=\"115\" stroke=\"#e11d48\" stroke-width=\"3\" marker-end=\"url(#arr-rose)\"/>\n                    <text x=\"76\" y=\"104\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#e11d48\">f = 40 N</text>\n                </svg>",
        "question": "في الشكل المجاور، يُسحب صندوق كتلته $10\\text{ kg}$ بقوة $200\\text{ N}$ تميل بزاوية $60^\\circ$ فوق الأفقي، وتعاكسه قوة احتكاك $40\\text{ N}$ (علماً أن $\\cos 60^\\circ = 0.5$). ما القوة المحصلة الأفقية $F_{\\text{net},x}$؟",
        "options": [
          "$160\\text{ N}$",
          "$100\\text{ N}$",
          "$60\\text{ N}$",
          "$140\\text{ N}$"
        ],
        "answer": 2,
        "explanation": "المركبة الأفقية للقوة $F_x = F\\cos 60^\\circ = 200(0.5) = 100\\text{ N}$، إذن المحصلة الأفقية $F_{\\text{net},x} = 100 - 40 = 60\\text{ N}$."
      },
      {
        "topic": "حساب قوة المحرك مع وجود احتكاك",
        "question": "سيارة كتلتها $1000\\text{ kg}$ تتسارع من $10\\text{ m/s}$ إلى $30\\text{ m/s}$ خلال $5\\text{ s}$. إذا كانت قوة الاحتكاك المقاومة لحركتها $2000\\text{ N}$، فما متوسط القوة التي يبذلها المحرك؟",
        "options": [
          "$4000\\text{ N}$",
          "$6000\\text{ N}$",
          "$2000\\text{ N}$",
          "$8000\\text{ N}$"
        ],
        "answer": 1,
        "explanation": "التسارع $a = \\frac{30 - 10}{5} = 4\\text{ m/s}^2$، فتكون المحصلة $F_{\\text{net}} = ma = 1000 \\times 4 = 4000\\text{ N}$. وبما أن $F_{\\text{net}} = F_{\\text{engine}} - f$ فإن $F_{\\text{engine}} = 4000 + 2000 = 6000\\text{ N}$."
      },
      {
        "topic": "اتجاه القوة المحصلة والتسارع",
        "question": "بحسب قانون نيوتن الثاني ($\\vec{F}_{\\text{net}} = m\\vec{a}$)، يكون اتجاه متجه التسارع دائماً:",
        "options": [
          "في نفس اتجاه السرعة دائماً",
          "في نفس اتجاه القوة المحصلة المؤثرة على الجسم",
          "عكس اتجاه القوة المحصلة",
          "عمودياً على القوة المحصلة"
        ],
        "answer": 1,
        "explanation": "الكتلة $m$ كمية قياسية موجبة دائماً، لذا يتطابق اتجاه متجه التسارع $\\vec{a}$ دائماً مع اتجاه القوة المحصلة $\\vec{F}_{\\text{net}}$."
      }
    ]
  },
  {
    "id": "vectors",
    "order": 7,
    "badge": "الدرس 7 • فيزياء ⚡",
    "title": "تحليل المتجهات (Vector Components)",
    "subtitle": "إيجاد المركبتين الأفقية والرأسية بدلالة المقدار والزاوية، وتحديد الإشارات في الأرباع الأربعة.",
    "questions": [
      {
        "topic": "تحليل متجه في الربع الأول",
        "svg": "<svg viewBox=\"0 0 320 190\" class=\"w-full max-w-md mx-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm\" xmlns=\"http://www.w3.org/2000/svg\" dir=\"ltr\"><defs><marker id=\"arr-emerald\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#059669\"/></marker><marker id=\"arr-rose\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#e11d48\"/></marker><marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker><marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#d97706\"/></marker><marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#334155\"/></marker></defs>\n                    <line x1=\"40\" y1=\"150\" x2=\"290\" y2=\"150\" stroke=\"#334155\" stroke-width=\"2\" marker-end=\"url(#arr-slate)\"/>\n                    <line x1=\"70\" y1=\"175\" x2=\"70\" y2=\"20\" stroke=\"#334155\" stroke-width=\"2\" marker-end=\"url(#arr-slate)\"/>\n                    <text x=\"285\" y=\"168\" font-size=\"12\" font-weight=\"bold\" fill=\"#334155\">+x</text>\n                    <text x=\"50\" y=\"30\" font-size=\"12\" font-weight=\"bold\" fill=\"#334155\">+y</text>\n                    <line x1=\"70\" y1=\"150\" x2=\"220\" y2=\"63\" stroke=\"#059669\" stroke-width=\"3.5\" marker-end=\"url(#arr-emerald)\"/>\n                    <line x1=\"220\" y1=\"63\" x2=\"220\" y2=\"150\" stroke=\"#2563eb\" stroke-width=\"2\" stroke-dasharray=\"5 3\"/>\n                    <text x=\"135\" y=\"92\" font-size=\"13\" font-weight=\"bold\" fill=\"#059669\">F = 300 N</text>\n                    <text x=\"230\" y=\"112\" font-size=\"13\" font-weight=\"bold\" fill=\"#2563eb\">F_y = ?</text>\n                    <path d=\"M 115 150 A 45 45 0 0 0 109 127\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\"/>\n                    <text x=\"122\" y=\"142\" font-size=\"12\" font-weight=\"bold\" fill=\"#d97706\">30°</text>\n                </svg>",
        "question": "في الشكل المجاور، متجه قوة مقداره $300\\text{ N}$ يصنع زاوية $30^\\circ$ فوق محور $+x$. ما مقدار المركبة الرأسية $F_y$؟ (علماً أن $\\sin 30^\\circ = 0.5$)",
        "options": [
          "$150\\text{ N}$",
          "$150\\sqrt{3}\\text{ N}$",
          "$300\\text{ N}$",
          "$100\\text{ N}$"
        ],
        "answer": 0,
        "explanation": "المركبة الرأسية $F_y = F\\sin\\theta = 300 \\times \\sin 30^\\circ = 300 \\times 0.5 = 150\\text{ N}$."
      },
      {
        "topic": "تحليل متجه في الربع الثاني",
        "svg": "<svg viewBox=\"0 0 320 190\" class=\"w-full max-w-md mx-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm\" xmlns=\"http://www.w3.org/2000/svg\" dir=\"ltr\"><defs><marker id=\"arr-emerald\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#059669\"/></marker><marker id=\"arr-rose\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#e11d48\"/></marker><marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker><marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#d97706\"/></marker><marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#334155\"/></marker></defs>\n                    <line x1=\"30\" y1=\"145\" x2=\"290\" y2=\"145\" stroke=\"#334155\" stroke-width=\"2\"/>\n                    <line x1=\"160\" y1=\"175\" x2=\"160\" y2=\"20\" stroke=\"#334155\" stroke-width=\"2\"/>\n                    <text x=\"275\" y=\"162\" font-size=\"12\" font-weight=\"bold\" fill=\"#334155\">+x</text>\n                    <text x=\"35\" y=\"162\" font-size=\"12\" font-weight=\"bold\" fill=\"#334155\">-x</text>\n                    <text x=\"168\" y=\"30\" font-size=\"12\" font-weight=\"bold\" fill=\"#334155\">+y</text>\n                    <line x1=\"160\" y1=\"145\" x2=\"55\" y2=\"85\" stroke=\"#e11d48\" stroke-width=\"3.5\" marker-end=\"url(#arr-rose)\"/>\n                    <text x=\"72\" y=\"75\" font-size=\"13\" font-weight=\"bold\" fill=\"#e11d48\">F = 200 N</text>\n                    <path d=\"M 118 145 A 42 42 0 0 1 124 124\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\"/>\n                    <text x=\"98\" y=\"138\" font-size=\"12\" font-weight=\"bold\" fill=\"#d97706\">30°</text>\n                </svg>",
        "question": "في الشكل المجاور، متجه قوة مقداره $200\\text{ N}$ يقع في الربع الثاني ويصنع زاوية مرجعية $30^\\circ$ فوق محور $-x$. كيف يُكتب المتجه بدلالة متجهي الوحدة $\\hat{i}, \\hat{j}$؟",
        "options": [
          "$100\\sqrt{3}\\hat{i} + 100\\hat{j}$",
          "$-100\\sqrt{3}\\hat{i} + 100\\hat{j}$",
          "$-100\\hat{i} + 100\\sqrt{3}\\hat{j}$",
          "$-100\\sqrt{3}\\hat{i} - 100\\hat{j}$"
        ],
        "answer": 1,
        "explanation": "في الربع الثاني تكون $F_x$ سالبة و $F_y$ موجبة: $F_x = -200\\cos 30^\\circ = -100\\sqrt{3}$ و $F_y = +200\\sin 30^\\circ = +100$."
      },
      {
        "topic": "إشارات المركبات في الربع الثالث",
        "question": "إذا كان متجه يقع في **الربع الثالث**، فما إشارتا مركبتيه $A_x$ و $A_y$ على الترتيب؟",
        "options": [
          "موجبة، موجبة",
          "سالبة، موجبة",
          "سالبة، سالبة",
          "موجبة، سالبة"
        ],
        "answer": 2,
        "explanation": "في الربع الثالث يقع المتجه يسار محور $y$ وأسفل محور $x$، لذلك تكون كلتا المركبتين سالبتين ($A_x < 0, A_y < 0$)."
      },
      {
        "topic": "إيجاد مقدار المتجه من مركبتيه",
        "question": "متجه إزاحة يُعطى بالصورة $\\vec{d} = 6\\hat{i} - 8\\hat{j}$ (بالمتر). ما مقدار هذا المتجه؟",
        "options": [
          "$2\\text{ m}$",
          "$10\\text{ m}$",
          "$14\\text{ m}$",
          "$48\\text{ m}$"
        ],
        "answer": 1,
        "explanation": "مقدار المتجه يساوي $d = \\sqrt{d_x^2 + d_y^2} = \\sqrt{6^2 + (-8)^2} = \\sqrt{36 + 64} = 10\\text{ m}$."
      },
      {
        "topic": "الزاوية مع محور y بدل محور x",
        "question": "إذا كانت الزاوية $\\theta$ مقاسة مع **المحور الرأسي $y$** (وليس المحور الأفقي $x$)، فإن المركبة الأفقية $F_x$ تساوي:",
        "options": [
          "$F\\cos\\theta$",
          "$F\\sin\\theta$",
          "$F\\tan\\theta$",
          "$\\frac{F}{\\sin\\theta}$"
        ],
        "answer": 1,
        "explanation": "المركبة المجاورة للزاوية تأخذ $\\cos\\theta$ والمقابلة تأخذ $\\sin\\theta$. عندما تكون $\\theta$ مع محور $y$ تصبح $F_x$ مقابلة للزاوية فتساوي $F\\sin\\theta$."
      }
    ]
  },
  {
    "id": "inclined_planes",
    "order": 8,
    "badge": "الدرس 8 • فيزياء ⚡",
    "title": "السطوح المائلة (Inclined Planes)",
    "subtitle": "تحليل الوزن إلى مركبتين موازية وعمودية، وحساب التسارع على سطح مائل أملس وخشن.",
    "questions": [
      {
        "topic": "تسارع جسم على سطح مائل أملس",
        "svg": "<svg viewBox=\"0 0 340 190\" class=\"w-full max-w-md mx-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm\" xmlns=\"http://www.w3.org/2000/svg\" dir=\"ltr\"><defs><marker id=\"arr-emerald\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#059669\"/></marker><marker id=\"arr-rose\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#e11d48\"/></marker><marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker><marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#d97706\"/></marker><marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#334155\"/></marker></defs>\n                    <polygon points=\"40,165 300,165 300,65\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"3\"/>\n                    <g transform=\"translate(185,108) rotate(-21)\">\n                        <rect x=\"-25\" y=\"-36\" width=\"50\" height=\"36\" rx=\"5\" fill=\"#dcfce7\" stroke=\"#059669\" stroke-width=\"2.5\"/>\n                        <line x1=\"-25\" y1=\"-18\" x2=\"-72\" y2=\"-18\" stroke=\"#e11d48\" stroke-width=\"3\" marker-end=\"url(#arr-rose)\"/>\n                        <text x=\"-85\" y=\"-26\" font-size=\"11\" font-weight=\"bold\" fill=\"#e11d48\">mg sinθ</text>\n                        <line x1=\"0\" y1=\"-36\" x2=\"0\" y2=\"-75\" stroke=\"#2563eb\" stroke-width=\"2.5\" marker-end=\"url(#arr-blue)\"/>\n                        <text x=\"8\" y=\"-62\" font-size=\"11\" font-weight=\"bold\" fill=\"#2563eb\">F_N</text>\n                    </g>\n                    <path d=\"M 85 165 A 45 45 0 0 0 82 149\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"2\"/>\n                    <text x=\"95\" y=\"158\" font-size=\"13\" font-weight=\"bold\" fill=\"#d97706\">30°</text>\n                </svg>",
        "question": "في الشكل المجاور، ينزلق صندوق من السكون على سطح مائل **أملس** يميل بزاوية $30^\\circ$ مع الأفقي (اعتبر $g = 9.8\\text{ m/s}^2$). ما تسارع الصندوق؟",
        "options": [
          "$9.8\\text{ m/s}^2$",
          "$4.9\\text{ m/s}^2$",
          "$8.5\\text{ m/s}^2$",
          "لا يمكن حسابه بدون معرفة الكتلة"
        ],
        "answer": 1,
        "explanation": "على السطح المائل الأملس تُختصر الكتلة: $ma = mg\\sin\\theta \\Rightarrow a = g\\sin 30^\\circ = 9.8 \\times 0.5 = 4.9\\text{ m/s}^2$."
      },
      {
        "topic": "القوة العمودية على سطح مائل",
        "question": "صندوق كتلته $10\\text{ kg}$ موضوع على سطح مائل بزاوية $60^\\circ$ مع الأفقي (اعتبر $g = 10\\text{ m/s}^2$ و $\\cos 60^\\circ = 0.5$). ما مقدار القوة العمودية $F_N$ التي يؤثر بها السطح على الصندوق؟",
        "options": [
          "$100\\text{ N}$",
          "$50\\text{ N}$",
          "$86.6\\text{ N}$",
          "$25\\text{ N}$"
        ],
        "answer": 1,
        "explanation": "القوة العمودية توازن المركبة العمودية للوزن: $F_N = mg\\cos\\theta = 10 \\times 10 \\times 0.5 = 50\\text{ N}$."
      },
      {
        "topic": "الانزلاق على سطح مائل خشن",
        "svg": "<svg viewBox=\"0 0 340 190\" class=\"w-full max-w-md mx-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm\" xmlns=\"http://www.w3.org/2000/svg\" dir=\"ltr\"><defs><marker id=\"arr-emerald\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#059669\"/></marker><marker id=\"arr-rose\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#e11d48\"/></marker><marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker><marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#d97706\"/></marker><marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#334155\"/></marker></defs>\n                    <polygon points=\"40,165 300,165 300,65\" fill=\"#fef3c7\" stroke=\"#b45309\" stroke-width=\"3\"/>\n                    <g transform=\"translate(180,110) rotate(-21)\">\n                        <rect x=\"-24\" y=\"-34\" width=\"48\" height=\"34\" rx=\"5\" fill=\"#ffffff\" stroke=\"#0f172a\" stroke-width=\"2\"/>\n                        <line x1=\"-24\" y1=\"-17\" x2=\"-70\" y2=\"-17\" stroke=\"#059669\" stroke-width=\"3\" marker-end=\"url(#arr-emerald)\"/>\n                        <text x=\"-80\" y=\"-26\" font-size=\"11\" font-weight=\"bold\" fill=\"#059669\">mg sinθ</text>\n                        <line x1=\"24\" y1=\"-17\" x2=\"68\" y2=\"-17\" stroke=\"#e11d48\" stroke-width=\"3\" marker-end=\"url(#arr-rose)\"/>\n                        <text x=\"45\" y=\"-26\" font-size=\"11\" font-weight=\"bold\" fill=\"#e11d48\">f_k</text>\n                    </g>\n                    <text x=\"95\" y=\"158\" font-size=\"13\" font-weight=\"bold\" fill=\"#b45309\">θ (سطح خشن)</text>\n                </svg>",
        "question": "في الشكل المجاور، ينزلق جسم إلى الأسفل على سطح مائل **خشن** معامل احتكاكه الحركي $\\mu_k$. أي المعادلات التالية تمثّل تسارع الجسم $a$؟",
        "options": [
          "$a = g\\sin\\theta + \\mu_k g\\cos\\theta$",
          "$a = g\\sin\\theta - \\mu_k g\\cos\\theta$",
          "$a = g\\cos\\theta - \\mu_k g\\sin\\theta$",
          "$a = \\mu_k g\\sin\\theta$"
        ],
        "answer": 1,
        "explanation": "بما أن الجسم ينزلق للأسفل، فإن $mg\\sin\\theta$ للأسفل والاحتكاك $f_k = \\mu_k mg\\cos\\theta$ للأعلى (يعاكس الحركة). بالقسمة على $m$ نحصل على $a = g\\sin\\theta - \\mu_k g\\cos\\theta$."
      },
      {
        "topic": "صعود جسم على سطح مائل خشن",
        "question": "إذا اندفع جسم **إلى الأعلى** على سطح مائل خشن، فما اتجاه كلٍّ من مركبة الوزن $mg\\sin\\theta$ وقوة الاحتكاك الحركي $f_k$؟",
        "options": [
          "كلاهما لأسفل المستوى المائل",
          "$mg\\sin\\theta$ لأسفل المستوى و $f_k$ لأعلى المستوى",
          "كلاهما لأعلى المستوى المائل",
          "$mg\\sin\\theta$ لأعلى المستوى و $f_k$ لأسفل المستوى"
        ],
        "answer": 0,
        "explanation": "مركبة الوزن تسحب الجسم دائماً لأسفل المستوى، والاحتكاك يعاكس اتجاه الحركة (ولأن الحركة لأعلى يكون الاحتكاك أيضاً لأسفل المستوى)، فيتعاونان معاً لإبطاء الجسم."
      },
      {
        "topic": "حساب السرعة النهائية بعد قطع مسافة على مائل أملس",
        "question": "انزلق صندوق من السكون مسافة $40\\text{ m}$ على سطح مائل أملس بزاوية $30^\\circ$ (اعتبر $g = 10\\text{ m/s}^2$). ما سرعته النهائية؟",
        "options": [
          "$10\\text{ m/s}$",
          "$20\\text{ m/s}$",
          "$40\\text{ m/s}$",
          "$200\\text{ m/s}$"
        ],
        "answer": 1,
        "explanation": "التسارع $a = g\\sin 30^\\circ = 5\\text{ m/s}^2$. من $v_f^2 = v_i^2 + 2ad = 0 + 2(5)(40) = 400 \\Rightarrow v_f = 20\\text{ m/s}$."
      }
    ]
  },
  {
    "id": "projectile_motion",
    "order": 9,
    "badge": "الدرس 9 • فيزياء ⚡",
    "title": "حركة المقذوفات (Projectile Motion)",
    "subtitle": "القذف الأفقي من ارتفاع، القذف بزاوية، زمن التحليق، أقصى ارتفاع، والمدى الأفقي.",
    "questions": [
      {
        "topic": "القذف الأفقي من حافة جرف",
        "svg": "<svg viewBox=\"0 0 340 190\" class=\"w-full max-w-md mx-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm\" xmlns=\"http://www.w3.org/2000/svg\" dir=\"ltr\"><defs><marker id=\"arr-emerald\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#059669\"/></marker><marker id=\"arr-rose\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#e11d48\"/></marker><marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker><marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#d97706\"/></marker><marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#334155\"/></marker></defs>\n                    <path d=\"M 20 55 L 90 55 L 90 165 L 320 165\" fill=\"none\" stroke=\"#334155\" stroke-width=\"3\"/>\n                    <rect x=\"20\" y=\"55\" width=\"70\" height=\"110\" fill=\"#f1f5f9\"/>\n                    <circle cx=\"95\" cy=\"50\" r=\"8\" fill=\"#059669\"/>\n                    <line x1=\"103\" y1=\"50\" x2=\"165\" y2=\"50\" stroke=\"#059669\" stroke-width=\"3\" marker-end=\"url(#arr-emerald)\"/>\n                    <text x=\"135\" y=\"39\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#059669\">v_x = 20 m/s</text>\n                    <path d=\"M 95 50 Q 210 55 265 162\" fill=\"none\" stroke=\"#2563eb\" stroke-width=\"2.5\" stroke-dasharray=\"5 4\"/>\n                    <text x=\"55\" y=\"115\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#475569\">h = 45 m</text>\n                    <text x=\"180\" y=\"182\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#e11d48\">R = ?</text>\n                </svg>",
        "question": "في الشكل المجاور، قُذفت كرة **أفقياً** بسرعة $v_x = 20\\text{ m/s}$ من حافة جرف ارتفاعه $h = 45\\text{ m}$ (اعتبر $g = 10\\text{ m/s}^2$). ما المدى الأفقي $R$ الذي تصل إليه الكرة؟",
        "options": [
          "$40\\text{ m}$",
          "$60\\text{ m}$",
          "$90\\text{ m}$",
          "$120\\text{ m}$"
        ],
        "answer": 1,
        "explanation": "نحسب زمن السقوط من $h = \\frac{1}{2}gt^2 \\Rightarrow 45 = 5t^2 \\Rightarrow t = 3\\text{ s}$. ثم المدى الأفقي $R = v_x t = 20 \\times 3 = 60\\text{ m}$."
      },
      {
        "topic": "السرعة الأفقية والرأسية عند أقصى ارتفاع",
        "svg": "<svg viewBox=\"0 0 340 185\" class=\"w-full max-w-md mx-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm\" xmlns=\"http://www.w3.org/2000/svg\" dir=\"ltr\"><defs><marker id=\"arr-emerald\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#059669\"/></marker><marker id=\"arr-rose\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#e11d48\"/></marker><marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker><marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#d97706\"/></marker><marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#334155\"/></marker></defs>\n                    <line x1=\"25\" y1=\"155\" x2=\"315\" y2=\"155\" stroke=\"#334155\" stroke-width=\"3\"/>\n                    <path d=\"M 45 155 Q 170 5 295 155\" fill=\"none\" stroke=\"#059669\" stroke-width=\"3\" stroke-dasharray=\"6 4\"/>\n                    <circle cx=\"45\" cy=\"155\" r=\"5\" fill=\"#0f172a\"/>\n                    <line x1=\"45\" y1=\"155\" x2=\"95\" y2=\"105\" stroke=\"#2563eb\" stroke-width=\"2.5\" marker-end=\"url(#arr-blue)\"/>\n                    <text x=\"80\" y=\"145\" font-size=\"12\" font-weight=\"bold\" fill=\"#d97706\">θ</text>\n                    <circle cx=\"170\" cy=\"80\" r=\"7\" fill=\"#e11d48\"/>\n                    <text x=\"170\" y=\"62\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#e11d48\">النقطة B (أقصى ارتفاع)</text>\n                    <line x1=\"170\" y1=\"80\" x2=\"225\" y2=\"80\" stroke=\"#2563eb\" stroke-width=\"2.5\" marker-end=\"url(#arr-blue)\"/>\n                    <text x=\"232\" y=\"84\" font-size=\"12\" font-weight=\"bold\" fill=\"#2563eb\">v_x</text>\n                </svg>",
        "question": "في المسار المتماثل للمقذوف الموضح بالشكل، عند وصول الكرة إلى **أقصى ارتفاع** (النقطة $B$)، أي العبارات التالية صحيحة؟",
        "options": [
          "$v_x = 0$ و $v_y = 0$",
          "$v_y = 0$ بينما $v_x$ ثابتة ولا تساوي صفراً",
          "تسارع الجاذبية عند النقطة $B$ يساوي صفراً",
          "$v_x = 0$ بينما $v_y$ تبلغ أقصى قيمة لها"
        ],
        "answer": 1,
        "explanation": "عند أقصى ارتفاع تتوقف الحركة الرأسية لحظياً ($v_y = 0$)، بينما تبقى المركبة الأفقية $v_x = v\\cos\\theta$ ثابتة طوال الرحلة، ويبقى التسارع الرأسي $-g$."
      },
      {
        "topic": "زمن التحليق الكلي للمقذوف",
        "question": "أُطلقت قذيفة من سطح الأرض بسرعة $40\\text{ m/s}$ وبزاوية $30^\\circ$ فوق الأفقي (اعتبر $g = 10\\text{ m/s}^2$ و $\\sin 30^\\circ = 0.5$). ما زمن التحليق الكلي حتى تعود إلى الأرض؟",
        "options": [
          "$2\\text{ s}$",
          "$4\\text{ s}$",
          "$8\\text{ s}$",
          "$1\\text{ s}$"
        ],
        "answer": 1,
        "explanation": "زمن الصعود لأقصى ارتفاع $t_{\\text{up}} = \\frac{v\\sin\\theta}{g} = \\frac{40(0.5)}{10} = 2\\text{ s}$، وبالتماثل يكون زمن التحليق الكلي $T = 2t_{\\text{up}} = 4\\text{ s}$."
      },
      {
        "topic": "أقصى ارتفاع للمقذوف",
        "question": "في المسألة السابقة نفسها ($v = 40\\text{ m/s}$، $\\theta = 30^\\circ$، $g = 10\\text{ m/s}^2$)، ما أقصى ارتفاع $H$ تصل إليه القذيفة؟",
        "options": [
          "$10\\text{ m}$",
          "$20\\text{ m}$",
          "$40\\text{ m}$",
          "$80\\text{ m}$"
        ],
        "answer": 1,
        "explanation": "أقصى ارتفاع يُحسب من $H = \\frac{v^2\\sin^2\\theta}{2g} = \\frac{(40)^2 (0.5)^2}{2(10)} = \\frac{1600 \\times 0.25}{20} = 20\\text{ m}$."
      },
      {
        "topic": "المدى الأفقي للمقذوف المتماثل",
        "question": "بأي زاوية إطلاق فوق الأفقي يحقق المقذوف **أكبر مدى أفقي** $R = \\frac{v^2\\sin(2\\theta)}{g}$ على أرض مستوية (بإهمال مقاومة الهواء)؟",
        "options": [
          "$30^\\circ$",
          "$45^\\circ$",
          "$60^\\circ$",
          "$90^\\circ$"
        ],
        "answer": 1,
        "explanation": "تبلغ $\\sin(2\\theta)$ أقصى قيمة لها ($1$) عندما يكون $2\\theta = 90^\\circ$ أي $\\theta = 45^\\circ$."
      }
    ]
  },
  {
    "id": "circular_motion",
    "order": 10,
    "badge": "الدرس 10 • فيزياء ⚡",
    "title": "الحركة الدائرية المنتظمة",
    "subtitle": "القوة المركزية، الشد في دائرة رأسية (أعلى وأسفل المسار)، والقوة العمودية فوق التل وفي الوادي.",
    "questions": [
      {
        "topic": "تأثير مضاعفة السرعة على التسارع المركزي",
        "question": "جسم يتحرك في مسار دائري نصف قطره ثابت. إذا **تضاعفت سرعته** إلى المثلين ($2v$)، فكيف يتغير تسارعه المركزي $a_c$؟",
        "options": [
          "يبقى ثابتاً",
          "يتضاعف إلى المثلين",
          "يزداد إلى 4 أضعاف",
          "يقل إلى النصف"
        ],
        "answer": 2,
        "explanation": "بما أن $a_c = \\frac{v^2}{r}$، فإن مضاعفة $v$ تجعل التسارع المركزي يزداد بمقدار $2^2 = 4$ أضعاف."
      },
      {
        "topic": "قوة الشد في دائرة رأسية (أعلى وأسفل)",
        "svg": "<svg viewBox=\"0 0 320 205\" class=\"w-full max-w-md mx-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm\" xmlns=\"http://www.w3.org/2000/svg\" dir=\"ltr\"><defs><marker id=\"arr-emerald\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#059669\"/></marker><marker id=\"arr-rose\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#e11d48\"/></marker><marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker><marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#d97706\"/></marker><marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#334155\"/></marker></defs>\n                    <circle cx=\"160\" cy=\"105\" r=\"70\" fill=\"none\" stroke=\"#94a3b8\" stroke-width=\"2.5\" stroke-dasharray=\"5 4\"/>\n                    <circle cx=\"160\" cy=\"105\" r=\"4\" fill=\"#0f172a\"/>\n                    <line x1=\"160\" y1=\"105\" x2=\"160\" y2=\"35\" stroke=\"#059669\" stroke-width=\"2.5\"/>\n                    <circle cx=\"160\" cy=\"35\" r=\"9\" fill=\"#059669\"/>\n                    <text x=\"180\" y=\"34\" font-size=\"12\" font-weight=\"bold\" fill=\"#059669\">النقطة B (القمة)</text>\n                    <line x1=\"160\" y1=\"105\" x2=\"160\" y2=\"175\" stroke=\"#e11d48\" stroke-width=\"2.5\"/>\n                    <circle cx=\"160\" cy=\"175\" r=\"9\" fill=\"#e11d48\"/>\n                    <text x=\"180\" y=\"182\" font-size=\"12\" font-weight=\"bold\" fill=\"#e11d48\">النقطة D (القاع)</text>\n                </svg>",
        "question": "في الشكل المجاور، كرة مربوطة بحبل تدور في **دائرة رأسية** بسرعة ثابتة. عند أي نقطة تكون قوة الشد في الحبل **أكبر ما يمكن**؟",
        "options": [
          "عند القمة $B$ وتساوي $\\frac{mv^2}{r} - mg$",
          "عند القاع $D$ وتساوي $\\frac{mv^2}{r} + mg$",
          "متساوية في جميع نقاط المسار الدائري",
          "عند القمة $B$ وتساوي $\\frac{mv^2}{r} + mg$"
        ],
        "answer": 1,
        "explanation": "عند أسفل الدائرة (القاع $D$) يجب على الحبل أن يحمل وزن الكرة $mg$ ويوفّر أيضاً القوة المركزية للأعلى $\\frac{mv^2}{r}$، لذا $T_{\\max} = \\frac{mv^2}{r} + mg$."
      },
      {
        "topic": "حساب القوة المركزية",
        "question": "سيارة كتلتها $1000\\text{ kg}$ تدور في منعطف دائري أفقي نصف قطره $50\\text{ m}$ بسرعة $10\\text{ m/s}$. ما مقدار القوة المركزية المؤثرة عليها؟",
        "options": [
          "$200\\text{ N}$",
          "$2000\\text{ N}$",
          "$5000\\text{ N}$",
          "$10000\\text{ N}$"
        ],
        "answer": 1,
        "explanation": "القوة المركزية $F_c = \\frac{mv^2}{r} = \\frac{1000 \\times 10^2}{50} = \\frac{100000}{50} = 2000\\text{ N}$."
      },
      {
        "topic": "القوة العمودية فوق قمة تل دائري",
        "svg": "<svg viewBox=\"0 0 340 185\" class=\"w-full max-w-md mx-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm\" xmlns=\"http://www.w3.org/2000/svg\" dir=\"ltr\"><defs><marker id=\"arr-emerald\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#059669\"/></marker><marker id=\"arr-rose\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#e11d48\"/></marker><marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker><marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#d97706\"/></marker><marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#334155\"/></marker></defs>\n                    <path d=\"M 30 160 Q 170 10 310 160\" fill=\"#f1f5f9\" stroke=\"#334155\" stroke-width=\"3\"/>\n                    <rect x=\"145\" y=\"65\" width=\"50\" height=\"22\" rx=\"6\" fill=\"#2563eb\"/>\n                    <circle cx=\"156\" cy=\"88\" r=\"5\" fill=\"#0f172a\"/>\n                    <circle cx=\"184\" cy=\"88\" r=\"5\" fill=\"#0f172a\"/>\n                    <line x1=\"170\" y1=\"65\" x2=\"170\" y2=\"25\" stroke=\"#059669\" stroke-width=\"2.5\" marker-end=\"url(#arr-emerald)\"/>\n                    <text x=\"180\" y=\"38\" font-size=\"12\" font-weight=\"bold\" fill=\"#059669\">F_N = ?</text>\n                    <line x1=\"170\" y1=\"90\" x2=\"170\" y2=\"140\" stroke=\"#e11d48\" stroke-width=\"2.5\" marker-end=\"url(#arr-rose)\"/>\n                    <text x=\"180\" y=\"132\" font-size=\"12\" font-weight=\"bold\" fill=\"#e11d48\">mg</text>\n                    <text x=\"170\" y=\"168\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#475569\">r = 40 m  |  v = 10 m/s</text>\n                </svg>",
        "question": "في الشكل المجاور، تمر سيارة كتلتها $1000\\text{ kg}$ فوق **قمة تل** نصف قطره $r = 40\\text{ m}$ بسرعة $v = 10\\text{ m/s}$ (اعتبر $g = 10\\text{ m/s}^2$). ما مقدار القوة العمودية $F_N$ عند القمة؟",
        "options": [
          "$12500\\text{ N}$",
          "$10000\\text{ N}$",
          "$7500\\text{ N}$",
          "$2500\\text{ N}$"
        ],
        "answer": 2,
        "explanation": "عند قمة التل تكون $F_N = mg - \\frac{mv^2}{r} = (1000)(10) - \\frac{1000(10^2)}{40} = 10000 - 2500 = 7500\\text{ N}$."
      },
      {
        "topic": "السرعة الخطية بدلالة الزمن الدوري",
        "question": "يدور جسم في مسار دائري نصف قطره $5\\text{ m}$ ويتم $5$ دورات كاملة خلال $25\\text{ s}$. ما مقدار سرعته الخطية $v$؟",
        "options": [
          "$2\\pi\\text{ m/s}$",
          "$5\\pi\\text{ m/s}$",
          "$\\pi\\text{ m/s}$",
          "$10\\pi\\text{ m/s}$"
        ],
        "answer": 0,
        "explanation": "الزمن الدوري للدورة الواحدة $T = \\frac{25}{5} = 5\\text{ s}$، إذن $v = \\frac{2\\pi r}{T} = \\frac{2\\pi(5)}{5} = 2\\pi\\text{ m/s}$."
      }
    ]
  },
  {
    "id": "torque",
    "order": 11,
    "badge": "الدرس 11 • فيزياء ⚡",
    "title": "العزم والاتزان الدوراني (Torque)",
    "subtitle": "حساب العزم وذراع القوة، إشارة الدوران (مع وعكس عقارب الساعة)، ومحصّلة العزوم.",
    "questions": [
      {
        "topic": "العزم المحصّل والاتزان الدوراني",
        "svg": "<svg viewBox=\"0 0 340 175\" class=\"w-full max-w-md mx-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm\" xmlns=\"http://www.w3.org/2000/svg\" dir=\"ltr\"><defs><marker id=\"arr-emerald\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#059669\"/></marker><marker id=\"arr-rose\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#e11d48\"/></marker><marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker><marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#d97706\"/></marker><marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#334155\"/></marker></defs>\n                    <line x1=\"40\" y1=\"90\" x2=\"300\" y2=\"90\" stroke=\"#334155\" stroke-width=\"6\" stroke-linecap=\"round\"/>\n                    <polygon points=\"170,94 156,122 184,122\" fill=\"#0f172a\"/>\n                    <line x1=\"65\" y1=\"35\" x2=\"65\" y2=\"85\" stroke=\"#059669\" stroke-width=\"3\" marker-end=\"url(#arr-emerald)\"/>\n                    <text x=\"65\" y=\"25\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#059669\">F₁ = 200 N</text>\n                    <text x=\"115\" y=\"108\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#475569\">r₁ = 3 m</text>\n                    <line x1=\"225\" y1=\"35\" x2=\"225\" y2=\"85\" stroke=\"#e11d48\" stroke-width=\"3\" marker-end=\"url(#arr-rose)\"/>\n                    <text x=\"235\" y=\"25\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#e11d48\">F₂ = 400 N</text>\n                    <text x=\"200\" y=\"108\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#475569\">1.5 m</text>\n                </svg>",
        "question": "في الشكل المجاور، تؤثر قوة $F_1 = 200\\text{ N}$ على بُعد $3\\text{ m}$ يسار محور الدوران، وقوة $F_2 = 400\\text{ N}$ على بُعد $1.5\\text{ m}$ يمين المحور. ما مقدار العزم المحصّل $\\tau_{\\text{net}}$؟",
        "options": [
          "$+600\\text{ N}\\cdot\\text{m}$",
          "$-600\\text{ N}\\cdot\\text{m}$",
          "$0\\text{ N}\\cdot\\text{m}$ (في حالة اتزان)",
          "$+1200\\text{ N}\\cdot\\text{m}$"
        ],
        "answer": 2,
        "explanation": "$F_1$ تدير الجسم عكس عقارب الساعة ($\\tau_1 = +200 \\times 3 = +600\\text{ N}\\cdot\\text{m}$)، و $F_2$ تديره مع عقارب الساعة ($\\tau_2 = -400 \\times 1.5 = -600\\text{ N}\\cdot\\text{m}$)، إذن $\\tau_{\\text{net}} = 0$."
      },
      {
        "topic": "حساب العزم بوجود زاوية",
        "svg": "<svg viewBox=\"0 0 340 175\" class=\"w-full max-w-md mx-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm\" xmlns=\"http://www.w3.org/2000/svg\" dir=\"ltr\"><defs><marker id=\"arr-emerald\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#059669\"/></marker><marker id=\"arr-rose\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#e11d48\"/></marker><marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker><marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#d97706\"/></marker><marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#334155\"/></marker></defs>\n                    <circle cx=\"65\" cy=\"115\" r=\"8\" fill=\"#0f172a\"/>\n                    <line x1=\"65\" y1=\"115\" x2=\"265\" y2=\"115\" stroke=\"#334155\" stroke-width=\"6\" stroke-linecap=\"round\"/>\n                    <text x=\"165\" y=\"138\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#475569\">L = 2 m</text>\n                    <line x1=\"265\" y1=\"115\" x2=\"310\" y2=\"38\" stroke=\"#059669\" stroke-width=\"3\" marker-end=\"url(#arr-emerald)\"/>\n                    <line x1=\"265\" y1=\"115\" x2=\"320\" y2=\"115\" stroke=\"#94a3b8\" stroke-width=\"1.5\" stroke-dasharray=\"4 3\"/>\n                    <text x=\"275\" y=\"42\" font-size=\"13\" font-weight=\"bold\" fill=\"#059669\">F = 50 N</text>\n                    <text x=\"290\" y=\"106\" font-size=\"12\" font-weight=\"bold\" fill=\"#d97706\">30°</text>\n                </svg>",
        "question": "في الشكل المجاور، تؤثر قوة مقدارها $50\\text{ N}$ عند طرف ذراع طوله $L = 2\\text{ m}$ بزاوية $30^\\circ$ مع الذراع (علماً أن $\\sin 30^\\circ = 0.5$). ما مقدار العزم الناتج؟",
        "options": [
          "$100\\text{ N}\\cdot\\text{m}$",
          "$50\\text{ N}\\cdot\\text{m}$",
          "$86.6\\text{ N}\\cdot\\text{m}$",
          "$25\\text{ N}\\cdot\\text{m}$"
        ],
        "answer": 1,
        "explanation": "نطبق قانون العزم: $\\tau = FL\\sin\\theta = 50 \\times 2 \\times 0.5 = 50\\text{ N}\\cdot\\text{m}$."
      },
      {
        "topic": "إشارة العزم واتجاه الدوران",
        "question": "وفق الاصطلاح القياسي في الفيزياء، يكون العزم **موجباً** عندما يُحدث دوراناً:",
        "options": [
          "مع اتجاه عقارب الساعة",
          "عكس اتجاه عقارب الساعة",
          "بزاوية موازية للذراع ($\\theta = 0^\\circ$)",
          "عند محور الدوران تماماً"
        ],
        "answer": 1,
        "explanation": "العزم الذي يدير الجسم عكس عقارب الساعة يُعدّ موجباً ($+$)، والعزم الذي يديره مع عقارب الساعة يُعدّ سالباً ($-$)."
      },
      {
        "topic": "أين يسهل فتح الباب؟",
        "question": "لفتح باب ثقيل بأقل قوة ممكنة، أين يجب دفع الباب وبأي زاوية؟",
        "options": [
          "قرب المفصلات وبزاوية عمودية $90^\\circ$",
          "عند الطرف البعيد عن المفصلات وبزاوية عمودية $90^\\circ$",
          "عند منتصف الباب وبزاوية $30^\\circ$",
          "بموازاة سطح الباب نحو المفصلات"
        ],
        "answer": 1,
        "explanation": "للحصول على أكبر عزم بأقل قوة نُعظّم كلاً من ذراع القوة $L$ و $\\sin\\theta$ (حيث $\\sin 90^\\circ = 1$)."
      },
      {
        "topic": "القوة الموازية للذراع",
        "question": "إذا أثّرت قوة مقدارها $120\\text{ N}$ على طرف قضيب طوله $3\\text{ m}$ باتجاه **موازٍ تماماً** للقضيب ($\\theta = 0^\\circ$ أو $180^\\circ$)، فما مقدار العزم الناتج؟",
        "options": [
          "$360\\text{ N}\\cdot\\text{m}$",
          "$40\\text{ N}\\cdot\\text{m}$",
          "$0\\text{ N}\\cdot\\text{m}$",
          "$120\\text{ N}\\cdot\\text{m}$"
        ],
        "answer": 2,
        "explanation": "خط عمل القوة يمر بمحور الدوران ($\\sin 0^\\circ = 0$)، لذا لا تُحدث القوة أي دوران والعزم يساوي صفراً."
      }
    ]
  },
  {
    "id": "work_energy_power",
    "order": 12,
    "badge": "الدرس 12 • فيزياء ⚡",
    "title": "الشغل والطاقة والقدرة",
    "subtitle": "الشغل بقوة ثابتة ومتغيرة (المساحة تحت المنحنى)، نظرية الشغل-الطاقة، والقدرة.",
    "questions": [
      {
        "topic": "الشغل الناتج عن قوة عمودية على الإزاحة",
        "question": "عندما تكون القوة المؤثرة على جسم متحرك **عمودية** تماماً على اتجاه إزاحته ($\\theta = 90^\\circ$)، فإن الشغل الذي تبذله هذه القوة يساوي:",
        "options": [
          "$Fd$",
          "$-Fd$",
          "$0\\text{ J}$",
          "$\\frac{1}{2}Fd$"
        ],
        "answer": 2,
        "explanation": "من قانون الشغل $W = Fd\\cos\\theta$، وبما أن $\\cos 90^\\circ = 0$ فإن القوة العمودية لا تبذل أي شغل (مثل القوة المركزية)."
      },
      {
        "topic": "الشغل من المساحة تحت منحنى القوة-الإزاحة",
        "svg": "<svg viewBox=\"0 0 340 190\" class=\"w-full max-w-md mx-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm\" xmlns=\"http://www.w3.org/2000/svg\" dir=\"ltr\"><defs><marker id=\"arr-emerald\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#059669\"/></marker><marker id=\"arr-rose\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#e11d48\"/></marker><marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker><marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#d97706\"/></marker><marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#334155\"/></marker></defs>\n                    <line x1=\"50\" y1=\"155\" x2=\"310\" y2=\"155\" stroke=\"#334155\" stroke-width=\"2.5\" marker-end=\"url(#arr-slate)\"/>\n                    <line x1=\"50\" y1=\"155\" x2=\"50\" y2=\"20\" stroke=\"#334155\" stroke-width=\"2.5\" marker-end=\"url(#arr-slate)\"/>\n                    <text x=\"302\" y=\"175\" font-size=\"12\" font-weight=\"bold\" fill=\"#334155\">d (m)</text>\n                    <text x=\"20\" y=\"30\" font-size=\"12\" font-weight=\"bold\" fill=\"#334155\">F (N)</text>\n                    <polygon points=\"50,155 50,95 250,35 250,155\" fill=\"#d1fae5\" stroke=\"#059669\" stroke-width=\"3\"/>\n                    <text x=\"34\" y=\"99\" text-anchor=\"end\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">40</text>\n                    <text x=\"34\" y=\"40\" text-anchor=\"end\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">80</text>\n                    <text x=\"250\" y=\"173\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">10</text>\n                    <text x=\"50\" y=\"173\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#0f172a\">0</text>\n                </svg>",
        "question": "يمثّل الرسم البياني المجاور قوة متغيرة تزداد بمعدل ثابت من $40\\text{ N}$ إلى $80\\text{ N}$ خلال إزاحة مقدارها $10\\text{ m}$. ما مقدار الشغل الكلي المبذول؟",
        "options": [
          "$400\\text{ J}$",
          "$600\\text{ J}$",
          "$800\\text{ J}$",
          "$1200\\text{ J}$"
        ],
        "answer": 1,
        "explanation": "الشغل يساوي المساحة تحت منحنى ($F-d$) وهي مساحة شبه المنحرف: $W = \\frac{F_1 + F_2}{2} \\times d = \\frac{40 + 80}{2} \\times 10 = 60 \\times 10 = 600\\text{ J}$."
      },
      {
        "topic": "تناسب الطاقة الحركية مع الكتلة والسرعة",
        "question": "إذا زادت كتلة جسم إلى **ثلاثة أضعاف** ($3m$) وتضاعفت سرعته إلى **المثلين** ($2v$)، فبكم مرة تزداد طاقته الحركية $KE$؟",
        "options": [
          "$6$ مرات",
          "$12$ مرة",
          "$18$ مرة",
          "$36$ مرة"
        ],
        "answer": 1,
        "explanation": "من $KE = \\frac{1}{2}mv^2$، نضرب عامل الكتلة في مربع عامل السرعة: $3 \\times 2^2 = 3 \\times 4 = 12$ مرة."
      },
      {
        "topic": "نظرية الشغل والطاقة الحركية",
        "svg": "<svg viewBox=\"0 0 340 155\" class=\"w-full max-w-md mx-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm\" xmlns=\"http://www.w3.org/2000/svg\" dir=\"ltr\"><defs><marker id=\"arr-emerald\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#059669\"/></marker><marker id=\"arr-rose\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#e11d48\"/></marker><marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker><marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#d97706\"/></marker><marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#334155\"/></marker></defs>\n                    <line x1=\"20\" y1=\"115\" x2=\"320\" y2=\"115\" stroke=\"#334155\" stroke-width=\"3\"/>\n                    <rect x=\"65\" y=\"60\" width=\"75\" height=\"55\" rx=\"8\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"2.5\"/>\n                    <text x=\"102\" y=\"92\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#0f172a\">4 kg</text>\n                    <line x1=\"140\" y1=\"88\" x2=\"225\" y2=\"88\" stroke=\"#059669\" stroke-width=\"3\" marker-end=\"url(#arr-emerald)\"/>\n                    <text x=\"182\" y=\"77\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#059669\">F = 20 N</text>\n                    <text x=\"195\" y=\"138\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#475569\">d = 10 m (سطح أملس، v_i = 0)</text>\n                </svg>",
        "question": "في الشكل المجاور، أثّرت قوة أفقية $20\\text{ N}$ على صندوق ساكن كتلته $4\\text{ kg}$ لمسافة $10\\text{ m}$ على سطح أملس. ما السرعة النهائية للصندوق؟",
        "options": [
          "$5\\text{ m/s}$",
          "$10\\text{ m/s}$",
          "$20\\text{ m/s}$",
          "$100\\text{ m/s}$"
        ],
        "answer": 1,
        "explanation": "الشغل الكلي $W = Fd = 20 \\times 10 = 200\\text{ J}$. وبحسب نظرية الشغل-الطاقة: $W = \\frac{1}{2}mv_f^2 \\Rightarrow 200 = 2v_f^2 \\Rightarrow v_f^2 = 100 \\Rightarrow v_f = 10\\text{ m/s}$."
      },
      {
        "topic": "القدرة الميكانيكية",
        "question": "يرفع عامل صندوقاً وزنه $200\\text{ N}$ مسافة رأسية $3\\text{ m}$ خلال $4\\text{ s}$. ما مقدار القدرة التي يبذلها العامل؟",
        "options": [
          "$600\\text{ W}$",
          "$150\\text{ W}$",
          "$2400\\text{ W}$",
          "$50\\text{ W}$"
        ],
        "answer": 1,
        "explanation": "الشغل $W = Fd = 200 \\times 3 = 600\\text{ J}$، والقدرة $P = \\frac{W}{t} = \\frac{600}{4} = 150\\text{ W}$."
      }
    ]
  },
  {
    "id": "conservative_forces",
    "order": 13,
    "badge": "الدرس 13 • فيزياء ⚡",
    "title": "القوى المحافظة وحفظ الطاقة الميكانيكية",
    "subtitle": "التمييز بين القوى المحافظة وغير المحافظة، استقلالية المسار، وحفظ الطاقة الميكانيكية.",
    "questions": [
      {
        "topic": "تصنيف القوى المحافظة وغير المحافظة",
        "question": "أي القوى التالية تُعدّ **قوة محافظة** (Conservative Force)؟",
        "options": [
          "قوة الاحتكاك الحركي",
          "قوة الشد في حبل",
          "قوة الجاذبية الأرضية",
          "مقاومة الهواء"
        ],
        "answer": 2,
        "explanation": "القوى المحافظة (التي لها طاقة وضع ولا يعتمد شغلها على المسار) تشمل الجاذبية والقوة المرنة للنابض والقوة الكهربائية؛ أما الاحتكاك والشد ومقاومة الهواء فقوى غير محافظة."
      },
      {
        "topic": "استقلالية الشغل عن المسار",
        "svg": "<svg viewBox=\"0 0 340 190\" class=\"w-full max-w-md mx-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm\" xmlns=\"http://www.w3.org/2000/svg\" dir=\"ltr\"><defs><marker id=\"arr-emerald\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#059669\"/></marker><marker id=\"arr-rose\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#e11d48\"/></marker><marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker><marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#d97706\"/></marker><marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#334155\"/></marker></defs>\n                    <circle cx=\"65\" cy=\"45\" r=\"9\" fill=\"#059669\"/>\n                    <text x=\"45\" y=\"49\" font-size=\"13\" font-weight=\"bold\" fill=\"#059669\">A</text>\n                    <circle cx=\"275\" cy=\"150\" r=\"9\" fill=\"#e11d48\"/>\n                    <text x=\"292\" y=\"155\" font-size=\"13\" font-weight=\"bold\" fill=\"#e11d48\">B</text>\n                    <line x1=\"74\" y1=\"50\" x2=\"266\" y2=\"145\" stroke=\"#2563eb\" stroke-width=\"3\"/>\n                    <text x=\"155\" y=\"84\" font-size=\"12\" font-weight=\"bold\" fill=\"#2563eb\">المسار 1 (مباشر)</text>\n                    <path d=\"M 65 54 C 55 155, 190 185, 266 153\" fill=\"none\" stroke=\"#d97706\" stroke-width=\"3\" stroke-dasharray=\"6 4\"/>\n                    <text x=\"135\" y=\"166\" font-size=\"12\" font-weight=\"bold\" fill=\"#d97706\">المسار 2 (منحنٍ أطول)</text>\n                </svg>",
        "question": "في الشكل المجاور، ينتقل جسم من النقطة $A$ إلى النقطة $B$ عبر مسارين مختلفين. إذا كان شغل **الجاذبية** عبر المسار (1) يساوي $1000\\text{ J}$، فكم يساوي شغل الجاذبية عبر المسار (2)؟",
        "options": [
          "أكبر من $1000\\text{ J}$ لأن المسار (2) أطول",
          "أقل من $1000\\text{ J}$",
          "يساوي $1000\\text{ J}$ تماماً",
          "يساوي صفراً"
        ],
        "answer": 2,
        "explanation": "لأن الجاذبية قوة محافظة، فإن شغلها لا يعتمد على المسار بل على فرق الارتفاع بين نقطتي البداية والنهاية فقط، لذا يساوي $1000\\text{ J}$ في كلا المسارين."
      },
      {
        "topic": "شغل القوى غير المحافظة والطاقة الميكانيكية",
        "question": "ماذا يساوي شغل القوى **غير المحافظة** ($W_{nc}$) المؤثرة على جسم ما؟",
        "options": [
          "التغير في طاقة الوضع فقط ($\\Delta PE$)",
          "التغير في الطاقة الميكانيكية الكلية ($\\Delta ME = \\Delta KE + \\Delta PE$)",
          "يساوي صفراً دائماً",
          "سالب التغير في الطاقة الحركية ($-\\Delta KE$)"
        ],
        "answer": 1,
        "explanation": "شغل القوى غير المحافظة يغيّر الطاقة الميكانيكية الكلية للنظام: $W_{nc} = \\Delta ME = \\Delta KE + \\Delta PE$. وعندما $W_{nc} = 0$ تكون الطاقة الميكانيكية محفوظة."
      },
      {
        "topic": "حفظ الطاقة الميكانيكية أثناء السقوط",
        "svg": "<svg viewBox=\"0 0 320 195\" class=\"w-full max-w-md mx-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm\" xmlns=\"http://www.w3.org/2000/svg\" dir=\"ltr\"><defs><marker id=\"arr-emerald\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#059669\"/></marker><marker id=\"arr-rose\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#e11d48\"/></marker><marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker><marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#d97706\"/></marker><marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#334155\"/></marker></defs>\n                    <line x1=\"30\" y1=\"175\" x2=\"290\" y2=\"175\" stroke=\"#334155\" stroke-width=\"3\"/>\n                    <circle cx=\"150\" cy=\"35\" r=\"10\" fill=\"#059669\"/>\n                    <text x=\"172\" y=\"38\" font-size=\"12\" font-weight=\"bold\" fill=\"#059669\">A: h = 100 m (v = 0)</text>\n                    <line x1=\"150\" y1=\"48\" x2=\"150\" y2=\"112\" stroke=\"#94a3b8\" stroke-width=\"2\" stroke-dasharray=\"4 3\" marker-end=\"url(#arr-slate)\"/>\n                    <circle cx=\"150\" cy=\"125\" r=\"10\" fill=\"#2563eb\"/>\n                    <text x=\"172\" y=\"129\" font-size=\"12\" font-weight=\"bold\" fill=\"#2563eb\">B: h = 30 m (KE = ?)</text>\n                    <text x=\"72\" y=\"105\" font-size=\"12\" font-weight=\"bold\" fill=\"#475569\">m = 10 kg</text>\n                </svg>",
        "question": "في الشكل المجاور، سقطت كرة كتلتها $10\\text{ kg}$ من السكون من ارتفاع $100\\text{ m}$ (بإهمال مقاومة الهواء، واعتبر $g = 10\\text{ m/s}^2$). ما طاقتها الحركية $KE$ عندما تصل إلى ارتفاع $30\\text{ m}$؟",
        "options": [
          "$3000\\text{ J}$",
          "$7000\\text{ J}$",
          "$10000\\text{ J}$",
          "$5000\\text{ J}$"
        ],
        "answer": 1,
        "explanation": "الطاقة الميكانيكية الكلية عند $A$ هي $ME = mgh_A = 10 \\times 10 \\times 100 = 10000\\text{ J}$. وعند $B$ تصبح طاقة الوضع $PE_B = 10 \\times 10 \\times 30 = 3000\\text{ J}$، إذن $KE_B = 10000 - 3000 = 7000\\text{ J}$."
      },
      {
        "topic": "تأثير الاحتكاك على المسار الأطول",
        "question": "إذا انزلق صندوق بين نقطتين $A$ و $B$ على سطح خشن عبر مسار مستقيم قصير ومسار منحنٍ طويل، فأين يكون مقدار الشغل الضائع بسبب الاحتكاك أكبر؟",
        "options": [
          "في المسار المستقيم القصير",
          "في المسار المنحني الطويل",
          "متساوٍ في كلا المسارين",
          "يساوي صفراً في المسار المنحني"
        ],
        "answer": 1,
        "explanation": "الاحتكاك قوة غير محافظة يعتمد شغلها على طول المسار ($W_f = -f_k d$)، فكلما طال المسار زادت الطاقة الميكانيكية المفقودة."
      }
    ]
  },
  {
    "id": "mechanical_advantage",
    "order": 14,
    "badge": "الدرس 14 • فيزياء ⚡",
    "title": "الفائدة الميكانيكية والآلات البسيطة",
    "subtitle": "حساب الفائدة الميكانيكية للرافعة والسطح المائل، ومقارنة الشغل والقدرة في الآلات البسيطة.",
    "questions": [
      {
        "topic": "الفائدة الميكانيكية للرافعة (العتلة)",
        "svg": "<svg viewBox=\"0 0 340 175\" class=\"w-full max-w-md mx-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm\" xmlns=\"http://www.w3.org/2000/svg\" dir=\"ltr\"><defs><marker id=\"arr-emerald\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#059669\"/></marker><marker id=\"arr-rose\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#e11d48\"/></marker><marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker><marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#d97706\"/></marker><marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#334155\"/></marker></defs>\n                    <line x1=\"35\" y1=\"95\" x2=\"305\" y2=\"95\" stroke=\"#334155\" stroke-width=\"6\" stroke-linecap=\"round\"/>\n                    <polygon points=\"240,99 226,128 254,128\" fill=\"#0f172a\"/>\n                    <line x1=\"50\" y1=\"40\" x2=\"50\" y2=\"88\" stroke=\"#059669\" stroke-width=\"3\" marker-end=\"url(#arr-emerald)\"/>\n                    <text x=\"58\" y=\"32\" font-size=\"12\" font-weight=\"bold\" fill=\"#059669\">F_in = 100 N</text>\n                    <text x=\"145\" y=\"114\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#475569\">L_in = 8 m</text>\n                    <line x1=\"295\" y1=\"90\" x2=\"295\" y2=\"35\" stroke=\"#e11d48\" stroke-width=\"3\" marker-end=\"url(#arr-rose)\"/>\n                    <text x=\"278\" y=\"28\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#e11d48\">F_out = ?</text>\n                    <text x=\"275\" y=\"114\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#475569\">2 m</text>\n                </svg>",
        "question": "في الرافعة المثالية الموضحة بالشكل، إذا كانت القوة المسلطة $F_{\\text{in}} = 100\\text{ N}$ وذراعها $8\\text{ m}$، وذراع المقاومة $2\\text{ m}$، فما مقدار القوة الناتجة $F_{\\text{out}}$؟",
        "options": [
          "$25\\text{ N}$",
          "$200\\text{ N}$",
          "$400\\text{ N}$",
          "$800\\text{ N}$"
        ],
        "answer": 2,
        "explanation": "بتساوي العزوم: $F_{\\text{in}} L_{\\text{in}} = F_{\\text{out}} L_{\\text{out}} \\Rightarrow 100 \\times 8 = F_{\\text{out}} \\times 2 \\Rightarrow F_{\\text{out}} = 400\\text{ N}$ (الفائدة الميكانيكية = 4)."
      },
      {
        "topic": "حساب القوة المسلطة من الفائدة الميكانيكية",
        "question": "رافعة فائدتها الميكانيكية $MA = 6$ تُستخدم لرفع جسم يحتاج قوة ناتجة $F_{\\text{out}} = 240\\text{ N}$. ما مقدار القوة المسلطة $F_{\\text{in}}$ اللازمة؟",
        "options": [
          "$40\\text{ N}$",
          "$1440\\text{ N}$",
          "$60\\text{ N}$",
          "$24\\text{ N}$"
        ],
        "answer": 0,
        "explanation": "من تعريف الفائدة الميكانيكية $MA = \\frac{F_{\\text{out}}}{F_{\\text{in}}} \\Rightarrow 6 = \\frac{240}{F_{\\text{in}}} \\Rightarrow F_{\\text{in}} = 40\\text{ N}$."
      },
      {
        "topic": "الفائدة الميكانيكية للسطح المائل (المنحدر)",
        "svg": "<svg viewBox=\"0 0 340 185\" class=\"w-full max-w-md mx-auto rounded-2xl border border-slate-200 bg-white p-2 shadow-sm\" xmlns=\"http://www.w3.org/2000/svg\" dir=\"ltr\"><defs><marker id=\"arr-emerald\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#059669\"/></marker><marker id=\"arr-rose\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#e11d48\"/></marker><marker id=\"arr-blue\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#2563eb\"/></marker><marker id=\"arr-amber\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#d97706\"/></marker><marker id=\"arr-slate\" viewBox=\"0 0 10 10\" refX=\"8\" refY=\"5\" markerWidth=\"6\" markerHeight=\"6\" orient=\"auto-start-reverse\"><path d=\"M 0 1 L 10 5 L 0 9 z\" fill=\"#334155\"/></marker></defs>\n                    <polygon points=\"40,155 290,155 290,85\" fill=\"#e0f2fe\" stroke=\"#0284c7\" stroke-width=\"3\"/>\n                    <text x=\"155\" y=\"108\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#059669\" transform=\"rotate(-15 155 108)\">L = 10 m</text>\n                    <text x=\"312\" y=\"125\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"bold\" fill=\"#e11d48\">h = 2 m</text>\n                    <rect x=\"70\" y=\"118\" width=\"38\" height=\"24\" rx=\"4\" fill=\"#fef3c7\" stroke=\"#d97706\" stroke-width=\"2\" transform=\"rotate(-15 89 130)\"/>\n                    <text x=\"165\" y=\"175\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"bold\" fill=\"#475569\">صندوق وزنه 100 N (بدون احتكاك)</text>\n                </svg>",
        "question": "في الشكل المجاور، يُستخدم سطح مائل أملس طوله $L = 10\\text{ m}$ وارتفاعه $h = 2\\text{ m}$ لرفع صندوق وزنه $100\\text{ N}$. ما مقدار القوة اللازمة لدفعه على طول المنحدر؟",
        "options": [
          "$50\\text{ N}$",
          "$20\\text{ N}$",
          "$100\\text{ N}$",
          "$500\\text{ N}$"
        ],
        "answer": 1,
        "explanation": "الفائدة الميكانيكية للمنحدر $MA = \\frac{L}{h} = \\frac{10}{2} = 5$، لذا تقل القوة اللازمة بمقدار 5 مرات: $F = \\frac{100}{5} = 20\\text{ N}$."
      },
      {
        "topic": "حفظ الشغل في الآلات البسيطة",
        "question": "عند رفع صندوق إلى ارتفاع $2\\text{ m}$ مرة رأسياً للأعلى ومرة عبر سطح مائل أملس طوله $10\\text{ m}$، أي العبارات التالية صحيحة؟",
        "options": [
          "الشغل المبذول على السطح المائل أقل بمقدار 5 مرات",
          "الشغل المبذول متساوٍ في الحالتين، لكن القوة على السطح المائل أقل لمسافة أطول",
          "القوة اللازمة متساوية في الحالتين",
          "الشغل المبذول عند الرفع الرأسي أقل"
        ],
        "answer": 1,
        "explanation": "الآلة البسيطة المثالية لا تقلّل الشغل الكلي ($W = Fd = mgh$)، وإنما تسهل المهمة بتقليل القوة مقابل زيادة المسافة."
      },
      {
        "topic": "المقارنة بين الشغل والقدرة",
        "question": "رفع شخصان متماثلان صندوقين متطابقين إلى نفس الارتفاع، فأنجز الشخص (أ) المهمة في $2\\text{ s}$ بينما أنجزها الشخص (ب) في $10\\text{ s}$. أي العبارات التالية صحيحة؟",
        "options": [
          "الشخص (أ) بذل شغلاً أكبر وقدرة أكبر",
          "الشخصان بذلا نفس الشغل، لكن قدرة الشخص (أ) تساوي 5 أضعاف قدرة الشخص (ب)",
          "الشخص (ب) بذل قدرة أكبر لأنه استغرق وقتاً أطول",
          "الشخصان بذلا نفس الشغل ونفس القدرة"
        ],
        "answer": 1,
        "explanation": "بما أن الوزن والارتفاع متطابقان فالشغل متساوٍ ($W = mgh$)، أما القدرة $P = \\frac{W}{t}$ فتتناسب عكسياً مع الزمن، لذا قدرة (أ) أكبر بـ $\\frac{10}{2} = 5$ أضعاف."
      }
    ]
  }
];
