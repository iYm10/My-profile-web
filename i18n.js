'use strict';
// Visible copy is translated as text, never as executable HTML.
const arabicCopy = {
  '8 projects':'٨ مشاريع', 'NLP':'معالجة اللغة الطبيعية',
  '08 / ARABIC NATURAL LANGUAGE PROCESSING':'٠٨ / معالجة اللغة العربية',
  'Sarcasm + Sentiment':'السخرية والمشاعر', 'Arabic NLP':'معالجة اللغة العربية',
  'Exploring what Arabic words really mean: comparing a TF-IDF baseline, sentiment-only MARBERT, and a joint sarcasm-and-sentiment model.':'استكشاف المعنى وراء الكلمات العربية بمقارنة نموذج TF-IDF مرجعي، ونموذج MARBERT للمشاعر، ونموذج مشترك للسخرية والمشاعر.',
  'Sentiment-only macro-F1':'متوسط F1 لنموذج المشاعر المستقل',
  'Joint-model sarcasm F1':'درجة F1 للسخرية في النموذج المشترك',
  'Evaluated on ArSarcasm-v2 with reproducible experiments and dialect-level analysis. The interactive app supports single-text and batch analysis, model comparisons, and CSV export.':'تقييم على بيانات ArSarcasm-v2 بتجارب قابلة لإعادة الإنتاج وتحليل حسب اللهجات. يتيح التطبيق التفاعلي تحليل نص واحد أو مجموعة نصوص، ومقارنة النماذج، وتصدير النتائج بصيغة CSV.',
  'The joint model reached 65.57% sentiment macro-F1, slightly below the sentiment-only model. This single-seed experiment does not demonstrate a sentiment improvement from joint supervision.':'حقق النموذج المشترك متوسط F1 للمشاعر قدره 65.57%، أقل قليلًا من نموذج المشاعر المستقل. لا تثبت هذه التجربة، التي استخدمت بذرة عشوائية واحدة، تحسّن تحليل المشاعر بالتدريب المشترك.',
  'Explore repository ↗':'استكشف المستودع ↗', 'Try Maqsad live':'جرّب مقصد مباشرة',
  'Skip to content':'انتقل إلى المحتوى',
  'Yahya Majrashi':'يحيى مجرشي',
  'Yahya Majrashi home':'الصفحة الرئيسية ليحيى مجرشي',
  'AI ENGINEER':'مهندس ذكاء اصطناعي',
  'Selected work':'أعمالي', 'About me':'نبذة عني', 'Journey':'رحلتي', 'Contact ↗':'تواصل معي ↗',
  'Main navigation':'التنقل الرئيسي', 'Open navigation':'فتح القائمة', 'Close navigation':'إغلاق القائمة',
  'Switch to dark theme':'تفعيل المظهر الداكن', 'Switch to light theme':'تفعيل المظهر الفاتح',
  'RIYADH, SAUDI ARABIA':'الرياض، المملكة العربية السعودية', 'APPLIED AI':'الذكاء الاصطناعي التطبيقي',
  'Engineering AI.':'أهندس الذكاء.', 'Creating impact.':'وأصنع الأثر.',
  'Areas of focus':'مجالات اهتمامي', 'APPLIED INTELLIGENCE':'ذكاء يصنع فرقًا', 'NLP & AI security':'معالجة اللغة وأمن الذكاء الاصطناعي', 'Data-driven products':'منتجات مبنية على البيانات',
  'Find a project…':'ابحث عن مشروع…', 'Search projects':'البحث في المشاريع',
  'No matching projects. Try another search or select All work.':'لا توجد مشاريع مطابقة. جرّب بحثًا آخر أو اختر جميع الأعمال.',
  '0 projects':'لا توجد مشاريع', '3 projects':'٣ مشاريع', '5 projects':'٥ مشاريع', '6 projects':'٦ مشاريع',
  "I'm Yahya — an AI engineer turning complex data into":'أنا يحيى، مهندس ذكاء اصطناعي أحوّل البيانات المعقّدة إلى',
  'useful, human-centered tools.':'أدوات نافعة تُصمَّم للإنسان.',
  'From a plant diagnosis in your pocket to a Transformer in your browser. I build at the intersection of machine learning, software, and real-world problems.':'من تصنيف أمراض النباتات بنموذج خفيف إلى تشغيل نماذج المحوّلات في المتصفح؛ أبني حلولًا تجمع تعلّم الآلة وهندسة البرمجيات لمعالجة مشكلات واقعية.',
  'Explore my work':'استكشف أعمالي', 'Read my CV':'اطّلع على سيرتي',
  'Currently learning & building at':'أتعلّم وأطوّر حاليًا في', 'Tuwaiq Academy':'أكاديمية طويق',
  'THE ENGINEERING MINDSET':'من الفكرة إلى التطبيق',
  'Interactive illustration of an AI pipeline':'رسم تفاعلي لمراحل تطوير حلول الذكاء الاصطناعي',
  'Explore my process':'استكشف منهجي في العمل',
  '01 Understand':'٠١ أفهم', '02 Engineer':'٠٢ أطوّر', '03 Deliver':'٠٣ أقدّم',
  'DATA':'البيانات', 'MODELS':'النماذج', 'IMPACT':'الأثر',
  'Start with the problem. Explore the data, question assumptions, and find the signal.':'أبدأ بفهم المشكلة: أستكشف البيانات، وأراجع الافتراضات، وأبحث عمّا يستحق البناء عليه.',
  'Experiment thoughtfully. Build models, evaluate trade-offs, and keep the solution efficient.':'أجرّب بوعي: أبني النماذج، وأوازن بين الخيارات، وأحرص على كفاءة الحل.',
  'Make it useful. Turn the model into a tool, explain its limits, and make it accessible.':'أجعل الحل مفيدًا: أحوّل النموذج إلى أداة قابلة للاستخدام، وأوضّح حدودها، وأسهّل الوصول إليها.',
  'CGPA · First Class Honor':'المعدل التراكمي · مرتبة الشرف الأولى',
  '1st':'الأول', 'IT Department Honor List':'في قائمة الشرف بقسم تقنية المعلومات',
  'Community volunteering':'ساعة في خدمة المجتمع', 'CURIOUS BY NATURE.':'فضول يقود التعلّم.',
  'AN ENGINEER BY PRACTICE.':'وهندسة تصنع الأثر.',
  '01 / SELECTED WORK':'٠١ / أعمال مختارة', 'Built to solve.':'حلول لمشكلات واقعية.', 'Designed to matter.':'وتفاصيل تصنع الفارق.',
  "A closer look at what I build — and the decisions behind it. Coursework, individual projects, and collaborative work.":'نظرة أقرب إلى مشاريعي والقرارات التي شكّلتها؛ بين أعمال فردية، ومشاريع جماعية، وتطبيقات دراسية.',
  'Filter projects':'تصفية المشاريع', 'All work':'جميع الأعمال', 'Computer vision':'الرؤية الحاسوبية',
  'AI & security':'الذكاء الاصطناعي والأمن', 'Data & platforms':'البيانات والمنصات',
  '7 projects':'٧ مشاريع', '4 projects':'٤ مشاريع', '2 projects':'مشروعان', '1 project':'مشروع واحد',
  '01 / COMPUTER VISION':'٠١ / الرؤية الحاسوبية', 'INDIVIDUAL PROJECT':'مشروع فردي',
  'Plant disease classification, made lightweight. An offline-capable model paired with a bilingual Streamlit app.':'تصنيف أمراض النباتات بنموذج خفيف يعمل دون اتصال، مع تطبيق Streamlit يدعم لغتين.',
  'PlantVillage accuracy':'الدقة على بيانات PlantVillage', 'Disease / healthy classes':'فئة للنباتات السليمة والمصابة',
  'Inside the project':'تفاصيل المشروع', 'Explore repository':'استكشف المستودع',
  'Compressed MobileNetV2 into a 2.6 MB TFLite model, with 0.947 macro-F1. Confidence-based abstention raises accuracy to 98.7% on the 92% of test photos answered.':'ضغطت نموذج MobileNetV2 إلى صيغة TFLite بحجم ٢٫٦ ميجابايت، محققًا macro-F1 بقيمة 0.947. وباستخدام الامتناع عن الإجابة عند انخفاض الثقة، بلغت الدقة 98.7% على 92% من صور الاختبار التي أجاب عنها النموذج.',
  'These results are measured on PlantVillage; they do not establish field performance on unseen growing conditions.':'قِيست هذه النتائج على بيانات PlantVillage، ولا تثبت الأداء الميداني في ظروف زراعية جديدة.',
  '02 / NATURAL LANGUAGE PROCESSING':'٠٢ / معالجة اللغات الطبيعية', 'local inference':'استدلال محلي',
  '13.5M parameters':'١٣٫٥ مليون مُعامِل', 'Browser-native ↗':'داخل المتصفح ↗',
  'NLP CAPSTONE PROJECT':'مشروع ختامي في معالجة اللغات الطبيعية',
  'A compact Transformer that detects prompt-injection and jailbreak attempts before text reaches an LLM.':'نموذج محوّل صغير يرصد محاولات حقن التعليمات وتجاوز القيود قبل وصول النص إلى النموذج اللغوي الكبير.',
  'Quantized ONNX model':'نموذج ONNX مكمّم', 'Local':'محلي', 'Browser inference':'استدلال داخل المتصفح',
  'AI security':'أمن الذكاء الاصطناعي', 'Explore capstone repository':'استكشف مستودع المشروع',
  'A 13.5M-parameter model with an interactive demo and architecture walkthrough. The quantized model runs locally in the browser, bringing NLP inference close to the user.':'نموذج يضم ١٣٫٥ مليون مُعامِل مع عرض تفاعلي وشرح للبنية. يعمل النموذج المكمّم محليًا في المتصفح، لتصبح معالجة اللغة أقرب إلى المستخدم.',
  'A detection model is one layer of defense; it does not guarantee that all malicious inputs are caught.':'نموذج الرصد طبقة دفاع إضافية، ولا يضمن اكتشاف كل المدخلات الضارة.',
  '03 / GPU-ACCELERATED ML':'٠٣ / تعلّم الآلة بتسريع المعالج الرسومي',
  'LR benchmark speedup':'تسريع اختبار الانحدار اللوجستي', 'Network intrusion detection':'كشف التسلل الشبكي',
  'TUWAIQ ACADEMY COURSEWORK':'مشروع دراسي في أكاديمية طويق',
  'GPU-accelerated intrusion detection across 1.37M+ network records in CIC-IDS2017.':'كشف التسلل باستخدام تسريع المعالج الرسومي على أكثر من ١٫٣٧ مليون سجل شبكي من بيانات CIC-IDS2017.',
  'Achieved 99.80% accuracy with cuML Random Forest on the project dataset. A separate Logistic Regression CPU-versus-GPU benchmark showed a 14.58× speedup.':'حقق نموذج الغابة العشوائية في cuML دقة 99.80% على بيانات المشروع. وأظهر اختبار منفصل للانحدار اللوجستي تسريعًا بمقدار 14.58 ضعفًا عند مقارنة المعالج الرسومي بالمركزي.',
  'The speedup belongs to the Logistic Regression benchmark, not the Random Forest result.':'نسبة التسريع تخص اختبار الانحدار اللوجستي، وليست نتيجة نموذج الغابة العشوائية.',
  '04 / SMART-CITY SYSTEMS':'٠٤ / أنظمة المدن الذكية',
  'Transport · Energy · Services · Waste':'النقل · الطاقة · الخدمات · النفايات', '4 domains ↗':'٤ مجالات ↗',
  'TEAM PROJECT':'مشروع جماعي',
  'Turning operational city data into forecasts, priorities, and recommended actions across four urban domains.':'تحويل بيانات تشغيل المدن إلى تنبؤات وأولويات وإجراءات مقترحة عبر أربعة مجالات حضرية.',
  'Machine learning':'تعلّم الآلة', 'Dashboards':'لوحات معلومات', 'Decision support':'دعم القرار',
  'My contribution':'مساهمتي في الفريق',
  "Collaborated on the modeling and dashboard work for the team's Smart City Quality of Life Framework. The platform connects transportation, energy, public services, and waste management.":'شاركت في تطوير النماذج ولوحات المعلومات ضمن مشروع الفريق لتحسين جودة الحياة في المدن الذكية. تربط المنصة النقل والطاقة والخدمات العامة وإدارة النفايات.',
  'Also explore my CityPulse-AI repository ↗':'استكشف أيضًا مستودع CityPulse-AI الخاص بي ↗',
  'Explore team repository':'استكشف مستودع الفريق',
  'URBAN ANALYTICS':'تحليلات حضرية',
  'Combining collision, weather, air-quality, and mobility data to explore urban risk prediction.':'دمج بيانات الحوادث والطقس وجودة الهواء والتنقّل لاستكشاف التنبؤ بالمخاطر الحضرية.',
  'Open data':'بيانات مفتوحة', 'EXPLORATORY DATA ANALYSIS':'تحليل استكشافي للبيانات',
  'A decade of Saudi tourism data, explored through visitor patterns, spending, and regional performance.':'استكشاف عقد من بيانات السياحة السعودية من خلال أنماط الزوار والإنفاق وأداء المناطق.',
  'GRADUATION PROJECT':'مشروع التخرج',
  'A comprehensive web platform to enhance the academic experience at Jazan University. Both project phases earned A+.':'منصة ويب شاملة لتحسين التجربة الأكاديمية في جامعة جازان. حصل المشروع على تقدير +A في مرحلتيه.',
  'Web development':'تطوير الويب', 'Academic platform':'منصة أكاديمية', 'Documented in my CV':'التفاصيل في سيرتي الذاتية',
  'Read CV for StuGuide details':'اطّلع على السيرة لتفاصيل مشروع StuGuide',
  'Always exploring the next useful idea.':'أبحث دائمًا عن الفكرة القادمة التي تستحق البناء.', 'More on GitHub ↗':'المزيد على GitHub ↗',
  '02 / THE PERSON BEHIND THE PROJECTS':'٠٢ / خلف هذه المشاريع',
  'Grounded in curiosity.':'شغف يبدأ بسؤال.', 'Driven by purpose.':'وطموح يسعى إلى أثر.',
  'BASED IN RIYADH, SAUDI ARABIA':'أقيم في الرياض، المملكة العربية السعودية',
  'Good engineering begins with a better question.':'الهندسة الجيدة تبدأ بسؤال أفضل.',
  "I'm an Information Technology graduate from Jazan University, now pursuing a Diploma in Data Science and Artificial Intelligence at Tuwaiq Academy. My interests connect applied machine learning, full-stack development, and cybersecurity.":'أنا خريج تقنية المعلومات من جامعة جازان، وأدرس حاليًا دبلوم علوم البيانات والذكاء الاصطناعي في أكاديمية طويق. تجمع اهتماماتي تعلّم الآلة التطبيقي وتطوير البرمجيات والأمن السيبراني.',
  'My path has taken me from troubleshooting hospital systems to building lightweight AI models. I enjoy the whole process: understanding data, experimenting with models, and making the result usable.':'بدأت رحلتي من معالجة أعطال أنظمة المستشفيات إلى تطوير نماذج ذكاء اصطناعي خفيفة. أستمتع بمراحل العمل كلها: فهم البيانات، وتجربة النماذج، وتحويل النتائج إلى أدوات قابلة للاستخدام.',
  "Beyond the code, I've contributed to university technology clubs, technical training, and community initiatives — including 140 hours of volunteer service.":'إلى جانب البرمجة، شاركت في الأندية التقنية الجامعية والتدريب والمبادرات المجتمعية، وأكملت ١٤٠ ساعة من العمل التطوعي.',
  'My working toolkit':'أدواتي وطريقتي في العمل', 'ANALYZE':'أحلّل', 'MODEL':'أبني النماذج', 'DELIVER':'أقدّم الحلول', 'COLLABORATE':'أتعاون',
  'Teamwork · Communication · Problem solving':'العمل الجماعي · التواصل · حل المشكلات',
  '03 / THE JOURNEY':'٠٣ / رحلتي', 'Learning with intent.':'تعلّم له غاية.', 'Building along the way.':'وتطبيق في كل خطوة.',
  'APR — DEC 2026':'أبريل — ديسمبر ٢٠٢٦', 'IN PROGRESS':'قيد الدراسة',
  'Data Science & Artificial Intelligence':'علوم البيانات والذكاء الاصطناعي', 'Tuwaiq Academy · Riyadh':'أكاديمية طويق · الرياض',
  'Diploma focused on applied data science and AI. Expected completion: December 31, 2026.':'دبلوم يركّز على التطبيقات العملية لعلوم البيانات والذكاء الاصطناعي. الإكمال المتوقع: ٣١ ديسمبر ٢٠٢٦.',
  'BSc in Information Technology':'بكالوريوس تقنية المعلومات', 'Jazan University':'جامعة جازان',
  '4.84/5.00 CGPA. First Class Honor and 1st Rank on the IT Department Honor List. StuGuide graduation project: A+ in both phases.':'معدل تراكمي ٤٫٨٤ من ٥، مع مرتبة الشرف الأولى والمركز الأول في قائمة الشرف بقسم تقنية المعلومات. مشروع التخرج StuGuide: تقدير +A في المرحلتين.',
  'JUN — JUL 2024':'يونيو — يوليو ٢٠٢٤', 'IT Trainee':'متدرّب تقنية معلومات', 'Al Hurrath General Hospital':'مستشفى الحرّث العام',
  'Supported VIDA EMR, hardware, networks, and telemedicine systems. Helped restore affected systems on-site during the global CrowdStrike outage.':'قدّمت الدعم لنظام السجل الطبي VIDA والأجهزة والشبكات وأنظمة الطب الاتصالي، وشاركت ميدانيًا في استعادة الأنظمة المتأثرة بعطل CrowdStrike العالمي.',
  'JAN — JUL 2022':'يناير — يوليو ٢٠٢٢', 'Intensive English Language Program':'برنامج اللغة الإنجليزية المكثّف',
  'IEC CU · Boulder, United States':'IEC CU · بولدر، الولايات المتحدة',
  'Completed 24 weeks of intensive English language study.':'أكملت ٢٤ أسبوعًا من الدراسة المكثّفة للغة الإنجليزية.',
  'CONTINUOUS LEARNING':'تعلّم مستمر', 'Selected credentials':'شهادات مختارة', 'A foundation that keeps evolving.':'معرفة تتجدّد مع كل تجربة.',
  'Building Transformer-Based NLP Applications':'بناء تطبيقات معالجة اللغة الطبيعية باستخدام المحوّلات',
  'AI Concepts and Advanced Applications':'مفاهيم الذكاء الاصطناعي وتطبيقاته المتقدّمة',
  'IT Support Specialist':'أخصائي دعم تقنية المعلومات',
  'Generative AI for Cybersecurity Professionals':'الذكاء الاصطناعي التوليدي لمتخصصي الأمن السيبراني',
  'AUG 2026':'أغسطس ٢٠٢٦', 'SEP 2025':'سبتمبر ٢٠٢٥', 'SEP 2024':'سبتمبر ٢٠٢٤', 'AUG 2024':'أغسطس ٢٠٢٤',
  "LET'S CONNECT":'لنتواصل', 'Have a meaningful':'هل لديك تحدٍّ', 'problem to':'يستحق أن', 'solve?':'نحلّه معًا؟',
  "Let's talk about AI, data, graduate opportunities, or something we could build together.":'يسعدني الحديث عن الذكاء الاصطناعي والبيانات والفرص المهنية، أو فكرة نستطيع بناءها معًا.',
  'Copy email':'نسخ البريد', 'View CV ↓':'السيرة الذاتية ↓', 'RIYADH · SAUDI ARABIA':'الرياض · المملكة العربية السعودية',
  'Email copied. Let’s start a conversation.':'نُسخ البريد الإلكتروني. يسعدني تواصلك.',
  'Copy unavailable. Select the email above, or click it to open your mail app.':'تعذّر النسخ. يمكنك تحديد البريد أعلاه ونسخه، أو الضغط عليه لفتح تطبيق البريد.',
  'Thoughtfully built. Always evolving.':'بُني بعناية. ويتطوّر باستمرار.', 'Back to top ↑':'العودة إلى الأعلى ↑'
};
const englishCopy = Object.fromEntries(Object.entries(arabicCopy).map(([english, arabic]) => [arabic, english]));
window.localeText = text => document.documentElement.lang === 'ar' ? (arabicCopy[text] || text) : (englishCopy[text] || text);
function translateVisibleCopy() {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
    acceptNode: node => node.parentElement.closest('script,style,#language') ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
  });
  let node;
  while ((node = walker.nextNode())) {
    const source = node.nodeValue.trim();
    const translated = window.localeText(source);
    if (source && source !== translated) node.nodeValue = node.nodeValue.replace(source, translated);
  }
  document.querySelectorAll('[aria-label], [placeholder]').forEach(element => {
    for (const attribute of ['aria-label', 'placeholder']) {
      if (element.id !== 'language' && element.hasAttribute(attribute)) element.setAttribute(attribute, window.localeText(element.getAttribute(attribute)));
    }
  });
}
function setLanguage(language) {
  const arabic = language === 'ar';
  document.documentElement.lang = arabic ? 'ar' : 'en';
  document.documentElement.dir = arabic ? 'rtl' : 'ltr';
  const button = document.querySelector('#language');
  button.textContent = arabic ? 'English' : 'العربية';
  button.lang = arabic ? 'en' : 'ar';
  button.setAttribute('aria-label', arabic ? 'Switch to English' : 'التبديل إلى العربية');
  document.title = arabic ? 'يحيى مجرشي — مهندس ذكاء اصطناعي' : 'Yahya Majrashi — AI Engineer';
  translateVisibleCopy();
  document.dispatchEvent(new Event('languagechange'));
  try { localStorage.setItem('ymLanguage', language); } catch {}
}
let storedLanguage;
try { storedLanguage = localStorage.getItem('ymLanguage'); } catch {}
setLanguage(storedLanguage === 'ar' ? 'ar' : 'en');
document.querySelector('#language').addEventListener('click', () => setLanguage(document.documentElement.lang === 'ar' ? 'en' : 'ar'));
