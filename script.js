/**
 * NexLearn - Online Learning Platform
 * Working SPA with proper navigation
 */

// ===== AI SMART SUMMARIES =====
const SUMMARIES = {
    'js1': {
        en: {
            summary: [
                "JavaScript is the programming language of the web",
                "It runs in browsers and can also run on servers (Node.js)",
                "Used for interactive websites, apps, and games",
                "Easy to learn - great first programming language"
            ],
            concepts: ["Client-side scripting", "DOM manipulation", "Event handling"],
            quiz: [
                { q: "Where does JavaScript primarily run?", a: ["In web browsers", "Only on servers", "Only on mobile", "In databases"], correct: 0 },
                { q: "Is JavaScript good for beginners?", a: ["No, too hard", "Yes, easy to learn", "Only for experts", "Only for web design"], correct: 1 },
                { q: "What can JavaScript create?", a: ["Only text pages", "Interactive websites", "Static images", "Paper documents"], correct: 1 }
            ],
            keywords: ["JavaScript", "Web", "Interactive"]
        },
        ar: {
            summary: [
                "جافاسكريبت هي لغة برمجة الويب",
                "تعمل في المتصفحات ويمكنها العمل على الخوادم (Node.js)",
                "تُستخدم لإنشاء مواقع تفاعلية وتطبيقات وألعاب",
                "سهلة التعلم - لغة برمجة أولى ممتازة"
            ],
            concepts: ["البرمجة من جانب العميل", "التعامل مع DOM", "معالجة الأحداث"],
            quiz: [
                { q: "أين تعمل جافاسكريبت بشكل أساسي؟", a: ["في المتصفحات", "فقط على الخوادم", "فقط على الهاتف", "في قواعد البيانات"], correct: 0 },
                { q: "هل جافاسكريبت جيدة للمبتدئين؟", a: ["لا، صعبة جداً", "نعم، سهلة التعلم", "فقط للخبراء", "فقط لتصميم الويب"], correct: 1 },
                { q: "ماذا يمكن لجافاسكريبت إنشاؤه؟", a: ["فقط صفحات نصية", "مواقع تفاعلية", "صور ثابتة", "مستندات ورقية"], correct: 1 }
            ],
            keywords: ["جافاسكريبت", "ويب", "تفاعلية"]
        }
    },
    'js2': {
        en: {
            summary: [
                "Variables store data values - like boxes with labels",
                "Use 'let' for changeable values, 'const' for fixed values",
                "Data types: String (text), Number, Boolean (true/false)",
                "JavaScript is loosely typed - flexible with data types"
            ],
            concepts: ["Variables", "Data Types", "let vs const vs var"],
            quiz: [
                { q: "What stores data in JavaScript?", a: ["Functions", "Variables", "Loops", "Comments"], correct: 1 },
                { q: "Which is for fixed values?", a: ["let", "var", "const", "change"], correct: 2 },
                { q: "What type is 'hello'?", a: ["Number", "Boolean", "String", "Object"], correct: 2 }
            ],
            keywords: ["Variables", "Data Types", "Constants"]
        },
        ar: {
            summary: [
                "المتغيرات تخزن قيم البيانات - مثل صناديق بملصقات",
                "استخدم 'let' للقيم القابلة للتغيير، 'const' للقيم الثابتة",
                "أنواع البيانات: String (نص)، Number (رقم)، Boolean (صح/خطأ)",
                "جافاسكريبت ديناميكية - مرنة مع أنواع البيانات"
            ],
            concepts: ["المتغيرات", "أنواع البيانات", "let مقابل const مقابل var"],
            quiz: [
                { q: "ما الذي يخزن البيانات في جافاسكريبت؟", a: ["الدوال", "المتغيرات", "الحلقات", "التعليقات"], correct: 1 },
                { q: "أي منها للقيم الثابتة؟", a: ["let", "var", "const", "change"], correct: 2 },
                { q: "ما نوع 'hello'؟", a: ["رقم", "منطقي", "نص", "كائن"], correct: 2 }
            ],
            keywords: ["متغيرات", "أنواع البيانات", "ثوابت"]
        }
    },
    'js3': {
        en: {
            summary: [
                "Functions are reusable blocks of code",
                "They take inputs (parameters) and return outputs",
                "Declare with 'function' keyword or arrow syntax",
                "Help organize code and avoid repetition"
            ],
            concepts: ["Function declaration", "Parameters", "Return values"],
            quiz: [
                { q: "What is a function?", a: ["A variable", "Reusable code block", "A comment", "A style"], correct: 1 },
                { q: "How to declare a function?", a: ["var function", "function keyword", "const func", "#function"], correct: 1 },
                { q: "Why use functions?", a: ["To slow code", "To organize code", "To delete code", "To hide code"], correct: 1 }
            ],
            keywords: ["Functions", "Parameters", "Return"]
        },
        ar: {
            summary: [
                "الدوال هي كتل كود قابلة لإعادة الاستخدام",
                "تأخذ مدخلات (معاملات) وتعيد مخرجات",
                "تُعلن بكلمة 'function' أو صيغة السهم",
                "تساعد في تنظيم الكود وتجنب التكرار"
            ],
            concepts: ["إعلان الدالة", "المعاملات", "قيم الإرجاع"],
            quiz: [
                { q: "ما هي الدالة؟", a: ["متغير", "كتلة كود قابلة لإعادة الاستخدام", "تعليق", "نمط"], correct: 1 },
                { q: "كيف تُعلن الدالة؟", a: ["var function", "كلمة function", "const func", "#function"], correct: 1 },
                { q: "لماذا نستخدم الدوال؟", a: ["لإبطاء الكود", "لتنظيم الكود", "لحذف الكود", "لإخفاء الكود"], correct: 1 }
            ],
            keywords: ["دوال", "معاملات", "إرجاع"]
        }
    },
    'py1': {
        en: {
            summary: [
                "Python is simple and readable - great for beginners",
                "Used in web, data science, AI, automation",
                "Print() displays output to the screen",
                "Indentation matters - spaces define code blocks"
            ],
            concepts: ["Syntax simplicity", "Indentation", "print() function"],
            quiz: [
                { q: "What makes Python special?", a: ["Complex syntax", "Simple & readable", "Only for games", "Only for Windows"], correct: 1 },
                { q: "What shows output in Python?", a: ["echo", "print()", "console.log", "display()"], correct: 1 },
                { q: "What defines code blocks in Python?", a: ["Curly braces", "Indentation", "Semicolons", "Parentheses"], correct: 1 }
            ],
            keywords: ["Python", "Simple", "print()"]
        },
        ar: {
            summary: [
                "بايثون بسيطة وسهلة القراءة - ممتازة للمبتدئين",
                "تُستخدم في الويب وعلم البيانات والذكاء الاصطناعي",
                "print() تعرض المخرجات على الشاشة",
                "المسافة البادئة مهمة - تحدد كتل الكود"
            ],
            concepts: ["بساطة الصياغة", "المسافة البادئة", "دالة print()"],
            quiz: [
                { q: "ما الذي يجعل بايثون مميزة؟", a: ["صياغة معقدة", "بسيطة وسهلة القراءة", "فقط للألعاب", "فقط لويندوز"], correct: 1 },
                { q: "ماذا يعرض المخرجات في بايثون؟", a: ["echo", "print()", "console.log", "display()"], correct: 1 },
                { q: "ما الذي يحدد كتل الكود في بايثون؟", a: ["أقواس متعرجة", "المسافة البادئة", "فاصلة منقوطة", "أقواس"], correct: 1 }
            ],
            keywords: ["بايثون", "بسيطة", "print()"]
        }
    },
    'py2': {
        en: {
            summary: [
                "Variables in Python don't need type declaration",
                "Strings use quotes, numbers don't",
                "input() gets user keyboard input",
                "Comments start with # and explain code"
            ],
            concepts: ["Dynamic typing", "input()", "Comments"],
            quiz: [
                { q: "Do Python variables need type declaration?", a: ["Yes, always", "No, dynamic typing", "Sometimes", "Only for strings"], correct: 1 },
                { q: "How to get user input?", a: ["read()", "get()", "input()", "scan()"], correct: 2 },
                { q: "What starts a comment?", a: ["//", "/*", "#", "--"], correct: 2 }
            ],
            keywords: ["Variables", "Input", "Comments"]
        },
        ar: {
            summary: [
                "المتغيرات في بايثون لا تحتاج إعلان نوع",
                "النصوص تستخدم علامات الاقتباس، الأرقام لا",
                "input() تحصل على إدخال لوحة المفاتيح",
                "التعليقات تبدأ بـ # وتشرح الكود"
            ],
            concepts: ["الكتابة الديناميكية", "input()", "التعليقات"],
            quiz: [
                { q: "هل تحتاج متغيرات بايثون لإعلان نوع؟", a: ["نعم، دائماً", "لا، كتابة ديناميكية", "أحياناً", "فقط للنصوص"], correct: 1 },
                { q: "كيف نحصل على إدخال المستخدم؟", a: ["read()", "get()", "input()", "scan()"], correct: 2 },
                { q: "ماذا يبدأ التعليق؟", a: ["//", "/*", "#", "--"], correct: 2 }
            ],
            keywords: ["متغيرات", "إدخال", "تعليقات"]
        }
    },
    'html1': {
        en: {
            summary: [
                "HTML is the skeleton of web pages",
                "Uses tags like <html>, <head>, <body>",
                "Elements have opening and closing tags",
                "Structure: html > head (meta) > body (content)"
            ],
            concepts: ["Tags", "Elements", "Page structure"],
            quiz: [
                { q: "What does HTML stand for?", a: ["Hyper Text Markup Language", "High Tech Modern Language", "Home Tool Markup", "Hyperlink Text Mode"], correct: 0 },
                { q: "Where does visible content go?", a: ["head", "meta", "body", "title"], correct: 2 },
                { q: "Do most tags need closing?", a: ["No", "Yes", "Only div", "Only p"], correct: 1 }
            ],
            keywords: ["HTML", "Tags", "Structure"]
        },
        ar: {
            summary: [
                "HTML هو هيكل صفحات الويب",
                "تستخدم وسوم مثل <html>, <head>, <body>",
                "العناصر لها وسوم افتتاحية وإغلاق",
                "الهيكل: html > head (ميتا) > body (محتوى)"
            ],
            concepts: ["الوسوم", "العناصر", "هيكل الصفحة"],
            quiz: [
                { q: "ماذا يعني HTML؟", a: ["لغة ترميز النص الفائق", "لغة تقنية عالية", "أداة منزلية", "وضع نص الارتباط"], correct: 0 },
                { q: "أين يذهب المحتوى المرئي؟", a: ["head", "meta", "body", "title"], correct: 2 },
                { q: "هل تحتاج معظم الوسوم للإغلاق؟", a: ["لا", "نعم", "فقط div", "فقط p"], correct: 1 }
            ],
            keywords: ["HTML", "وسوم", "هيكل"]
        }
    },
    'css1': {
        en: {
            summary: [
                "CSS styles and beautifies HTML elements",
                "Select elements by tag, class (.), or id (#)",
                "Box model: content + padding + border + margin",
                "Flexbox helps create layouts easily"
            ],
            concepts: ["Selectors", "Box Model", "Flexbox"],
            quiz: [
                { q: "What does CSS do?", a: ["Adds structure", "Adds style", "Adds logic", "Adds database"], correct: 1 },
                { q: "How to select a class?", a: ["#name", ".name", "name", "@name"], correct: 1 },
                { q: "What creates layouts easily?", a: ["Tables", "Flexbox", "Frames", "Blocks"], correct: 1 }
            ],
            keywords: ["CSS", "Styling", "Flexbox"]
        },
        ar: {
            summary: [
                "CSS تنسق وتحسن مظهر عناصر HTML",
                "تحديد العناصر بالوسم، الفئة (.)، أو المعرف (#)",
                "نموذج الصندوق: محتوى + حشوة + حد + هوامش",
                "Flexbox يساعد في إنشاء تخطيطات بسهولة"
            ],
            concepts: ["المحددات", "نموذج الصندوق", "Flexbox"],
            quiz: [
                { q: "ماذا تفعل CSS؟", a: ["تضيف هيكلاً", "تضيف نمطاً", "تضيف منطقاً", "تضيف قاعدة بيانات"], correct: 1 },
                { q: "كيف نحدد فئة؟", a: ["#name", ".name", "name", "@name"], correct: 1 },
                { q: "ماذا ينشئ تخطيطات بسهولة؟", a: ["جداول", "Flexbox", "إطارات", "كتل"], correct: 1 }
            ],
            keywords: ["CSS", "تنسيق", "Flexbox"]
        }
    },
    'ml1': {
        en: {
            summary: [
                "Machine Learning = computers learning from data",
                "Types: Supervised (labeled), Unsupervised (patterns)",
                "Used in recommendations, images, speech",
                "Need data + algorithm + training = model"
            ],
            concepts: ["Supervised Learning", "Unsupervised Learning", "Training"],
            quiz: [
                { q: "What does ML need?", a: ["Just code", "Data + algorithm + training", "Only hardware", "Only internet"], correct: 1 },
                { q: "What uses labeled data?", a: ["Unsupervised", "Supervised", "Reinforcement", "Random"], correct: 1 },
                { q: "What does training produce?", a: ["A model", "A bug", "A virus", "A file"], correct: 0 }
            ],
            keywords: ["Machine Learning", "Data", "Model"]
        },
        ar: {
            summary: [
                "التعلم الآلي = أجهزة الكمبيوتر تتعلم من البيانات",
                "الأنواع: موجه (بملصقات)، غير موجه (أنماط)",
                "يُستخدم في التوصيات والصور والكلام",
                "يحتاج بيانات + خوارزمية + تدريب = نموذج"
            ],
            concepts: ["التعلم الموجه", "التعلم غير الموجه", "التدريب"],
            quiz: [
                { q: "ماذا يحتاج التعلم الآلي؟", a: ["فقط كود", "بيانات + خوارزمية + تدريب", "فقط أجهزة", "فقط إنترنت"], correct: 1 },
                { q: "ماذا يستخدم بيانات بملصقات؟", a: ["غير موجه", "موجه", "تعزيزي", "عشوائي"], correct: 1 },
                { q: "ماذا ينتج التدريب؟", a: ["نموذج", "خطأ برمجي", "فيروس", "ملف"], correct: 0 }
            ],
            keywords: ["تعلم آلي", "بيانات", "نموذج"]
        }
    },
    'ml2': {
        en: {
            summary: [
                "Neural Networks = AI inspired by brain neurons",
                "Layers: Input → Hidden → Output",
                "Neurons process information with weights",
                "Deep Learning = many hidden layers"
            ],
            concepts: ["Neurons", "Layers", "Weights", "Deep Learning"],
            quiz: [
                { q: "What inspires neural networks?", a: ["Trees", "Brain neurons", "Computers", "Books"], correct: 1 },
                { q: "How many layers minimum?", a: ["1", "3 (input, hidden, output)", "10", "100"], correct: 1 },
                { q: "What is Deep Learning?", a: ["Many hidden layers", "Shallow network", "No layers", "Small data"], correct: 0 }
            ],
            keywords: ["Neural Networks", "Layers", "Deep Learning"]
        },
        ar: {
            summary: [
                "الشبكات العصبية = ذكاء اصطناعي مستوحى من خلايا المخ",
                "الطبقات: إدخال → مخفي → إخراج",
                "الخلايا العصبية تعالج المعلومات بأوزان",
                "التعلم العميق = طبقات مخفية كثيرة"
            ],
            concepts: ["خلايا عصبية", "طبقات", "أوزان", "تعلم عميق"],
            quiz: [
                { q: "ماذا تستوحي الشبكات العصبية؟", a: ["الأشجار", "خلايا المخ", "أجهزة الكمبيوتر", "الكتب"], correct: 1 },
                { q: "كم طبقة كحد أدنى؟", a: ["1", "3 (إدخال، مخفي، إخراج)", "10", "100"], correct: 1 },
                { q: "ما هو التعلم العميق؟", a: ["طبقات مخفية كثيرة", "شبكة ضحلة", "بدون طبقات", "بيانات صغيرة"], correct: 0 }
            ],
            keywords: ["شبكات عصبية", "طبقات", "تعلم عميق"]
        }
    },
    'hack1': {
        en: {
            summary: [
                "Ethical Hacking = authorized security testing",
                "Goal: find vulnerabilities before bad hackers",
                "Always get written permission first",
                "Types: White hat (good), Black hat (bad), Grey hat"
            ],
            concepts: ["Penetration Testing", "Vulnerabilities", "White Hat"],
            quiz: [
                { q: "What is ethical hacking?", a: ["Illegal breaking", "Authorized testing", "Virus creation", "Data theft"], correct: 1 },
                { q: "Who is a white hat?", a: ["Good hacker", "Criminal", "Spy", "User"], correct: 0 },
                { q: "What does it find?", a: ["Strengths only", "Vulnerabilities", "Users", "Money"], correct: 1 }
            ],
            keywords: ["Ethical Hacking", "Security", "Testing"]
        },
        ar: {
            summary: [
                "الاختراق الأخلاقي = اختبار أمني مصرح به",
                "الهدف: إيجاد الثغرات قبل الهاكرز السيئين",
                "احصل دائماً على إذن كتابي أولاً",
                "الأنواع: القبعة البيضاء (جيد)، السوداء (سيئ)، الرمادية"
            ],
            concepts: ["اختبار الاختراق", "ثغرات", "القبعة البيضاء"],
            quiz: [
                { q: "ما هو الاختراق الأخلاقي؟", a: ["اختراق غير شرعي", "اختبار مصرح به", "إنشاء فيروسات", "سرقة بيانات"], correct: 1 },
                { q: "من هو القبعة البيضاء؟", a: ["هاكرز جيد", "مجرم", "جاسوس", "مستخدم"], correct: 0 },
                { q: "ماذا يجد؟", a: ["فقط نقاط القوة", "ثغرات", "مستخدمين", "أموال"], correct: 1 }
            ],
            keywords: ["اختراق أخلاقي", "أمن", "اختبار"]
        }
    },
    'hack2': {
        en: {
            summary: [
                "Network Scanning = discovering network devices",
                "Nmap = popular scanning tool",
                "Finds open ports, services, OS types",
                "Footprinting = gathering target information"
            ],
            concepts: ["Port Scanning", "Nmap", "Reconnaissance"],
            quiz: [
                { q: "What does scanning find?", a: ["Passwords only", "Open ports & services", "Users only", "Money"], correct: 1 },
                { q: "Popular scanning tool?", a: ["Photoshop", "Nmap", "Excel", "Word"], correct: 1 },
                { q: "What is footprinting?", a: ["Walking", "Gathering info", "Hacking", "Deleting"], correct: 1 }
            ],
            keywords: ["Scanning", "Nmap", "Ports"]
        },
        ar: {
            summary: [
                "فحص الشبكة = اكتشاف أجهزة الشبكة",
                "Nmap = أداة فحص شائعة",
                "تجد المنافذ المفتوحة والخدمات وأنواع أنظمة التشغيل",
                "Footprinting = جمع معلومات الهدف"
            ],
            concepts: ["فحص المنافذ", "Nmap", "استطلاع"],
            quiz: [
                { q: "ماذا يجد الفحص؟", a: ["كلمات مرور فقط", "منافذ مفتوحة وخدمات", "مستخدمين فقط", "أموال"], correct: 1 },
                { q: "أداة فحص شائعة؟", a: ["فوتوشوب", "Nmap", "إكسيل", "وورد"], correct: 1 },
                { q: "ما هو Footprinting؟", a: ["المشي", "جمع معلومات", "اختراق", "حذف"], correct: 1 }
            ],
            keywords: ["فحص", "Nmap", "منافذ"]
        }
    }
};

// ===== DATA =====
const TRACKS = [
    { id: 'programming', name: 'Programming', nameAr: 'البرمجة', icon: 'fa-code', desc: 'Learn coding from scratch', descAr: 'تعلم البرمجة من الصفر' },
    { id: 'web', name: 'Web Development', nameAr: 'تطوير الويب', icon: 'fa-globe', desc: 'Build modern websites', descAr: 'بناء مواقع حديثة' },
    { id: 'ai', name: 'AI & Machine Learning', nameAr: 'الذكاء الاصطناعي', icon: 'fa-brain', desc: 'Master AI technologies', descAr: 'أتقن تقنيات الذكاء الاصطناعي' },
    { id: 'security', name: 'Cyber Security', nameAr: 'الأمن السيبراني', icon: 'fa-shield-alt', desc: 'Learn ethical hacking', descAr: 'تعلم الاختراق الأخلاقي' }
];

const COURSES = {
    programming: [
        {
            id: 'js-basics',
            title: 'JavaScript Fundamentals',
            titleAr: 'أساسيات جافاسكريبت',
            level: 'Beginner',
            duration: '8 hours',
            lessons: [
                { id: 'js1', title: 'Introduction to JavaScript', titleAr: 'مقدمة في جافاسكريبت', duration: '10:00', videoId: 'PkZNo7MFNFg', description: 'What is JavaScript, why learn it, and how it runs in browsers', descriptionAr: 'ما هي جافاسكريبت، لماذا تعلمها، وكيف تعمل في المتصفحات', topic: 'JavaScript Introduction', topicAr: 'مقدمة جافاسكريبت' },
                { id: 'js2', title: 'Variables and Data Types', titleAr: 'المتغيرات والأنواع', duration: '15:00', videoId: 'W6NZfCO5SIk', description: 'Declaring variables with let, const, var and data types', descriptionAr: 'تعريف المتغيرات باستخدام let و const و var وأنواع البيانات', topic: 'Variables and Data Types', topicAr: 'المتغيرات وأنواع البيانات' },
                { id: 'js3', title: 'Functions', titleAr: 'الدوال', duration: '20:00', videoId: 'N8ap4kLNMzE', description: 'Creating reusable code blocks with parameters and return values', descriptionAr: 'إنشاء كتل كود قابلة لإعادة الاستخدام مع المعاملات وقيم الإرجاع', topic: 'Functions', topicAr: 'الدوال' }
            ],
            quiz: {
                question: 'Which keyword declares a constant in JavaScript?',
                questionAr: 'أي كلمة مفتاحية تعرف ثابت في جافاسكريبت؟',
                options: ['var', 'let', 'const', 'static'],
                optionsAr: ['var', 'let', 'const', 'static'],
                correct: 2
            }
        },
        {
            id: 'python-basics',
            title: 'Python for Beginners',
            titleAr: 'بايثون للمبتدئين',
            level: 'Beginner',
            duration: '10 hours',
            lessons: [
                { id: 'py1', title: 'Getting Started', titleAr: 'البدء', duration: '12:00', videoId: 'rfscVS0vtbw', description: 'Installing Python, first program, and why Python is great for beginners', descriptionAr: 'تثبيت بايثون، أول برنامج، ولماذا بايثون رائعة للمبتدئين', topic: 'Python Introduction', topicAr: 'مقدمة بايثون' },
                { id: 'py2', title: 'Python Basics', titleAr: 'أساسيات بايثون', duration: '18:00', videoId: 'kqtD5dp4ddc', description: 'Variables, user input, and comments in Python', descriptionAr: 'المتغيرات، إدخال المستخدم، والتعليقات في بايثون', topic: 'Python Basics', topicAr: 'أساسيات بايثون' }
            ],
            quiz: {
                question: 'What function gets user input in Python?',
                questionAr: 'أي دالة تحصل على إدخال المستخدم في بايثون؟',
                options: ['scan()', 'read()', 'input()', 'get()'],
                optionsAr: ['scan()', 'read()', 'input()', 'get()'],
                correct: 2
            }
        }
    ],
    web: [
        {
            id: 'html-css',
            title: 'HTML & CSS Complete',
            titleAr: 'HTML و CSS كامل',
            level: 'Beginner',
            duration: '12 hours',
            lessons: [
                { id: 'html1', title: 'HTML Structure', titleAr: 'هيكل HTML', duration: '15:00', videoId: 'qz0aGYrrlhU', description: 'HTML document structure, tags, elements, and basic syntax', descriptionAr: 'هيكل مستند HTML، الوسوم، العناصر، والصياغة الأساسية', topic: 'HTML Structure', topicAr: 'هيكل HTML' },
                { id: 'css1', title: 'CSS Styling', titleAr: 'تنسيق CSS', duration: '20:00', videoId: 'yfoY53QXEnI', description: 'CSS selectors, box model, and flexbox layouts', descriptionAr: 'محددات CSS، نموذج الصندوق، وتخطيطات flexbox', topic: 'CSS Styling', topicAr: 'تنسيق CSS' }
            ],
            quiz: {
                question: 'Which property creates a flex container?',
                questionAr: 'أي خاصية تنشئ حاوية flex؟',
                options: ['display: block', 'display: flex', 'position: flex', 'layout: flex'],
                optionsAr: ['display: block', 'display: flex', 'position: flex', 'layout: flex'],
                correct: 1
            }
        }
    ],
    ai: [
        {
            id: 'ml-intro',
            title: 'Machine Learning Basics',
            titleAr: 'أساسيات التعلم الآلي',
            level: 'Intermediate',
            duration: '15 hours',
            lessons: [
                { id: 'ml1', title: 'ML Fundamentals', titleAr: 'أساسيات ML', duration: '20:00', videoId: 'aircAruvnKk', description: 'What is machine learning, supervised vs unsupervised, and scikit-learn', descriptionAr: 'ما هو التعلم الآلي، التعلم الموجه vs غير الموجه، و scikit-learn', topic: 'Machine Learning Basics', topicAr: 'أساسيات التعلم الآلي' },
                { id: 'ml2', title: 'Neural Networks', titleAr: 'الشبكات العصبية', duration: '30:00', videoId: 'IHZwWFHWa-w', description: 'Neural network structure, layers, neurons, and deep learning basics', descriptionAr: 'هيكل الشبكة العصبية، الطبقات، الخلايا العصبية، وأساسيات التعلم العميق', topic: 'Neural Networks', topicAr: 'الشبكات العصبية' }
            ],
            quiz: {
                question: 'Most popular ML library in Python?',
                questionAr: 'أشهر مكتبة ML في بايثون؟',
                options: ['jQuery', 'scikit-learn', 'Bootstrap', 'React'],
                optionsAr: ['jQuery', 'scikit-learn', 'Bootstrap', 'React'],
                correct: 1
            }
        }
    ],
    security: [
        {
            id: 'ethical-hacking',
            title: 'Ethical Hacking',
            titleAr: 'الاختراق الأخلاقي',
            level: 'Advanced',
            duration: '20 hours',
            lessons: [
                { id: 'hack1', title: 'Introduction', titleAr: 'مقدمة', duration: '15:00', videoId: '3Kq1MIfTWCE' },
                { id: 'hack2', title: 'Network Scanning', titleAr: 'فحص الشبكات', duration: '25:00', videoId: '4t4k1dT5vF0' }
            ],
            quiz: {
                question: 'Tool for network scanning?',
                questionAr: 'أداة لفحص الشبكات؟',
                options: ['Photoshop', 'Nmap', 'Excel', 'Word'],
                optionsAr: ['Photoshop', 'Nmap', 'Excel', 'Word'],
                correct: 1
            }
        }
    ]
};

// ===== STATE =====
let state = {
    language: localStorage.getItem('nexlearn_lang') || null,
    theme: localStorage.getItem('nexlearn_theme') || 'dark',
    xp: parseInt(localStorage.getItem('nexlearn_xp')) || 0,
    progress: JSON.parse(localStorage.getItem('nexlearn_progress')) || {},
    currentView: 'language',
    currentTrack: null,
    currentCourse: null,
    currentLesson: 0
};

// ===== UTILS =====
function getText(obj) {
    if (!obj) return '';
    if (typeof obj === 'string') return obj;
    return state.language === 'arabic' && obj.ar ? obj.ar : obj.en || obj;
}

function saveState() {
    localStorage.setItem('nexlearn_lang', state.language || '');
    localStorage.setItem('nexlearn_theme', state.theme);
    localStorage.setItem('nexlearn_xp', state.xp);
    localStorage.setItem('nexlearn_progress', JSON.stringify(state.progress));
}

function showToast(message, type = 'success') {
    const container = document.getElementById('toast-container');
    const toast = document.createElement('div');
    toast.className = `toast ${type}`;
    toast.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    container.appendChild(toast);
    setTimeout(() => {
        toast.style.animation = 'slideIn 0.3s ease reverse';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

function getYouTubeThumbnail(videoId) {
    return `https://img.youtube.com/vi/${videoId}/hqdefault.jpg`;
}

// ===== VIEW FUNCTIONS =====
function showLanguageSelection() {
    const app = document.getElementById('app');
    app.innerHTML = `
        <div class="language-screen" id="language-screen">
            <div class="language-container">
                <div class="logo-large">
                    <i class="fas fa-graduation-cap"></i>
                    <span>NEXLEARN</span>
                </div>
                <h1>Choose Course Language</h1>
                <p>Select your preferred language for learning</p>
                <div class="language-options">
                    <button class="lang-btn" onclick="selectLanguage('arabic')">
                        <span class="lang-flag">🇸🇦</span>
                        <span class="lang-name">العربية</span>
                        <span class="lang-sub">Arabic Courses</span>
                    </button>
                    <button class="lang-btn" onclick="selectLanguage('english')">
                        <span class="lang-flag">🇬🇧</span>
                        <span class="lang-name">English</span>
                        <span class="lang-sub">English Courses</span>
                    </button>
                </div>
            </div>
        </div>
    `;
    state.currentView = 'language';
}

function selectLanguage(lang) {
    state.language = lang;
    document.documentElement.setAttribute('data-lang', lang);
    saveState();
    showToast(lang === 'arabic' ? 'تم اختيار اللغة العربية!' : 'English selected!', 'success');
    showDashboard();
}

function showDashboard() {
    const app = document.getElementById('app');
    const welcomeText = state.language === 'arabic' ? 'مرحباً بك في نيكس ليرن!' : 'Welcome to NexLearn!';
    const descText = state.language === 'arabic' 
        ? 'ابدأ رحلة التعلم الخاصة بك اليوم. اختر مساراً وابدأ في تعلم مهارات جديدة.'
        : 'Start your learning journey today. Choose a track and start learning new skills.';
    const startText = state.language === 'arabic' ? 'ابدأ التعلم' : 'Start Learning';
    
    const inProgress = Object.keys(state.progress).length;
    const completed = Object.values(state.progress).filter(p => p.completed === p.total).length;
    
    app.innerHTML = `
        <div class="app-layout">
            ${getSidebar('dashboard')}
            <div class="main-content">
                <div class="top-bar">
                    <button class="mobile-menu-toggle" onclick="toggleMobileMenu()">
                        <i class="fas fa-bars"></i>
                    </button>
                    <h2>${state.language === 'arabic' ? 'لوحة التحكم' : 'Dashboard'}</h2>
                </div>
                <div class="content-area">
                    <div class="view dashboard-view active">
                        <div class="dashboard-grid">
                            <div class="welcome-section">
                                <h2>${welcomeText}</h2>
                                <p>${descText}</p>
                                <button class="btn-primary" onclick="showTracks()">
                                    <i class="fas fa-play"></i> ${startText}
                                </button>
                            </div>
                            
                            <div class="ad-placeholder ad-banner">
                                <span>Advertisement Space</span>
                            </div>
                            
                            <div class="stats-grid">
                                <div class="stat-card">
                                    <div class="stat-icon"><i class="fas fa-fire"></i></div>
                                    <div class="stat-info">
                                        <span class="stat-value">${state.xp}</span>
                                        <span class="stat-label">${state.language === 'arabic' ? 'نقاط الخبرة' : 'XP Points'}</span>
                                    </div>
                                </div>
                                <div class="stat-card">
                                    <div class="stat-icon"><i class="fas fa-book-open"></i></div>
                                    <div class="stat-info">
                                        <span class="stat-value">${inProgress}</span>
                                        <span class="stat-label">${state.language === 'arabic' ? 'الدورات النشطة' : 'Active Courses'}</span>
                                    </div>
                                </div>
                                <div class="stat-card">
                                    <div class="stat-icon"><i class="fas fa-check-circle"></i></div>
                                    <div class="stat-info">
                                        <span class="stat-value">${completed}</span>
                                        <span class="stat-label">${state.language === 'arabic' ? 'الدورات المكتملة' : 'Completed'}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    state.currentView = 'dashboard';
}

function showTracks() {
    const app = document.getElementById('app');
    const title = state.language === 'arabic' ? 'استكشف المسارات' : 'Explore Tracks';
    const desc = state.language === 'arabic' ? 'اختر مساراً لتبدأ رحلة التعلم' : 'Choose a track to start learning';
    
    app.innerHTML = `
        <div class="app-layout">
            ${getSidebar('tracks')}
            <div class="main-content">
                <div class="top-bar">
                    <button class="mobile-menu-toggle" onclick="toggleMobileMenu()">
                        <i class="fas fa-bars"></i>
                    </button>
                    <h2>${title}</h2>
                </div>
                <div class="content-area">
                    <div class="view active">
                        <div class="view-header">
                            <h1>${title}</h1>
                            <p>${desc}</p>
                        </div>
                        <div class="ad-placeholder ad-banner">
                            <span>Advertisement Space</span>
                        </div>
                        <div class="tracks-grid">
                            ${TRACKS.map(track => `
                                <div class="track-card" onclick="showCourses('${track.id}')">
                                    <div class="track-icon">
                                        <i class="fas ${track.icon}"></i>
                                    </div>
                                    <h3>${state.language === 'arabic' && track.nameAr ? track.nameAr : track.name}</h3>
                                    <p>${state.language === 'arabic' && track.descAr ? track.descAr : track.desc}</p>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    state.currentView = 'tracks';
}

function showCourses(trackId) {
    const track = TRACKS.find(t => t.id === trackId);
    const courses = COURSES[trackId] || [];
    state.currentTrack = trackId;
    
    const app = document.getElementById('app');
    const backText = state.language === 'arabic' ? 'رجوع' : 'Back';
    const title = state.language === 'arabic' && track.nameAr ? track.nameAr : track.name;
    
    app.innerHTML = `
        <div class="app-layout">
            ${getSidebar('tracks')}
            <div class="main-content">
                <div class="top-bar">
                    <button class="mobile-menu-toggle" onclick="toggleMobileMenu()">
                        <i class="fas fa-bars"></i>
                    </button>
                    <h2>${title}</h2>
                </div>
                <div class="content-area">
                    <div class="view active">
                        <button class="back-button" onclick="showTracks()">
                            <i class="fas fa-arrow-left"></i> ${backText}
                        </button>
                        <div class="view-header">
                            <h1>${title}</h1>
                            <p>${state.language === 'arabic' ? 'اختر دورة للبدء' : 'Select a course to begin'}</p>
                        </div>
                        <div class="ad-placeholder ad-banner">
                            <span>Advertisement Space</span>
                        </div>
                        <div class="courses-grid">
                            ${courses.map(course => {
                                const progress = state.progress[course.id];
                                const percent = progress ? Math.round((progress.completed / progress.total) * 100) : 0;
                                return `
                                    <div class="course-card" onclick="showPlayer('${trackId}', '${course.id}')">
                                        <div class="course-thumbnail">
                                            <img src="${getYouTubeThumbnail(course.lessons[0].videoId)}" alt="${course.title}">
                                            <div class="play-overlay">
                                                <i class="fas fa-play"></i>
                                            </div>
                                            <span class="level-tag level-${course.level.toLowerCase()}">${course.level}</span>
                                        </div>
                                        <div class="course-info">
                                            <h3>${state.language === 'arabic' && course.titleAr ? course.titleAr : course.title}</h3>
                                            <p>${course.duration} • ${course.lessons.length} ${state.language === 'arabic' ? 'دروس' : 'lessons'}</p>
                                            <div class="course-meta">
                                                <span>${percent}% ${state.language === 'arabic' ? 'مكتمل' : 'complete'}</span>
                                            </div>
                                        </div>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    state.currentView = 'courses';
}

function showPlayer(trackId, courseId, lessonIndex = 0) {
    const track = TRACKS.find(t => t.id === trackId);
    const course = COURSES[trackId]?.find(c => c.id === courseId);
    if (!course) return;
    
    state.currentTrack = trackId;
    state.currentCourse = courseId;
    state.currentLesson = lessonIndex;
    
    const lesson = course.lessons[lessonIndex];
    const progress = state.progress[courseId] || { completed: 0, total: course.lessons.length, lessons: {} };
    const percent = Math.round((progress.completed / progress.total) * 100);
    
    const app = document.getElementById('app');
    const backText = state.language === 'arabic' ? 'رجوع' : 'Back';
    const prevText = state.language === 'arabic' ? 'السابق' : 'Previous';
    const nextText = state.language === 'arabic' ? 'التالي' : 'Next';
    const completeText = state.language === 'arabic' ? 'إكمال الدرس' : 'Complete Lesson';
    const completedText = state.language === 'arabic' ? 'مكتمل!' : 'Completed!';
    const courseTitle = state.language === 'arabic' && course.titleAr ? course.titleAr : course.title;
    const lessonTitle = state.language === 'arabic' && lesson.titleAr ? lesson.titleAr : lesson.title;
    
    const isCompleted = progress.lessons[lesson.id];
    
    app.innerHTML = `
        <div class="app-layout">
            ${getSidebar('player')}
            <div class="main-content">
                <div class="top-bar">
                    <button class="mobile-menu-toggle" onclick="toggleMobileMenu()">
                        <i class="fas fa-bars"></i>
                    </button>
                    <h2>${courseTitle}</h2>
                </div>
                <div class="content-area">
                    <div class="view active">
                        <button class="back-button" onclick="showCourses('${trackId}')">
                            <i class="fas fa-arrow-left"></i> ${backText}
                        </button>
                        
                        <div class="course-detail">
                            <div>
                                <div class="ad-placeholder ad-inline">
                                    <span>Advertisement Space</span>
                                </div>
                                <div class="course-player">
                                    <iframe src="https://www.youtube.com/embed/${lesson.videoId}?autoplay=1&rel=0" 
                                            allowfullscreen allow="autoplay; encrypted-media">
                                    </iframe>
                                </div>
                                <div class="ad-placeholder ad-inline">
                                    <span>Advertisement Space</span>
                                </div>
                                <div class="player-controls">
                                    <button class="control-btn" onclick="prevLesson()" ${lessonIndex === 0 ? 'disabled' : ''}>
                                        <i class="fas fa-step-backward"></i> ${prevText}
                                    </button>
                                    <button class="control-btn ${isCompleted ? 'success' : ''}" onclick="completeLesson()" id="complete-btn">
                                        <i class="fas fa-check"></i> ${isCompleted ? completedText : completeText}
                                    </button>
                                    <button class="control-btn" onclick="nextLesson()" ${lessonIndex >= course.lessons.length - 1 ? 'disabled' : ''}>
                                        ${nextText} <i class="fas fa-step-forward"></i>
                                    </button>
                                </div>
                                
                                <button class="summary-toggle-btn" id="summary-toggle-btn" onclick="toggleSummary()">
                                    <i class="fas fa-robot"></i>
                                    ${state.language === 'arabic' ? 'عرض ملخص الدرس الذكي' : 'Show AI Lesson Summary'}
                                    <i class="fas fa-chevron-up"></i>
                                </button>
                                
                                <div id="ai-summary-panel" class="summary-panel-wrapper">
                                    ${renderSummaryPanel(lesson.id)}
                                </div>
                                
                                <!-- AI Video Assistant - Quick Questions -->
                                <div class="ai-video-assistant">
                                    <div class="ai-assistant-header">
                                        <i class="fas fa-brain"></i>
                                        <span>${state.language === 'arabic' ? 'اسأل الذكاء الاصطناعي عن الفيديو' : 'Ask AI about this video'}</span>
                                    </div>
                                    <div class="quick-questions">
                                        ${getQuickQuestions(lesson.id, lesson.title)}
                                    </div>
                                    <button class="ask-ai-context-btn" onclick="askAboutVideo('${lesson.id}', '${lesson.title}')">
                                        <i class="fas fa-comment-dots"></i>
                                        ${state.language === 'arabic' ? 'عندي سؤال عن جزء في الفيديو...' : 'I have a question about a part in the video...'}
                                    </button>
                                </div>
                            </div>
                            
                            <div class="course-sidebar">
                                <div class="course-stats">
                                    <h3>${state.language === 'arabic' ? 'تقدمك' : 'Your Progress'}</h3>
                                    <div class="progress-bar">
                                        <div class="progress-fill" style="width: ${percent}%"></div>
                                    </div>
                                    <div class="progress-text">
                                        <span>${percent}%</span>
                                        <span>${progress.completed}/${progress.total} ${state.language === 'arabic' ? 'دروس' : 'lessons'}</span>
                                    </div>
                                </div>
                                
                                <div class="lessons-list">
                                    ${course.lessons.map((l, idx) => {
                                        const isActive = idx === lessonIndex;
                                        const isDone = progress.lessons[l.id];
                                        return `
                                            <div class="lesson-item ${isActive ? 'active' : ''} ${isDone ? 'completed' : ''}" 
                                                 onclick="showPlayer('${trackId}', '${courseId}', ${idx})">
                                                <div class="lesson-number">${isDone ? '<i class="fas fa-check"></i>' : idx + 1}</div>
                                                <div class="lesson-info">
                                                    <div class="lesson-title">${state.language === 'arabic' && l.titleAr ? l.titleAr : l.title}</div>
                                                    <div class="lesson-duration">${l.duration}</div>
                                                </div>
                                            </div>
                                        `;
                                    }).join('')}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    state.currentView = 'player';
}

function getSidebar(activeView) {
    const isArabic = state.language === 'arabic';
    return `
        <aside class="sidebar" id="sidebar">
            <div class="sidebar-header">
                <div class="logo">
                    <i class="fas fa-graduation-cap"></i>
                    <span>NEXLEARN</span>
                </div>
            </div>
            <nav class="sidebar-nav">
                <button class="nav-item ${activeView === 'dashboard' ? 'active' : ''}" onclick="showDashboard()">
                    <i class="fas fa-home"></i>
                    <span>${isArabic ? 'لوحة التحكم' : 'Dashboard'}</span>
                </button>
                <button class="nav-item ${activeView === 'tracks' || activeView === 'courses' || activeView === 'player' ? 'active' : ''}" onclick="showTracks()">
                    <i class="fas fa-compass"></i>
                    <span>${isArabic ? 'استكشف' : 'Explore'}</span>
                </button>
                <button class="nav-item" onclick="showMyCourses()">
                    <i class="fas fa-book"></i>
                    <span>${isArabic ? 'دوراتي' : 'My Courses'}</span>
                </button>
            </nav>
            <div class="sidebar-stats">
                <div class="xp-badge">
                    <i class="fas fa-fire"></i>
                    <div class="xp-info">
                        <span class="xp-label">${isArabic ? 'نقاط الخبرة' : 'XP'}</span>
                        <span class="xp-value">${state.xp}</span>
                    </div>
                </div>
            </div>
            <div class="sidebar-footer">
                <button class="theme-toggle" onclick="toggleTheme()">
                    <i class="fas ${state.theme === 'dark' ? 'fa-moon' : 'fa-sun'}"></i>
                    <span>${state.theme === 'dark' ? (isArabic ? 'الوضع المظلم' : 'Dark Mode') : (isArabic ? 'الوضع الفاتح' : 'Light Mode')}</span>
                </button>
            </div>
        </aside>
    `;
}

function showMyCourses() {
    const app = document.getElementById('app');
    const isArabic = state.language === 'arabic';
    const title = isArabic ? 'دوراتي' : 'My Courses';
    const desc = isArabic ? 'تتبع تقدمك في التعلم' : 'Track your learning progress';
    const noCoursesText = isArabic ? 'لم تبدأ أي دورة بعد' : 'You haven\'t started any courses yet';
    
    const activeCourses = Object.entries(state.progress).filter(([_, p]) => p.completed < p.total);
    
    app.innerHTML = `
        <div class="app-layout">
            ${getSidebar('mycourses')}
            <div class="main-content">
                <div class="top-bar">
                    <button class="mobile-menu-toggle" onclick="toggleMobileMenu()">
                        <i class="fas fa-bars"></i>
                    </button>
                    <h2>${title}</h2>
                </div>
                <div class="content-area">
                    <div class="view active">
                        <div class="view-header">
                            <h1>${title}</h1>
                            <p>${desc}</p>
                        </div>
                        ${activeCourses.length === 0 ? `
                            <div style="text-align: center; padding: 4rem; color: var(--text-secondary);">
                                <i class="fas fa-book-open" style="font-size: 4rem; margin-bottom: 1rem; opacity: 0.5;"></i>
                                <p>${noCoursesText}</p>
                                <button class="btn-primary" onclick="showTracks()" style="margin-top: 1rem;">
                                    ${isArabic ? 'استكشف الدورات' : 'Explore Courses'}
                                </button>
                            </div>
                        ` : `
                            <div class="courses-grid">
                                ${activeCourses.map(([courseId, progress]) => {
                                    for (const trackId in COURSES) {
                                        const course = COURSES[trackId].find(c => c.id === courseId);
                                        if (course) {
                                            const percent = Math.round((progress.completed / progress.total) * 100);
                                            return `
                                                <div class="course-card" onclick="showPlayer('${trackId}', '${courseId}')">
                                                    <div class="course-thumbnail">
                                                        <img src="${getYouTubeThumbnail(course.lessons[0].videoId)}" alt="${course.title}">
                                                        <div class="play-overlay">
                                                            <i class="fas fa-play"></i>
                                                        </div>
                                                    </div>
                                                    <div class="course-info">
                                                        <h3>${isArabic && course.titleAr ? course.titleAr : course.title}</h3>
                                                        <p>${percent}% ${isArabic ? 'مكتمل' : 'complete'}</p>
                                                        <div class="progress-bar" style="margin-top: 0.5rem; height: 6px;">
                                                            <div class="progress-fill" style="width: ${percent}%"></div>
                                                        </div>
                                                    </div>
                                                </div>
                                            `;
                                        }
                                    }
                                    return '';
                                }).join('')}
                            </div>
                        `}
                    </div>
                </div>
            </div>
        </div>
    `;
    state.currentView = 'mycourses';
}

// ===== PLAYER CONTROLS =====
function prevLesson() {
    if (state.currentLesson > 0) {
        showPlayer(state.currentTrack, state.currentCourse, state.currentLesson - 1);
    }
}

function nextLesson() {
    const course = COURSES[state.currentTrack]?.find(c => c.id === state.currentCourse);
    if (course && state.currentLesson < course.lessons.length - 1) {
        showPlayer(state.currentTrack, state.currentCourse, state.currentLesson + 1);
    }
}

function completeLesson() {
    const course = COURSES[state.currentTrack]?.find(c => c.id === state.currentCourse);
    if (!course) return;
    
    const lesson = course.lessons[state.currentLesson];
    if (!state.progress[state.currentCourse]) {
        state.progress[state.currentCourse] = { completed: 0, total: course.lessons.length, lessons: {} };
    }
    
    const progress = state.progress[state.currentCourse];
    if (!progress.lessons[lesson.id]) {
        progress.lessons[lesson.id] = true;
        progress.completed++;
        state.xp += 10;
        saveState();
        
        const btn = document.getElementById('complete-btn');
        if (btn) {
            btn.classList.add('success');
            btn.innerHTML = `<i class="fas fa-check"></i> ${state.language === 'arabic' ? 'مكتمل!' : 'Completed!'}`;
        }
        
        showToast(state.language === 'arabic' ? '+10 نقاط خبرة!' : '+10 XP!', 'success');
        
        // Show quiz if available and last lesson or random chance
        if (course.quiz && (state.currentLesson === course.lessons.length - 1 || Math.random() > 0.5)) {
            setTimeout(() => showQuiz(course.quiz), 1000);
        }
        
        // Refresh view to update progress
        setTimeout(() => showPlayer(state.currentTrack, state.currentCourse, state.currentLesson), 500);
    }
}

// ===== QUIZ =====
function showQuiz(quiz) {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay active';
    overlay.id = 'quiz-modal';
    
    const question = state.language === 'arabic' && quiz.questionAr ? quiz.questionAr : quiz.question;
    const options = state.language === 'arabic' && quiz.optionsAr ? quiz.optionsAr : quiz.options;
    
    overlay.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2><i class="fas fa-question-circle"></i> ${state.language === 'arabic' ? 'اختبار سري' : 'Quick Quiz'}</h2>
                <button class="close-modal" onclick="closeQuiz()">
                    <i class="fas fa-times"></i>
                </button>
            </div>
            <div class="quiz-question">${question}</div>
            <div class="quiz-options" id="quiz-options">
                ${options.map((opt, idx) => `
                    <button class="quiz-option" onclick="answerQuiz(${idx}, ${quiz.correct})">${opt}</button>
                `).join('')}
            </div>
            <div id="quiz-feedback"></div>
        </div>
    `;
    
    document.body.appendChild(overlay);
}

function answerQuiz(selected, correct) {
    const options = document.querySelectorAll('.quiz-option');
    options.forEach((btn, idx) => {
        btn.disabled = true;
        if (idx === correct) {
            btn.classList.add('correct');
        } else if (idx === selected && idx !== correct) {
            btn.classList.add('wrong');
        }
    });
    
    const feedback = document.getElementById('quiz-feedback');
    if (selected === correct) {
        state.xp += 20;
        saveState();
        feedback.className = 'quiz-feedback correct';
        feedback.textContent = state.language === 'arabic' ? 'إجابة صحيحة! +20 نقطة' : 'Correct! +20 XP';
        showToast(state.language === 'arabic' ? '+20 نقطة خبرة!' : '+20 XP!', 'success');
    } else {
        feedback.className = 'quiz-feedback wrong';
        feedback.textContent = state.language === 'arabic' ? 'إجابة خاطئة. الصحيحة موضحة.' : 'Incorrect. Correct answer shown.';
    }
    
    setTimeout(closeQuiz, 2000);
}

function closeQuiz() {
    const modal = document.getElementById('quiz-modal');
    if (modal) modal.remove();
}

// ===== THEME & UI =====
function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', state.theme);
    saveState();
    // Refresh current view to apply theme
    if (state.currentView === 'dashboard') showDashboard();
    else if (state.currentView === 'tracks') showTracks();
    else if (state.currentView === 'courses') showCourses(state.currentTrack);
    else if (state.currentView === 'player') showPlayer(state.currentTrack, state.currentCourse, state.currentLesson);
    else if (state.currentView === 'mycourses') showMyCourses();
}

function toggleMobileMenu() {
    const sidebar = document.getElementById('sidebar');
    if (sidebar) sidebar.classList.toggle('open');
}

// ===== INIT =====
function init() {
    // Apply theme
    document.documentElement.setAttribute('data-theme', state.theme);
    
    // Apply language
    if (state.language) {
        document.documentElement.setAttribute('data-lang', state.language);
    }
    
    // Show appropriate view
    if (state.language) {
        showDashboard();
    } else {
        showLanguageSelection();
    }
}

// ===== AI SUMMARY FUNCTIONS =====
function getSummary(lessonId) {
    const summary = SUMMARIES[lessonId];
    if (!summary) return null;
    return state.language === 'arabic' ? summary.ar : summary.en;
}

function renderSummaryPanel(lessonId) {
    const data = getSummary(lessonId);
    if (!data) return '';
    
    const isArabic = state.language === 'arabic';
    const title = isArabic ? '📌 ملخص الدرس' : '📌 Lesson Summary';
    const keyConceptsLabel = isArabic ? '🔑 المفاهيم الرئيسية' : '🔑 Key Concepts';
    const keywordsLabel = isArabic ? '🏷️ الكلمات المفتاحية' : '🏷️ Keywords';
    const quizLabel = isArabic ? '📝 اختبار سري' : '📝 Quick Quiz';
    const aiLabel = isArabic ? 'مُنشأ بواسطة الذكاء الاصطناعي' : 'AI-Generated';
    
    return `
        <div class="ai-summary-panel">
            <div class="summary-header">
                <h3><i class="fas fa-robot"></i> ${title}</h3>
                <span class="ai-badge"><i class="fas fa-sparkles"></i> ${aiLabel}</span>
            </div>
            <div class="summary-content">
                <div class="summary-points">
                    ${data.summary.map(point => `<div class="summary-point"><i class="fas fa-check-circle"></i> ${point}</div>`).join('')}
                </div>
                
                <div class="summary-section">
                    <h4>${keyConceptsLabel}</h4>
                    <div class="concepts-list">
                        ${data.concepts.map(c => `<span class="concept-tag">${c}</span>`).join('')}
                    </div>
                </div>
                
                <div class="summary-section">
                    <h4>${keywordsLabel}</h4>
                    <div class="keywords-list">
                        ${data.keywords.map(k => `<span class="keyword-tag">${k}</span>`).join('')}
                    </div>
                </div>
                
                <div class="summary-section quiz-section">
                    <h4>${quizLabel}</h4>
                    <div class="mini-quiz" id="mini-quiz-${lessonId}">
                        ${data.quiz.map((q, idx) => `
                            <div class="quiz-item" data-question="${idx}">
                                <p class="quiz-q">${idx + 1}. ${q.q}</p>
                                <div class="quiz-answers">
                                    ${q.a.map((ans, aidx) => `
                                        <button class="quiz-ans-btn" onclick="answerMiniQuiz('${lessonId}', ${idx}, ${aidx}, ${q.correct})">${ans}</button>
                                    `).join('')}
                                </div>
                                <div class="quiz-feedback" id="quiz-feedback-${lessonId}-${idx}"></div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        </div>
    `;
}

function answerMiniQuiz(lessonId, qIdx, selected, correct) {
    const feedbackEl = document.getElementById(`quiz-feedback-${lessonId}-${qIdx}`);
    const buttons = document.querySelectorAll(`#mini-quiz-${lessonId} .quiz-item[data-question="${qIdx}"] .quiz-ans-btn`);
    
    buttons.forEach((btn, idx) => {
        btn.disabled = true;
        if (idx === correct) {
            btn.classList.add('correct');
        } else if (idx === selected && idx !== correct) {
            btn.classList.add('wrong');
        }
    });
    
    const isArabic = state.language === 'arabic';
    if (selected === correct) {
        feedbackEl.className = 'quiz-feedback show correct';
        feedbackEl.innerHTML = `<i class="fas fa-check-circle"></i> ${isArabic ? 'إجابة صحيحة! +5 نقاط' : 'Correct! +5 XP'}`;
        state.xp += 5;
        saveState();
        showToast(isArabic ? '+5 نقاط خبرة!' : '+5 XP!', 'success');
    } else {
        feedbackEl.className = 'quiz-feedback show wrong';
        feedbackEl.innerHTML = `<i class="fas fa-times-circle"></i> ${isArabic ? 'إجابة خاطئة' : 'Incorrect'}`;
    }
}

function toggleSummary() {
    const panel = document.getElementById('ai-summary-panel');
    const btn = document.getElementById('summary-toggle-btn');
    if (panel && btn) {
        panel.classList.toggle('collapsed');
        btn.classList.toggle('active');
        const icon = btn.querySelector('i');
        if (panel.classList.contains('collapsed')) {
            icon.className = 'fas fa-chevron-down';
        } else {
            icon.className = 'fas fa-chevron-up';
        }
    }
}

// ===== LESSON AI ASSISTANT - CONTEXT-AWARE CHATBOT =====
const AI_CONFIG = {
    STORAGE_KEY: 'nexlearn_ai_assistant',
    MAX_HISTORY: 50,
    TYPING_DELAY: 1200,
    // OpenAI API configuration (optional)
    OPENAI_API_KEY: '',
    OPENAI_MODEL: 'gpt-3.5-turbo'
};

// Current lesson context for AI
let aiContext = {
    course: null,
    courseTitle: '',
    lesson: null,
    lessonTitle: '',
    topic: '',
    transcript: null,
    language: 'en'
};

// Comprehensive lesson knowledge base with HTML responses
const LESSON_KNOWLEDGE = {
    en: {
        // JavaScript Basics
        'js1': {
            title: 'Introduction to JavaScript',
            topic: 'JavaScript Basics',
            explanations: {
                default: `<div class="ai-response">
<p><strong>JavaScript</strong> is the programming language that makes websites interactive and dynamic.</p>
<ul>
<li>Runs in your browser (Chrome, Firefox, etc.)</li>
<li>Makes web pages respond to clicks, typing, and actions</li>
<li>Can also run on servers using Node.js</li>
<li>Essential for modern web development</li>
</ul>
<p>💡 <strong>Think of it as:</strong> The brain that brings websites to life!</p>
</div>`,
                simple: `<div class="ai-response">
<p>Imagine a website is like a puppet. <strong>HTML</strong> is the puppet's body, <strong>CSS</strong> is its clothes and colors, and <strong>JavaScript</strong> is the strings that make it move!</p>
<p>Without JavaScript, websites would be like posters - just static pictures. With JavaScript, they become like video games - you can click, type, play, and interact!</p>
</div>`,
                confused: `<div class="ai-response">
<p>No worries! Let's break it down super simply:</p>
<ol>
<li><strong>Websites need 3 things:</strong></li>
<li>Structure (HTML) - like a house frame</li>
<li>Style (CSS) - like paint and furniture</li>
<li>Behavior (JavaScript) - like electricity and appliances</li>
</ol>
<p>🎯 <strong>JavaScript = The "doing" part</strong> - it makes buttons work, forms validate, and pages update without reloading.</p>
</div>`
            },
            examples: `<div class="ai-response">
<p>Here are practical <strong>JavaScript examples</strong>:</p>
<pre>// Show a popup message
alert('Hello!');

// Change text on a page
document.title = 'New Title';

// Respond to a button click
button.onclick = function() {
  console.log('Button clicked!');
};</pre>
<p>🎯 <strong>Try this:</strong> Open any website, press F12, go to Console, and type: <code>alert('I did it!')</code></p>
</div>`,
            summary: `<div class="ai-response">
<p>📌 <strong>Lesson Summary: JavaScript Intro</strong></p>
<ul>
<li><strong>What:</strong> Programming language for web interactivity</li>
<li><strong>Where:</strong> Browsers, servers, mobile apps</li>
<li><strong>Why:</strong> Makes websites dynamic and responsive</li>
<li><strong>How:</strong> Runs code when events happen (clicks, loading, etc.)</li>
</ul>
<p>🔑 <strong>Key Takeaway:</strong> JavaScript turns static pages into interactive experiences.</p>
</div>`
        },
        
        'js2': {
            title: 'Variables and Data Types',
            topic: 'Variables',
            explanations: {
                default: `<div class="ai-response">
<p><strong>Variables</strong> are containers that store data values in your program.</p>
<h4>Three Ways to Declare:</h4>
<ul>
<li><code>let</code> - for values that can change (age, score)</li>
<li><code>const</code> - for values that stay the same (birth year, name)</li>
<li><code>var</code> - old way, avoid using (has weird behavior)</li>
</ul>
<h4>Data Types:</h4>
<ul>
<li><strong>String:</strong> Text in quotes - <code>"Hello"</code></li>
<li><strong>Number:</strong> Any number - <code>25</code>, <code>3.14</code></li>
<li><strong>Boolean:</strong> true or false</li>
<li><strong>Array:</strong> List of values</li>
<li><strong>Object:</strong> Complex data with properties</li>
</ul>
</div>`,
                simple: `<div class="ai-response">
<p>Think of variables like <strong>labeled boxes</strong>:</p>
<ul>
<li>You put something in the box (a value)</li>
<li>You label it with a name (like "myAge")</li>
<li>You can look inside anytime to see what's there</li>
</ul>
<p>🎁 <code>let myAge = 10;</code> = "Create a box named myAge, put 10 inside"</p>
<p>🎁 <code>const myName = "Ahmed";</code> = "Create a permanent box that always has 'Ahmed'"</p>
</div>`,
                confused: `<div class="ai-response">
<p>Let me make this crystal clear:</p>
<blockquote>Variables = Storage containers with names</blockquote>
<p><strong>Real-life example:</strong></p>
<ul>
<li>You have a box labeled "Lunch Money"</li>
<li>Today it has 50 pounds</li>
<li>Tomorrow it might have 30 (after you buy something)</li>
</ul>
<p>In code: <code>let lunchMoney = 50;</code> then <code>lunchMoney = 30;</code></p>
<p>✅ <code>let</code> = can change | 🔒 <code>const</code> = cannot change</p>
</div>`
            },
            examples: `<div class="ai-response">
<p><strong>Variable Examples:</strong></p>
<pre>// String (text)
let name = "Ahmed";
let greeting = 'Hello!';

// Numbers
let age = 25;
let price = 19.99;

// Boolean (true/false)
let isStudent = true;
let hasLicense = false;

// Changing values
let score = 0;
score = 10;  // Now it's 10!
score = 20;  // Now it's 20!

// Const cannot change
const PI = 3.14;
// PI = 3.15;  // ❌ Error!</pre>
</div>`,
            summary: `<div class="ai-response">
<p>📌 <strong>Variables Summary</strong></p>
<table style="width:100%; margin:10px 0;">
<tr><td><code>let</code></td><td>Changeable values</td><td><code>let x = 5;</code></td></tr>
<tr><td><code>const</code></td><td>Fixed values</td><td><code const y = 10;</code></td></tr>
<tr><td><code>var</code></td><td>Old, avoid using</td><td>Don't use</td></tr>
</table>
<p><strong>Data Types:</strong> String, Number, Boolean, Array, Object</p>
<p>🔑 <strong>Rule:</strong> Use <code>const</code> by default, <code>let</code> only when needed.</p>
</div>`
        },
        
        'js3': {
            title: 'Functions',
            topic: 'Functions',
            explanations: {
                default: `<div class="ai-response">
<p><strong>Functions</strong> are reusable blocks of code that perform specific tasks.</p>
<h4>Why Use Functions?</h4>
<ul>
<li>Organize code into logical chunks</li>
<li>Avoid repeating the same code</li>
<li>Make programs easier to understand and fix</li>
</ul>
<h4>Function Structure:</h4>
<pre>function functionName(parameters) {
  // code to execute
  return result;  // optional
}</pre>
<h4>Key Terms:</h4>
<ul>
<li><strong>Parameter:</strong> Input the function expects</li>
<li><strong>Argument:</strong> Actual value you pass in</li>
<li><strong>Return:</strong> Output the function gives back</li>
</ul>
</div>`,
                simple: `<div class="ai-response">
<p>Think of functions like <strong>recipes</strong>:</p>
<ul>
<li>You write the recipe once (define the function)</li>
<li>Whenever you want that dish, you follow the recipe (call the function)</li>
<li>You can use the same recipe many times!</li>
</ul>
<p>🍳 <strong>Example:</strong></p>
<pre>function makeSandwich(bread, filling) {
  return bread + " with " + filling;
}

makeSandwich("white", "cheese");  // "white with cheese"
makeSandwich("brown", "turkey");  // "brown with turkey"</pre>
</div>`,
                confused: `<div class="ai-response">
<p>Let me explain functions simply:</p>
<blockquote>A function is a "mini-program" inside your program</blockquote>
<p><strong>Three Steps:</strong></p>
<ol>
<li><strong>Define:</strong> Write what the function does</li>
<li><strong>Call:</strong> Tell it to run</li>
<li><strong>Return:</strong> Get the result back</li>
</ol>
<p>🎯 <strong>Analogy:</strong> A function is like a vending machine:</p>
<ul>
<li>You press a button (call the function)</li>
<li>You put in money (pass arguments)</li>
<li>You get a snack (receive return value)</li>
</ul>
</div>`
            },
            examples: `<div class="ai-response">
<p><strong>Function Examples:</strong></p>
<pre>// Simple greeting function
function greet(name) {
  return "Hello, " + name + "!";
}
console.log(greet("Ahmed"));  // "Hello, Ahmed!"

// Calculator function
function add(a, b) {
  return a + b;
}
console.log(add(5, 3));  // 8

// Function without return
function showAlert(message) {
  alert(message);
}
showAlert("Welcome!");</pre>
<p>💡 <strong>Try:</strong> Create a function that multiplies two numbers!</p>
</div>`,
            summary: `<div class="ai-response">
<p>📌 <strong>Functions Summary</strong></p>
<ul>
<li><strong>Definition:</strong> <code>function name(params) { ... }</code></li>
<li><strong>Call:</strong> <code>name(arguments)</code></li>
<li><strong>Return:</strong> Sends value back to caller</li>
</ul>
<p><strong>Benefits:</strong></p>
<ul>
<li>✅ Reusable code</li>
<li>✅ Organized programs</li>
<li>✅ Easier debugging</li>
</ul>
<p>🔑 <strong>Remember:</strong> DRY - Don't Repeat Yourself!</p>
</div>`
        },
        
        // Python Basics
        'py1': {
            title: 'Introduction to Python',
            topic: 'Python Basics',
            explanations: {
                default: `<div class="ai-response">
<p><strong>Python</strong> is a powerful yet simple programming language - perfect for beginners!</p>
<h4>Why Python?</h4>
<ul>
<li>Reads almost like English</li>
<li>Less punctuation, more logic</li>
<li>Used everywhere: web, AI, data science, automation</li>
<li>Huge community and resources</li>
</ul>
<h4>Your First Program:</h4>
<pre>print("Hello, World!")</pre>
<p>That's it! No complicated setup needed.</p>
<p>⚠️ <strong>Important:</strong> Indentation (spaces at start of lines) matters in Python!</p>
</div>`,
                simple: `<div class="ai-response">
<p>Imagine telling a computer what to do. Other languages need lots of extra words and symbols. <strong>Python</strong> is like talking to a smart friend!</p>
<p>👋 Instead of saying:<br><code>public static void main(String[] args) { System.out.println("Hello"); }</code></p>
<p>👋 In Python you just say:<br><code>print("Hello")</code></p>
<p>It's clean, simple, and focuses on what you want to do!</p>
</div>`,
                confused: `<div class="ai-response">
<p>Let's simplify Python:</p>
<blockquote>Python = English that computers understand</blockquote>
<p><strong>Key differences from other languages:</strong></p>
<ul>
<li>No semicolons (;) at end of lines</li>
<li>No curly braces {} for blocks</li>
<li>Uses <strong>indentation</strong> (spaces) to organize code</li>
</ul>
<p>🎯 <strong>Think of it:</strong> Python trusts you to keep things tidy with spaces!</p>
<pre># This is Python
if age > 18:
    print("Adult")    # ← These spaces matter!
else:
    print("Child")    # ← Must line up!</pre>
</div>`
            },
            examples: `<div class="ai-response">
<p><strong>Python Examples:</strong></p>
<pre># Simple calculator
print(5 + 3)          # 8
print(10 - 4)         # 6
print(3 * 4)          # 12

# Working with text
name = "Python"
print("I love " + name)

# Multiple prints
print("Line 1")
print("Line 2")</pre>
<p>🎯 <strong>Exercise:</strong> Write a program that prints your name 3 times!</p>
</div>`,
            summary: `<div class="ai-response">
<p>📌 <strong>Python Introduction Summary</strong></p>
<ul>
<li><strong>What:</strong> Simple, readable programming language</li>
<li><strong>Syntax:</strong> Clean, minimal punctuation</li>
<li><strong>Rule #1:</strong> Indentation matters (usually 4 spaces)</li>
<li><strong>Command:</strong> <code>print()</code> shows output</li>
</ul>
<p>🔑 <strong>Key Takeaway:</strong> Python lets you focus on solving problems, not memorizing syntax rules.</p>
</div>`
        },
        
        'py2': {
            title: 'Python Variables & Input',
            topic: 'Python Variables',
            explanations: {
                default: `<div class="ai-response">
<p><strong>Variables in Python</strong> are flexible - no need to declare types!</p>
<h4>Creating Variables:</h4>
<pre>name = "Ahmed"      # String
age = 25            # Integer
height = 1.75       # Float
is_student = True   # Boolean</pre>
<h4>Getting User Input:</h4>
<pre>name = input("Enter your name: ")
print("Hello, " + name)</pre>
<h4>Comments (Notes in Code):</h4>
<pre># This is a comment - Python ignores it
# Use comments to explain your code!</pre>
<p>💡 <strong>Dynamic Typing:</strong> Python figures out the type automatically!</p>
</div>`,
                simple: `<div class="ai-response">
<p>In Python, creating a variable is like <strong>labeling a box</strong>:</p>
<pre>my_box = "toys"    # Put "toys" in a box called my_box
your_box = 100     # Put 100 in a box called your_box</pre>
<p>🎁 The cool part? Python automatically knows:</p>
<ul>
<li><code>"toys"</code> is text (string)</li>
<li><code>100</code> is a number (integer)</li>
</ul>
<p>You don't have to tell Python - it figures it out!</p>
</div>`,
                confused: `<div class="ai-response">
<p>Let me explain Python variables simply:</p>
<ol>
<li><strong>No declarations needed!</strong></li>
<li>Just write: <code>name = value</code></li>
<li>Python figures out what type it is</li>
</ol>
<p>🎯 <strong>Compare:</strong></p>
<pre>// JavaScript
let name = "Ahmed";
const age = 25;

# Python
name = "Ahmed"    # Same thing, shorter!
age = 25          # No 'let' or 'const'</pre>
<p><strong>Input() tip:</strong> It always returns text (string). Convert numbers with <code>int()</code> or <code>float()</code>!</p>
</div>`
            },
            examples: `<div class="ai-response">
<p><strong>Python Variable Examples:</strong></p>
<pre># Creating variables
first_name = "Ahmed"
last_name = "Ali"
full_name = first_name + " " + last_name

# User input program
print("Welcome!")
name = input("What's your name? ")
age = input("How old are you? ")
print("Hello " + name + "! You are " + age + " years old.")

# Number input (needs conversion)
num1 = int(input("First number: "))
num2 = int(input("Second number: "))
print("Sum:", num1 + num2)</pre>
</div>`,
            summary: `<div class="ai-response">
<p>📌 <strong>Python Variables Summary</strong></p>
<ul>
<li><strong>Create:</strong> <code>name = value</code> (no type declaration)</li>
<li><strong>Input:</strong> <code>input("prompt")</code> returns string</li>
<li><strong>Convert:</strong> <code>int()</code>, <code>float()</code>, <code>str()</code></li>
<li><strong>Comment:</strong> Use <code>#</code> for notes</li>
</ul>
<p>🔑 <strong>Remember:</strong> Python uses <strong>dynamic typing</strong> - types are figured out automatically!</p>
</div>`
        },
        
        // HTML/CSS
        'html1': {
            title: 'HTML Structure',
            topic: 'HTML',
            explanations: {
                default: `<div class="ai-response">
<p><strong>HTML</strong> (HyperText Markup Language) is the skeleton of web pages.</p>
<h4>Basic Document Structure:</h4>
<pre>&lt;!DOCTYPE html&gt;
&lt;html&gt;
  &lt;head&gt;
    &lt;title&gt;Page Title&lt;/title&gt;
  &lt;/head&gt;
  &lt;body&gt;
    &lt;h1&gt;Main Heading&lt;/h1&gt;
    &lt;p&gt;This is a paragraph.&lt;/p&gt;
  &lt;/body&gt;
&lt;/html&gt;</pre>
<h4>Key Tags:</h4>
<ul>
<li><code>&lt;html&gt;</code> - Root element</li>
<li><code>&lt;head&gt;</code> - Metadata (title, links, scripts)</li>
<li><code>&lt;body&gt;</code> - Visible content</li>
<li><code>&lt;h1&gt; to &lt;h6&gt;</code> - Headings</li>
<li><code>&lt;p&gt;</code> - Paragraphs</li>
</ul>
<p>🔍 Most tags need closing: <code>&lt;tag&gt;...&lt;/tag&gt;</code></p>
</div>`,
                simple: `<div class="ai-response">
<p>Think of HTML like a <strong>document outline</strong>:</p>
<ul>
<li><strong>Head:</strong> Title and secret stuff (like your name on a report)</li>
<li><strong>Body:</strong> All the actual content people see</li>
<li><strong>Tags:</strong> Labels that say "this is a heading" or "this is a paragraph"</li>
</ul>
<p>📄 <strong>Analogy:</strong> HTML is like the structure of a book:</p>
<pre>Cover (not in HTML)
Title Page (head)
Chapters & Text (body)</pre>
</div>`,
                confused: `<div class="ai-response">
<p>HTML simplified:</p>
<blockquote>HTML = Containers with labels</blockquote>
<p><strong>How it works:</strong></p>
<ol>
<li>You put content in a "box" (element)</li>
<li>You label the box (tag name)</li>
<li>Browser knows how to display it</li>
</ol>
<p>🎯 <strong>Example:</strong></p>
<pre>&lt;h1&gt;Hello&lt;/h1&gt;
  ↑       ↑
 Open   Close
  │       │
  └── Content ──┘</pre>
<p>Always close what you open! (except special tags like <code>&lt;img&gt;</code>)</p>
</div>`
            },
            examples: `<div class="ai-response">
<p><strong>HTML Examples:</strong></p>
<pre>&lt;!-- Headings --&gt;
&lt;h1&gt;Biggest Heading&lt;/h1&gt;
&lt;h2&gt;Smaller Heading&lt;/h2&gt;
&lt;h3&gt;Even Smaller&lt;/h3&gt;

&lt;!-- Text --&gt;
&lt;p&gt;This is a paragraph with &lt;strong&gt;bold&lt;/strong&gt; text.&lt;/p&gt;

&lt;!-- Links --&gt;
&lt;a href="https://google.com"&gt;Click me!&lt;/a&gt;

&lt;!-- Images --&gt;
&lt;img src="photo.jpg" alt="Description"&gt;

&lt;!-- Lists --&gt;
&lt;ul&gt;
  &lt;li&gt;Item 1&lt;/li&gt;
  &lt;li&gt;Item 2&lt;/li&gt;
&lt;/ul&gt;</pre>
</div>`,
            summary: `<div class="ai-response">
<p>📌 <strong>HTML Structure Summary</strong></p>
<ul>
<li><strong>Purpose:</strong> Structure/content of web pages</li>
<li><strong>Pattern:</strong> <code>&lt;tag&gt;content&lt;/tag&gt;</code></li>
<li><strong>Required:</strong> <code>html</code>, <code>head</code>, <code>body</code></li>
<li><strong>Common:</strong> <code>h1-h6</code>, <code>p</code>, <code>a</code>, <code>img</code>, <code>ul/li</code></li>
</ul>
<p>🔑 <strong>Rule:</strong> HTML = Structure | CSS = Style | JS = Behavior</p>
</div>`
        },
        
        'css1': {
            title: 'CSS Styling',
            topic: 'CSS',
            explanations: {
                default: `<div class="ai-response">
<p><strong>CSS</strong> (Cascading Style Sheets) makes websites beautiful!</p>
<h4>Three Ways to Select Elements:</h4>
<ul>
<li><strong>Element:</strong> <code>p { }</code> - all paragraphs</li>
<li><strong>Class:</strong> <code>.highlight { }</code> - elements with class="highlight"</li>
<li><strong>ID:</strong> <code>#header { }</code> - element with id="header"</li>
</ul>
<h4>The Box Model:</h4>
<p>Every element is a box with:</p>
<ul>
<li><strong>Content</strong> - the actual content</li>
<li><strong>Padding</strong> - space inside the box</li>
<li><strong>Border</strong> - the box edge</li>
<li><strong>Margin</strong> - space outside the box</li>
</ul>
<h4>Flexbox for Layouts:</h4>
<pre>.container {
  display: flex;
  justify-content: center;
  align-items: center;
}</pre>
</div>`,
                simple: `<div class="ai-response">
<p>If HTML is the skeleton, <strong>CSS is the clothes and makeup!</strong></p>
<p>🎨 <strong>Think of it like this:</strong></p>
<ul>
<li>HTML = naked mannequin</li>
<li>CSS = clothing, hairstyle, accessories</li>
</ul>
<p>🎯 <strong>Example:</strong></p>
<pre>/* Make all paragraphs blue and big */
p {
  color: blue;
  font-size: 20px;
}</pre>
<p>Classes let you style specific things. <code>.button</code> could make things look like buttons!</p>
</div>`,
                confused: `<div class="ai-response">
<p>CSS explained simply:</p>
<blockquote>CSS = Rules for how things should look</blockquote>
<p><strong>The Formula:</strong></p>
<pre>selector {
  property: value;
}</pre>
<p>🎯 <strong>Examples:</strong></p>
<pre>h1 { color: red; }           /* All h1 headings */
.warning { color: orange; }   /* Elements with class="warning" */
#logo { width: 100px; }       /* Element with id="logo" */</pre>
<p><strong>Box Model Memory Trick:</strong> Content → Padding → Border → Margin (like an onion!)</p>
</div>`
            },
            examples: `<div class="ai-response">
<p><strong>CSS Examples:</strong></p>
<pre>/* Styling text */
h1 {
  color: #333;
  font-family: Arial;
  text-align: center;
}

/* Making a button */
.button {
  background: blue;
  color: white;
  padding: 10px 20px;
  border-radius: 5px;
}

/* Flexbox layout */
.navbar {
  display: flex;
  justify-content: space-between;
}

/* Hover effects */
.button:hover {
  background: darkblue;
}</pre>
</div>`,
            summary: `<div class="ai-response">
<p>📌 <strong>CSS Summary</strong></p>
<ul>
<li><strong>Selectors:</strong> Element, Class (.), ID (#)</li>
<li><strong>Box Model:</strong> Content → Padding → Border → Margin</li>
<li><strong>Layout:</strong> Flexbox for modern designs</li>
<li><strong>Colors:</strong> Names, hex (#fff), rgb()</li>
</ul>
<p>🔑 <strong>Remember:</strong> Specificity matters! ID > Class > Element</p>
</div>`
        },
        
        // Machine Learning
        'ml1': {
            title: 'Introduction to Machine Learning',
            topic: 'Machine Learning',
            explanations: {
                default: `<div class="ai-response">
<p><strong>Machine Learning</strong> = Teaching computers to learn from data!</p>
<h4>How It Works:</h4>
<ol>
<li><strong>Data:</strong> Give the computer lots of examples</li>
<li><strong>Learning:</strong> Algorithm finds patterns</li>
<li><strong>Model:</strong> Creates a "brain" that understands</li>
<li><strong>Prediction:</strong> Model answers new questions</li>
</ol>
<h4>Two Main Types:</h4>
<ul>
<li><strong>Supervised:</strong> Learning from labeled examples (like flashcards)</li>
<li><strong>Unsupervised:</strong> Finding hidden patterns on its own</li>
</ul>
<p>🔧 Common tool: scikit-learn (Python library)</p>
</div>`,
                simple: `<div class="ai-response">
<p>Imagine teaching a child to recognize apples:</p>
<ul>
<li>Show them 100 apples → "This is an apple"</li>
<li>Show them 100 oranges → "This is not an apple"</li>
<li>Eventually, they can identify apples they've never seen!</li>
</ul>
<p>🤖 <strong>Machine Learning is the same!</strong> We show the computer thousands of examples, and it learns to recognize patterns.</p>
</div>`,
                confused: `<div class="ai-response">
<p>Machine Learning simplified:</p>
<blockquote>Traditional Programming: YOU write rules<br>Machine Learning: COMPUTER learns rules from data</blockquote>
<p><strong>Example - Spam Detection:</strong></p>
<ul>
<li><strong>Old way:</strong> Programmers write 1000s of rules about spam</li>
<li><strong>ML way:</strong> Show computer 10,000 spam & normal emails, it figures out the patterns itself!</li>
</ul>
<p>🎯 <strong>Key:</strong> More data = Smarter model!</p>
</div>`
            },
            examples: `<div class="ai-response">
<p><strong>ML Examples in Real Life:</strong></p>
<ul>
<li>📧 Gmail spam filter</li>
<li>🎬 Netflix recommendations</li>
<li>📱 Face recognition on phones</li>
<li>🚗 Self-driving cars</li>
<li>🏥 Disease diagnosis</li>
</ul>
<p><strong>Simple Python Example (scikit-learn):</strong></p>
<pre>from sklearn import tree

# Features: [weight, texture]
# 0 = smooth (apple), 1 = bumpy (orange)
features = [[140, 0], [130, 0], [150, 1], [170, 1]]
labels = ['apple', 'apple', 'orange', 'orange']

clf = tree.DecisionTreeClassifier()
clf = clf.fit(features, labels)

# Predict: 160g, bumpy
print(clf.predict([[160, 1]]))  # ['orange']</pre>
</div>`,
            summary: `<div class="ai-response">
<p>📌 <strong>Machine Learning Summary</strong></p>
<ul>
<li><strong>Goal:</strong> Computers learn from data, not explicit rules</li>
<li><strong>Types:</strong> Supervised (labeled data) vs Unsupervised (find patterns)</li>
<li><strong>Process:</strong> Data → Training → Model → Predictions</li>
<li><strong>Tool:</strong> scikit-learn for Python</li>
</ul>
<p>🔑 <strong>Key Insight:</strong> The computer finds patterns humans might miss!</p>
</div>`
        },
        
        'ml2': {
            title: 'Neural Networks & Deep Learning',
            topic: 'Neural Networks',
            explanations: {
                default: `<div class="ai-response">
<p><strong>Neural Networks</strong> = AI inspired by how brains work!</p>
<h4>Structure:</h4>
<ul>
<li><strong>Input Layer:</strong> Receives data (like eyes receiving light)</li>
<li><strong>Hidden Layers:</strong> Process information (like brain thinking)</li>
<li><strong>Output Layer:</strong> Gives answer (like making a decision)</li>
</ul>
<h4>How Neurons Work:</h4>
<p>Each "neuron" takes inputs, applies weights (importance), and passes result forward.</p>
<h4>Deep Learning:</h4>
<p>Neural networks with <strong>many hidden layers</strong> can learn incredibly complex patterns!</p>
</div>`,
                simple: `<div class="ai-response">
<p>Think of a neural network like a <strong>team of experts</strong>:</p>
<ul>
<li><strong>Input team:</strong> Looks at the raw data (like image pixels)</li>
<li><strong>Hidden experts:</strong> Each expert looks for something specific
  <ul>
    <li>Expert 1: "I spot edges and lines"</li>
    <li>Expert 2: "I recognize shapes"</li>
    <li>Expert 3: "I identify faces"</li>
  </ul>
</li>
<li><strong>Output team:</strong> Combines all expert opinions for final answer</li>
</ul>
<p>🧠 <strong>"Deep"</strong> just means we have many layers of experts!</p>
</div>`,
                confused: `<div class="ai-response">
<p>Neural Networks made simple:</p>
<blockquote>Neural Network = Math simulation of brain neurons</blockquote>
<p><strong>Step by Step:</strong></p>
<ol>
<li><strong>Input:</strong> Numbers go in (pixel values, data points)</li>
<li><strong>Weights:</strong> Each connection has importance (0.1, 0.8, -0.5)</li>
<li><strong>Math:</strong> Multiply inputs × weights, add them up</li>
<li><strong>Activation:</strong> "Should I fire or not?" decision</li>
<li><strong>Output:</strong> Pass result to next layer</li>
</ol>
<p>🎯 <strong>Training:</strong> Adjust weights until the network gets answers right!</p>
</div>`
            },
            examples: `<div class="ai-response">
<p><strong>Neural Network Applications:</strong></p>
<ul>
<li>🖼️ <strong>Image Recognition:</strong> Facebook auto-tagging faces</li>
<li>🗣️ <strong>Speech Recognition:</strong> Siri, Alexa understanding you</li>
<li>🌐 <strong>Translation:</strong> Google Translate</li>
<li>🎮 <strong>Games:</strong> AlphaGo beating world champions</li>
<li>🚗 <strong>Cars:</strong> Tesla autopilot</li>
</ul>
<p><strong>Key Concept:</strong> Each layer learns progressively complex features:</p>
<pre>Layer 1: Edges and corners
Layer 2: Shapes and textures  
Layer 3: Objects (eyes, wheels)
Layer 4: Complete things (faces, cars)</pre>
</div>`,
            summary: `<div class="ai-response">
<p>📌 <strong>Neural Networks Summary</strong></p>
<ul>
<li><strong>Inspiration:</strong> How biological brains work</li>
<li><strong>Structure:</strong> Input → Hidden Layers → Output</li>
<li><strong>Learning:</strong> Adjust weights through training</li>
<li><strong>Deep Learning:</strong> Many hidden layers = complex understanding</li>
</ul>
<p>🔑 <strong>Why Powerful:</strong> Can learn ANY pattern given enough data and layers!</p>
</div>`
        },
        
        // Ethical Hacking
        'hack1': {
            title: 'Ethical Hacking',
            topic: 'Cybersecurity',
            explanations: {
                default: `<div class="ai-response">
<p><strong>Ethical Hacking</strong> = Authorized security testing to find vulnerabilities before bad guys do!</p>
<h4>Types of Hackers:</h4>
<ul>
<li><strong>White Hat:</strong> Legal, permission-based testing (the good guys!)</li>
<li><strong>Black Hat:</strong> Illegal, malicious attacks (criminals)</li>
<li><strong>Grey Hat:</strong> In between - may hack without permission but report issues</li>
</ul>
<h4>The Process:</h4>
<ol>
<li>Get written permission (CRITICAL!)</li>
<li>Scan and find vulnerabilities</li>
<li>Test exploits safely</li>
<li>Report findings to organization</li>
<li>Help fix the issues</li>
</ol>
<p>⚠️ <strong>Without permission = CRIME!</strong></p>
</div>`,
                simple: `<div class="ai-response">
<p>Think of ethical hackers like <strong>security guards who think like thieves</strong>:</p>
<ul>
<li>They try to break in (with permission!)</li>
<li>Find weak spots in security</li>
<li>Tell the owner how to fix them</li>
<li>Protect against real criminals</li>
</ul>
<p>🏛️ <strong>Analogy:</strong> Like hiring a former bank robber to test your bank's security - they know all the tricks!</p>
</div>`,
                confused: `<div class="ai-response">
<p>Ethical hacking explained:</p>
<blockquote>Ethical Hacker = Professional security tester with permission</blockquote>
<p><strong>The Golden Rule:</strong></p>
<pre>✅ WITH permission = Ethical Hacking (legal job)
❌ WITHOUT permission = Criminal Hacking (illegal)</pre>
<p><strong>Why needed?</strong> Companies pay ethical hackers to find problems before criminals do. It's cheaper to fix bugs early than deal with a data breach!</p>
<p>💼 Average salary: $100,000+ per year</p>
</div>`
            },
            examples: `<div class="ai-response">
<p><strong>Real Ethical Hacking Scenarios:</strong></p>
<ul>
<li>🏢 Testing company WiFi security</li>
<li>🌐 Finding vulnerabilities in websites</li>
<li>📧 Testing if employees fall for phishing emails</li>
<li>🏥 Securing hospital patient data systems</li>
<li>🏦 Testing bank security systems</li>
</ul>
<p><strong>Famous Bug Bounty Programs:</strong></p>
<ul>
<li>Google: Up to $150,000 for critical bugs</li>
<li>Facebook: Millions paid to ethical hackers</li>
<li>Apple: $1M+ for iPhone security flaws</li>
</ul>
</div>`,
            summary: `<div class="ai-response">
<p>📌 <strong>Ethical Hacking Summary</strong></p>
<ul>
<li><strong>Purpose:</strong> Find security weaknesses legally</li>
<li><strong>Rule #1:</strong> Always get written permission first</li>
<li><strong>Types:</strong> White Hat (legal), Black Hat (illegal), Grey Hat (unclear)</li>
<li><strong>Career:</strong> High demand, good salary</li>
</ul>
<p>🔑 <strong>Remember:</strong> Permission makes it ethical hacking, not a crime!</p>
</div>`
        },
        
        'hack2': {
            title: 'Network Scanning',
            topic: 'Network Security',
            explanations: {
                default: `<div class="ai-response">
<p><strong>Network Scanning</strong> = Discovering devices and services on a network.</p>
<h4>What We Find:</h4>
<ul>
<li><strong>Open Ports:</strong> Doors into systems</li>
<li><strong>Running Services:</strong> Software accepting connections</li>
<li><strong>Operating Systems:</strong> What software the target runs</li>
<li><strong>Network Layout:</strong> How devices connect</li>
</ul>
<h4>Popular Tool: Nmap</h4>
<pre>nmap -sV target.com      # Find services and versions
nmap -O target.com         # Detect operating system
nmap -p- target.com        # Scan all 65,535 ports</pre>
<h4>Footprinting:</h4>
<p>Gathering information about a target before testing (Google, social media, DNS records)</p>
</div>`,
                simple: `<div class="ai-response">
<p>Think of network scanning like <strong>checking a building's locks and doors</strong>:</p>
<ul>
<li>You walk around the building (network)</li>
<li>You check every door (port) to see if it's locked</li>
<li>You note what type of lock (service) each door has</li>
<li>You write down your findings</li>
</ul>
<p>🚪 <strong>Analogy:</strong> Open port = unlocked door = potential way in!</p>
</div>`,
                confused: `<div class="ai-response">
<p>Network scanning explained simply:</p>
<blockquote>Port = Door | Service = What's behind the door | Scanning = Checking all doors</blockquote>
<p><strong>How it works:</strong></p>
<ol>
<li>Send a "knock" to each port (1-65,535)</li>
<li>If something responds, the port is open</li>
<li>Identify what service is running there</li>
<li>Check if the service has known weaknesses</li>
</ol>
<p>🎯 <strong>Goal:</strong> Find the easiest way an attacker might enter!</p>
<pre>Port 80 = Web server
Port 443 = Secure web
Port 22 = SSH (remote access)
Port 21 = FTP (file transfer)</pre>
</div>`
            },
            examples: `<div class="ai-response">
<p><strong>Nmap Command Examples:</strong></p>
<pre># Basic scan
nmap 192.168.1.1

# Scan with service detection
nmap -sV 192.168.1.1

# Scan specific ports
nmap -p 80,443,22 192.168.1.1

# Stealthy scan
nmap -sS 192.168.1.1

# Scan entire network
nmap 192.168.1.0/24</pre>
<p><strong>What You Might Find:</strong></p>
<ul>
<li>🟢 Open port 80 → Website running</li>
<li>🟡 Open port 22 → SSH access possible</li>
<li>🔴 Outdated software → Security risk!</li>
</ul>
</div>`,
            summary: `<div class="ai-response">
<p>📌 <strong>Network Scanning Summary</strong></p>
<ul>
<li><strong>Purpose:</strong> Discover network devices and services</li>
<li><strong>Tool:</strong> Nmap (industry standard)</li>
<li><strong>Finds:</strong> Open ports, services, OS types</li>
<li><strong>Footprinting:</strong> Info gathering before testing</li>
</ul>
<p>⚠️ <strong>Warning:</strong> Only scan networks you own or have explicit permission to test!</p>
</div>`
        },
        
        // Special responses
        confused_fallback: `<div class="ai-response">
<p>🤔 <strong>I see you're having trouble!</strong> Let me simplify:</p>
<blockquote>Learning to code is like learning a new language - it takes time and practice!</blockquote>
<p><strong>Here's what helps:</strong></p>
<ul>
<li>Break the problem into tiny steps</li>
<li>Try to explain it out loud (even to yourself)</li>
<li>Write down what you DO understand first</li>
<li>Look at examples in the lesson summary above</li>
</ul>
<p>💪 <strong>You've got this!</strong> Every expert was once a beginner.</p>
</div>`,
        
        example_fallback: `<div class="ai-response">
<p>💡 <strong>Here's a practical example:</strong></p>
<p>Check the <strong>AI Lesson Summary</strong> panel above the video for specific code examples for this lesson!</p>
<p><strong>Or try this approach:</strong></p>
<ol>
<li>Look at the code example</li>
<li>Type it yourself (don't copy-paste!)</li>
<li>Change one thing and see what happens</li>
<li>Experiment and learn by doing!</li>
</ol>
</div>`,
        
        greeting: `<div class="ai-response">
<p>👋 <strong>Hello! I'm your Lesson AI Assistant.</strong></p>
<p>I know about your current lesson and can help with:</p>
<ul>
<li>📚 Explaining concepts in simple terms</li>
<li>💻 Code examples and practice</li>
<li>🎯 Clarifying confusing parts</li>
<li>📝 Summarizing key points</li>
</ul>
<p>What would you like to know about this lesson?</p>
</div>`,
        
        help: `<div class="ai-response">
<p>🤖 <strong>How I can help you:</strong></p>
<ul>
<li><strong>Ask questions:</strong> "What does this mean?"</li>
<li><strong>Get examples:</strong> Click "مثال" or type "example"</li>
<li><strong>Simplify:</strong> Click "مش فاهم" or "Explain like I'm 5"</li>
<li><strong>Summarize:</strong> Click "لخص" for key points</li>
</ul>
<p>I'm connected to your current lesson, so I know what you're learning about!</p>
</div>`,
        
        fallback: `<div class="ai-response">
<p>🤔 That's an interesting question about this lesson!</p>
<p><strong>Here's what I suggest:</strong></p>
<ul>
<li>Check the <strong>AI Lesson Summary</strong> panel above the video</li>
<li>Review the lesson concepts section</li>
<li>Try the mini-quiz to test your understanding</li>
<li>Ask me something specific about a concept in this lesson</li>
</ul>
<p>What specific part would you like me to explain?</p>
</div>`
    },
    
    ar: {
        // JavaScript Arabic
        'js1': {
            title: 'مقدمة في JavaScript',
            topic: 'أساسيات JavaScript',
            explanations: {
                default: `<div class="ai-response">
<p><strong>JavaScript</strong> هي لغة البرمجة التي تجعل المواقع تفاعلية وديناميكية!</p>
<ul>
<li>تعمل في المتصفح (Chrome, Firefox, إلخ)</li>
<li>تجعل صفحات الويب تستجيب للنقرات والكتابة</li>
<li>يمكنها العمل على الخوادم باستخدام Node.js</li>
<li>ضرورية لتطوير الويب الحديث</li>
</ul>
<p>💡 <strong>فكر فيها كـ:</strong> العقل الذي يجلب الحياة للمواقع!</p>
</div>`,
                simple: `<div class="ai-response">
<p>تخيل أن الموقع كالدمية. <strong>HTML</strong> هو جسم الدمية، <strong>CSS</strong> هو ملابسها وألوانها، و <strong>JavaScript</strong> هي الخيوط التي تجعلها تتحرك!</p>
<p>بدون JavaScript، ستكون المواقع مثل الملصقات - صور ثابتة. مع JavaScript، تصبح مثل ألعاب الفيديو - يمكنك النقر والكتابة واللعب والتفاعل!</p>
</div>`,
                confused: `<div class="ai-response">
<p>لا تقلق! دعني أبسطها:</p>
<ol>
<li><strong>المواقع تحتاج 3 أشياء:</strong></li>
<li>الهيكل (HTML) - مثل هيكل المنزل</li>
<li>النمط (CSS) - مثل الطلاء والأثاث</li>
<li>السلوك (JavaScript) - مثل الكهرباء والأجهزة</li>
</ol>
<p>🎯 <strong>JavaScript = جزء "الفعل"</strong> - تجعل الأزرار تعمل، والنماذج تتحقق، والصفحات تتحدث بدون إعادة تحميل.</p>
</div>`
            },
            examples: `<div class="ai-response">
<p>إليك <strong>أمثلة عملية على JavaScript:</strong></p>
<pre>// إظهار رسالة منبثقة
alert('مرحباً!');

// تغيير نص في الصفحة
document.title = 'عنوان جديد';

// الاستجابة لزر
button.onclick = function() {
  console.log('تم النقر على الزر!');
};</pre>
<p>🎯 <strong>جرب هذا:</strong> افتح أي موقع، اضغط F12، اذهب إلى Console، واكتب: <code>alert('فعلتها!')</code></p>
</div>`,
            summary: `<div class="ai-response">
<p>📌 <strong>ملخص الدرس: مقدمة JavaScript</strong></p>
<ul>
<li><strong>ما هي:</strong> لغة برمجة لتفاعلية الويب</li>
<li><strong>أين:</strong> المتصفحات، الخوادم، تطبيقات الجوال</li>
<li><strong>لماذا:</strong> تجعل المواقع ديناميكية وتفاعلية</li>
<li><strong>كيف:</strong> تشغيل الكود عند الأحداث (نقرات، تحميل، إلخ)</li>
</ul>
<p>🔑 <strong>النقطة الرئيسية:</strong> JavaScript تحول الصفحات الثابتة إلى تجارب تفاعلية.</p>
</div>`
        },
        
        'js2': {
            title: 'المتغيرات وأنواع البيانات',
            topic: 'المتغيرات',
            explanations: {
                default: `<div class="ai-response">
<p><strong>المتغيرات</strong> هي حاويات لتخزين قيم البيانات في برنامجك.</p>
<h4>ثلاث طرق للإعلان:</h4>
<ul>
<li><code>let</code> - للقيم التي تتغير (عمر، نتيجة)</li>
<li><code>const</code> - للقيم الثابتة (سنة الميلاد، الاسم)</li>
<li><code>var</code> - الطريقة القديمة، تجنبها (سلوك غريب)</li>
</ul>
<h4>أنواع البيانات:</h4>
<ul>
<li><strong>String:</strong> نص بين علامات - <code>"مرحبا"</code></li>
<li><strong>Number:</strong> أي رقم - <code>25</code>، <code>3.14</code></li>
<li><strong>Boolean:</strong> صح أو خطأ</li>
<li><strong>Array:</strong> قائمة من القيم</li>
<li><strong>Object:</strong> بيانات معقدة مع خصائص</li>
</ul>
</div>`,
                simple: `<div class="ai-response">
<p>فكر في المتغيرات مثل <strong>صناديق مسماه:</strong></p>
<pre>my_box = "ألعاب"    # ضع "ألعاب" في صندوق اسمه my_box
your_box = 100     # ضع 100 في صندوق اسمه your_box</pre>
<p>🎁 الجزء الرائع؟ Python تعرف تلقائياً:</p>
<ul>
<li><code>"ألعاب"</code> هو نص (string)</li>
<li><code>100</code> هو رقم (integer)</li>
</ul>
<p>لا تحتاج لإخبار Python - تكتشف ذلك!</p>
</div>`,
                confused: `<div class="ai-response">
<p>دعني أوضح المتغيرات ببساطة:</p>
<blockquote>المتغيرات = حاويات تخزين بأسماء</blockquote>
<p><strong>مثال من الحياة:</strong></p>
<ul>
<li>لديك صندوق مسمى "مصروف الغداء"</li>
<li>اليوم به 50 جنيهاً</li>
<li>غداً قد يكون 30 (بعد الشراء)</li>
</ul>
<p>في الكود: <code>let lunchMoney = 50;</code> ثم <code>lunchMoney = 30;</code></p>
<p>✅ <code>let</code> = يمكن تغييره | 🔒 <code>const</code> = لا يمكن تغييره</p>
</div>`
            },
            examples: `<div class="ai-response">
<p><strong>أمثلة على المتغيرات:</strong></p>
<pre>// نص (String)
let name = "أحمد";
let greeting = 'مرحباً!';

// أرقام
let age = 25;
let price = 19.99;

// منطقي (true/false)
let isStudent = true;
let hasLicense = false;

// تغيير القيم
let score = 0;
score = 10;  // الآن هو 10!
score = 20;  // الآن هو 20!

// Const لا يتغير
const PI = 3.14;
// PI = 3.15;  // ❌ خطأ!</pre>
</div>`,
            summary: `<div class="ai-response">
<p>📌 <strong>ملخص المتغيرات</strong></p>
<table style="width:100%; margin:10px 0;">
<tr><td><code>let</code></td><td>قيم قابلة للتغيير</td><td><code>let x = 5;</code></td></tr>
<tr><td><code>const</code></td><td>قيم ثابتة</td><td><code>const y = 10;</code></td></tr>
<tr><td><code>var</code></td><td>قديم، تجنبه</td><td>لا تستخدم</td></tr>
</table>
<p><strong>أنواع البيانات:</strong> String، Number، Boolean، Array، Object</p>
<p>🔑 <strong>القاعدة:</strong> استخدم <code>const</code> افتراضياً، <code>let</code> فقط عند الحاجة.</p>
</div>`
        },
        
        'js3': {
            title: 'الدوال',
            topic: 'الدوال',
            explanations: {
                default: `<div class="ai-response">
<p><strong>الدوال</strong> هي كتل كود قابلة لإعادة الاستخدام تقوم بمهام محددة.</p>
<h4>لماذا نستخدم الدوال؟</h4>
<ul>
<li>تنظيم الكود في أجزاء منطقية</li>
<li>تجنب تكرار نفس الكود</li>
<li>جعل البرامج أسهل للفهم والإصلاح</li>
</ul>
<h4>هيكل الدالة:</h4>
<pre>function اسم الدالة(معاملات) {
  // الكود المنفذ
  return نتيجة;  // اختياري
}</pre>
<h4>المصطلحات الرئيسية:</h4>
<ul>
<li><strong>Parameter:</strong> المدخلات التي تتوقعها الدالة</li>
<li><strong>Argument:</strong> القيمة الفعلية التي تمررها</li>
<li><strong>Return:</strong> النتيجة التي تعيدها الدالة</li>
</ul>
</div>`,
                simple: `<div class="ai-response">
<p>فكر في الدوال مثل <strong>الوصفات:</strong></p>
<ul>
<li>تكتب الوصفة مرة واحدة (تعريف الدالة)</li>
<li>عندما تريد الطبق، تتبع الوصفة (استدعاء الدالة)</li>
<li>يمكنك استخدام نفس الوصفة مرات عديدة!</li>
</ul>
<p>🍳 <strong>مثال:</strong></p>
<pre>function makeSandwich(bread, filling) {
  return bread + " مع " + filling;
}

makeSandwich("أبيض", "جبن");  // "أبيض مع جبن"
makeSandwich("أسمر", "ديك رومي");  // "أسمر مع ديك رومي"</pre>
</div>`,
                confused: `<div class="ai-response">
<p>دعني أشرح الدوال ببساطة:</p>
<blockquote>الدالة = "برنامج مصغر" داخل برنامجك</blockquote>
<p><strong>ثلاث خطوات:</strong></p>
<ol>
<li><strong>تعريف:</strong> اكتب ما تفعله الدالة</li>
<li><strong>استدعاء:</strong> قل لها أن تعمل</li>
<li><strong>return:</strong> احصل على النتيجة</li>
</ol>
<p>🎯 <strong>تشبيه:</strong> الدالة مثل آلة بيع:</p>
<ul>
<li>تضغط زر (استدعاء الدالة)</li>
<li>تضع النقود (تمرير معاملات)</li>
<li>تحصل على وجبة خفيفة (استلام قيمة return)</li>
</ul>
</div>`
            },
            examples: `<div class="ai-response">
<p><strong>أمثلة على الدوال:</strong></p>
<pre>// دالة تحية بسيطة
function greet(name) {
  return "مرحباً، " + name + "!";
}
console.log(greet("أحمد"));  // "مرحباً، أحمد!"

// دالة حاسبة
function add(a, b) {
  return a + b;
}
console.log(add(5, 3));  // 8

// دالة بدون return
function showAlert(message) {
  alert(message);
}
showAlert("أهلاً بك!");</pre>
<p>💡 <strong>حاول:</strong> أنشئ دالة تضرب رقمين!</p>
</div>`,
            summary: `<div class="ai-response">
<p>📌 <strong>ملخص الدوال</strong></p>
<ul>
<li><strong>تعريف:</strong> <code>function name(params) { ... }</code></li>
<li><strong>استدعاء:</strong> <code>name(arguments)</code></li>
<li><strong>return:</strong> يرسل قيمة للمتصل</li>
</ul>
<p><strong>الفوائد:</strong></p>
<ul>
<li>✅ كود قابل لإعادة الاستخدام</li>
<li>✅ برامج منظمة</li>
<li>✅ أسهل في التصحيح</li>
</ul>
<p>🔑 <strong>تذكر:</strong> DRY - لا تكرر نفسك!</p>
</div>`
        },
        
        // Python Arabic
        'py1': {
            title: 'مقدمة في Python',
            topic: 'أساسيات Python',
            explanations: {
                default: `<div class="ai-response">
<p><strong>Python</strong> هي لغة برمجة قوية وبسيطة - مثالية للمبتدئين!</p>
<h4>لماذا Python؟</h4>
<ul>
<li>تقرأ تقريباً مثل الإنجليزية</li>
<li>أقل علامات ترقيم، أكثر منطق</li>
<li>تُستخدم في كل مكان: الويب، الذكاء الاصطناعي، علوم البيانات</li>
<li>مجتمع ضخم وموارد</li>
</ul>
<h4>أول برنامج لك:</h4>
<pre>print("Hello, World!")</pre>
<p>هذا كل شيء! لا إعداد معقد مطلوب.</p>
<p>⚠️ <strong>مهم:</strong> المسافة البادئة (المسافات في بداية الأسطر) مهمة في Python!</p>
</div>`,
                simple: `<div class="ai-response">
<p>تخيل أنك تخبر الحاسوب ما يفعله. اللغات الأخرى تحتاج كلمات وعلامات إضافية. <strong>Python</strong> مثل التحدث مع صديق ذكي!</p>
<p>👋 بدلاً من:<br><code>public static void main(String[] args) { System.out.println("Hello"); }</code></p>
<p>👋 في Python تقول:<br><code>print("Hello")</code></p>
<p>نظيف، بسيط، يركز على ما تريد فعله!</p>
</div>`,
                confused: `<div class="ai-response">
<p>دعني أبسط Python:</p>
<blockquote>Python = إنجليزية يفهمها الحاسوب</blockquote>
<p><strong>الاختلافات الرئيسية عن اللغات الأخرى:</strong></p>
<ul>
<li>لا فواصل منقوطة (;) في نهاية الأسطر</li>
<li>لا أقواس معقوطة {} للكتل</li>
<li>يستخدم <strong>المسافة البادئة</strong> (المسافات) لتنظيم الكود</li>
</ul>
<p>🎯 <strong>فكر فيها:</strong> Python يثق بك في إبقاء الأشياء مرتبة بالمسافات!</p>
<pre># هذا هو Python
if age > 18:
    print("بالغ")    # ← هذه المسافات مهمة!
else:
    print("طفل")    # ← يجب أن تكون متساوية!</pre>
</div>`
            },
            examples: `<div class="ai-response">
<p><strong>أمثلة على Python:</strong></p>
<pre># حاسبة بسيطة
print(5 + 3)          # 8
print(10 - 4)         # 6
print(3 * 4)          # 12

# العمل مع النص
name = "Python"
print("أنا أحب " + name)

# طباعات متعددة
print("سطر 1")
print("سطر 2")</pre>
<p>🎯 <strong>تمرين:</strong> اكتب برنامجاً يطبع اسمك 3 مرات!</p>
</div>`,
            summary: `<div class="ai-response">
<p>📌 <strong>ملخص مقدمة Python</strong></p>
<ul>
<li><strong>ما هي:</strong> لغة برمجة بسيطة وقابلة للقراءة</li>
<li><strong>الصياغة:</strong> نظيفة، علامات ترقيم قليلة</li>
<li><strong>القاعدة #1:</strong> المسافة البادئة مهمة (عادة 4 مسافات)</li>
<li><strong>الأمر:</strong> <code>print()</code> يظهر الإخراج</li>
</ul>
<p>🔑 <strong>النقطة الرئيسية:</strong> Python يتيح لك التركيز على حل المشكلات، وليس حفظ قواعد الصياغة.</p>
</div>`
        },
        
        'py2': {
            title: 'متغيرات Python والإدخال',
            topic: 'متغيرات Python',
            explanations: {
                default: `<div class="ai-response">
<p><strong>المتغيرات في Python</strong> مرنة - لا حاجة لإعلان الأنواع!</p>
<h4>إنشاء متغيرات:</h4>
<pre>name = "أحمد"      # String
age = 25            # Integer
height = 1.75       # Float
is_student = True   # Boolean</pre>
<h4>الحصول على إدخال المستخدم:</h4>
<pre>name = input("أدخل اسمك: ")
print("مرحباً، " + name)</pre>
<h4>التعليقات (ملاحظات في الكود):</h4>
<pre># هذا تعليق - Python يتجاهله
# استخدم التعليقات لشرح كودك!</pre>
<p>💡 <strong>الكتابة الديناميكية:</strong> Python يكتشف النوع تلقائياً!</p>
</div>`,
                simple: `<div class="ai-response">
<p>في Python، إنشاء متغير مثل <strong>تسمية صندوق:</strong></p>
<pre>my_box = "ألعاب"    # ضع "ألعاب" في صندوق اسمه my_box
your_box = 100     # ضع 100 في صندوق اسمه your_box</pre>
<p>🎁 الجزء الرائع؟ Python يعرف تلقائياً:</p>
<ul>
<li><code>"ألعاب"</code> هو نص (string)</li>
<li><code>100</code> هو رقم (integer)</li>
</ul>
<p>لا تحتاج لإخبار Python - يكتشف ذلك!</p>
</div>`,
                confused: `<div class="ai-response">
<p>دعني أشرح متغيرات Python ببساطة:</p>
<ol>
<li><strong>لا حاجة لإعلانات!</strong></li>
<li>فقط اكتب: <code>name = value</code></li>
<li>Python يكتشف النوع تلقائياً</li>
</ol>
<p>🎯 <strong>المقارنة:</strong></p>
<pre>// JavaScript
let name = "أحمد";
const age = 25;

# Python
name = "أحمد"    # نفس الشيء، أقصر!
age = 25          # لا 'let' أو 'const'</pre>
<p><strong>نصيحة input():</strong> تعيد دائماً نصاً (string). حول الأرقام بـ <code>int()</code> أو <code>float()</code>!</p>
</div>`
            },
            examples: `<div class="ai-response">
<p><strong>أمثلة على متغيرات Python:</strong></p>
<pre># إنشاء متغيرات
first_name = "أحمد"
last_name = "علي"
full_name = first_name + " " + last_name

# برنامج إدخال المستخدم
print("أهلاً بك!")
name = input("ما اسمك؟ ")
age = input("كم عمرك؟ ")
print("مرحباً " + name + "! عمرك " + age + " سنة.")

# إدخال رقم (يحتاج تحويل)
num1 = int(input("الرقم الأول: "))
num2 = int(input("الرقم الثاني: "))
print("المجموع:", num1 + num2)</pre>
</div>`,
            summary: `<div class="ai-response">
<p>📌 <strong>ملخص متغيرات Python</strong></p>
<ul>
<li><strong>الإنشاء:</strong> <code>name = value</code> (بدون إعلان نوع)</li>
<li><strong>الإدخال:</strong> <code>input("prompt")</code> يرجع string</li>
<li><strong>التحويل:</strong> <code>int()</code>، <code>float()</code>، <code>str()</code></li>
<li><strong>التعليق:</strong> استخدم <code>#</code> للملاحظات</li>
</ul>
<p>🔑 <strong>تذكر:</strong> Python يستخدم <strong>الكتابة الديناميكية</strong> - الأنواع تُكتشف تلقائياً!</p>
</div>`
        },
        
        // Special Arabic responses
        confused_fallback: `<div class="ai-response">
<p>🤔 <strong>أرى أنك تواجه صعوبة!</strong> دعني أبسط:</p>
<blockquote>تعلم البرمجة مثل تعلم لغة جديدة - يحتاج وقت وممارسة!</blockquote>
<p><strong>إليك ما يساعد:</strong></p>
<ul>
<li>قسّم المشكلة إلى خطوات صغيرة</li>
<li>حاول شرحها بصوت عالٍ (حتى لنفسك)</li>
<li>اكتب ما تفهمه أولاً</li>
<li>انظر إلى الأمثلة في ملخص الدرس أعلاه</li>
</ul>
<p>💪 <strong>أنت قادر على ذلك!</strong> كل خبير كان مبتدئاً ذات يوم.</p>
</div>`,
        
        example_fallback: `<div class="ai-response">
<p>💡 <strong>إليك مثال عملي:</strong></p>
<p>تحقق من لوحة <strong>ملخص الدرس AI</strong> أعلى الفيديو للأمثلة الخاصة بهذا الدرس!</p>
<p><strong>أو جرب هذا النهج:</strong></p>
<ol>
<li>انظر إلى مثال الكود</li>
<li>اكتبه بنفسك (لا تنسخ والصق!)</li>
<li>غيّر شيئاً واحداً وانظر ماذا يحدث</li>
<li>جرب وتعلم بالممارسة!</li>
</ol>
</div>`,
        
        greeting: `<div class="ai-response">
<p>👋 <strong>مرحباً! أنا مساعد درس AI.</strong></p>
<p>أعرف عن درسك الحالي ويمكنني المساعدة في:</p>
<ul>
<li>📚 شرح المفاهيم ببساطة</li>
<li>💻 أمثلة برمجية والتمرين</li>
<li>🎯 توضيح الأجزاء المحيرة</li>
<li>📝 تلخيص النقاط الرئيسية</li>
</ul>
<p>ماذا تريد أن تعرف عن هذا الدرس؟</p>
</div>`,
        
        help: `<div class="ai-response">
<p>🤖 <strong>كيف يمكنني مساعدتك:</strong></p>
<ul>
<li><strong>اسأل أسئلة:</strong> "ماذا يعني هذا؟"</li>
<li><strong>احصل على أمثلة:</strong> اضغط "مثال" أو اكتب "example"</li>
<li><strong>بسّط:</strong> اضغط "مش فاهم" أو "Explain like I'm 5"</li>
<li><strong>تلخيص:</strong> اضغط "لخص" للنقاط الرئيسية</li>
</ul>
<p>أنا متصل بدرسك الحالي، لذا أعرف ما تتعلمه!</p>
</div>`,
        
        fallback: `<div class="ai-response">
<p>🤔 هذا سؤال مثير حول هذا الدرس!</p>
<p><strong>إليك ما أقترحه:</strong></p>
<ul>
<li>تحقق من لوحة <strong>ملخص الدرس AI</strong> أعلى الفيديو</li>
<li>راجع قسم مفاهيم الدرس</li>
<li>جرب الاختبار المصغر لاختبار فهمك</li>
<li>اسألني عن شيء محدد في هذا الدرس</li>
</ul>
<p>أي جزء محدد تريد أن أشرحه؟</p>
</div>`
    }
};

// Chat state
let chatState = {
    isOpen: false,
    messages: JSON.parse(localStorage.getItem(AI_CONFIG.STORAGE_KEY)) || [],
    currentContext: null
};

// Initialize chat
document.addEventListener('DOMContentLoaded', () => {
    initChat();
});

function initChat() {
    const messagesContainer = document.getElementById('chat-messages');
    if (!messagesContainer) return;

    // Load chat history
    if (chatState.messages.length === 0) {
        // Show welcome message
        const welcomeHTML = `
            <div class="chat-welcome">
                <i class="fas fa-robot"></i>
                <h5>${getChatText('welcome_title')}</h5>
                <p>${getChatText('welcome_desc')}</p>
            </div>
        `;
        messagesContainer.innerHTML = welcomeHTML;
    } else {
        renderChatHistory();
    }

    // Update context when view changes
    updateChatContext();

    // Test backend connection
    console.log('🔌 Testing backend connection...');
    testConnection().then(connected => {
        if (connected) {
            console.log('✅ Backend connection successful! AI is ready.');
        } else {
            console.error('❌ Backend connection failed!');
            console.log('💡 To fix:');
            console.log('   1. Run: npm start');
            console.log('   2. Open: http://localhost:3000');
        }
    });
}

function getChatText(key) {
    const texts = {
        en: {
            welcome_title: 'AI Assistant',
            welcome_desc: 'Ask me anything about your current lesson. I\'m here to help you learn!',
            placeholder: 'Ask me anything...',
            typing: 'AI is typing...'
        },
        ar: {
            welcome_title: 'المساعد الذكي',
            welcome_desc: 'اسألني أي شيء عن درسك الحالي. أنا هنا لمساعدتك في التعلم!',
            placeholder: 'اسألني أي شيء...',
            typing: 'الذكاء الاصطناعي يكتب...'
        }
    };
    return texts[state.language || 'en'][key];
}

function toggleChat() {
    const container = document.getElementById('chat-container');
    const toggleBtn = document.getElementById('chat-toggle-btn');
    const notification = document.getElementById('chat-notification');
    
    if (!container) return;
    
    chatState.isOpen = !chatState.isOpen;
    
    if (chatState.isOpen) {
        container.classList.add('open');
        toggleBtn.classList.add('active');
        notification.classList.remove('show');
        
        // Focus input
        setTimeout(() => {
            const input = document.getElementById('chat-input');
            if (input) input.focus();
        }, 300);
        
        // Scroll to bottom
        scrollToBottom();
    } else {
        container.classList.remove('open');
        toggleBtn.classList.remove('active');
    }
}

function handleChatKeypress(event) {
    if (event.key === 'Enter') {
        sendChatMessage();
    }
}

async function sendChatMessage() {
    console.log('🔥 SEND CHAT MESSAGE CALLED');

    const input = document.getElementById('chat-input');
    if (!input) {
        console.error('❌ Input element not found');
        return;
    }

    const text = input.value.trim();
    console.log('📝 User message:', text);

    if (!text) {
        console.log('⚠️ Empty message, ignoring');
        return;
    }

    // Add user message
    addMessage(text, 'user');
    input.value = '';

    // Show typing indicator
    showTyping(true);

    // Get AI response from API
    try {
        console.log('🚀 Calling getAIReply...');
        const response = await getAIReply(text);
        console.log('✅ Got response:', response);
        showTyping(false);
        addMessage(response, 'ai');
    } catch (error) {
        console.error('❌ ERROR in sendChatMessage:', error);
        showTyping(false);
        const isArabic = state.language === 'arabic';
        addMessage(
            isArabic
                ? '❌ خطأ: ' + error.message
                : '❌ Error: ' + error.message,
            'ai'
        );
    }
}

function addMessage(text, sender) {
    const message = {
        text,
        sender,
        timestamp: new Date().toISOString(),
        id: Date.now()
    };
    
    chatState.messages.push(message);
    
    // Limit history
    if (chatState.messages.length > AI_CONFIG.MAX_HISTORY) {
        chatState.messages = chatState.messages.slice(-AI_CONFIG.MAX_HISTORY);
    }
    
    // Save to localStorage
    localStorage.setItem(AI_CONFIG.STORAGE_KEY, JSON.stringify(chatState.messages));
    
    // Render message
    renderMessage(message);
    scrollToBottom();
}

function renderMessage(message) {
    const container = document.getElementById('chat-messages');
    if (!container) return;
    
    // Remove welcome message if exists
    const welcome = container.querySelector('.chat-welcome');
    if (welcome) welcome.remove();
    
    const time = new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    const messageHTML = `
        <div class="chat-message ${message.sender}">
            <div class="message-bubble">${formatMessageText(message.text)}</div>
            <div class="message-time">${time}</div>
        </div>
    `;
    
    container.insertAdjacentHTML('beforeend', messageHTML);
}

function renderChatHistory() {
    const container = document.getElementById('chat-messages');
    if (!container) return;
    
    container.innerHTML = '';
    chatState.messages.forEach(msg => renderMessage(msg));
}

function formatMessageText(text) {
    // If text already contains HTML (like our AI responses), return as-is
    if (text.includes('<div class="ai-response">') || text.includes('<p>') || text.includes('<ul>')) {
        return text;
    }
    
    // Convert markdown-style formatting to HTML for plain text
    return text
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\*(.*?)\*/g, '<em>$1</em>')
        .replace(/`([^`]+)`/g, '<code>$1</code>')
        .replace(/```([\s\S]*?)```/g, '<pre>$1</pre>')
        .replace(/\n/g, '<br>');
}

function showTyping(show) {
    const typing = document.getElementById('chat-typing');
    if (typing) {
        typing.classList.toggle('show', show);
    }
}

function scrollToBottom() {
    const container = document.getElementById('chat-messages');
    if (container) {
        container.scrollTop = container.scrollHeight;
    }
}

function clearChat() {
    if (!confirm(getChatText('clear_confirm') || 'Clear all messages?')) return;
    
    chatState.messages = [];
    localStorage.removeItem(AI_CONFIG.STORAGE_KEY);
    
    const container = document.getElementById('chat-messages');
    if (container) {
        const welcomeHTML = `
            <div class="chat-welcome">
                <i class="fas fa-robot"></i>
                <h5>${getChatText('welcome_title')}</h5>
                <p>${getChatText('welcome_desc')}</p>
            </div>
        `;
        container.innerHTML = welcomeHTML;
    }
}

function updateChatContext() {
    // Set current lesson context for smarter responses
    const lessonId = getCurrentLessonId();
    const course = COURSES[state.currentTrack]?.find(c => c.id === state.currentCourse);
    const lesson = course?.lessons[state.currentLesson];
    
    chatState.currentContext = {
        track: state.currentTrack,
        course: state.currentCourse,
        lesson: state.currentLesson,
        lessonId: lessonId,
        courseTitle: course?.title || '',
        lessonTitle: lesson?.title || ''
    };
    
    // Update chat header context
    const chatContext = document.getElementById('chat-context');
    if (chatContext && lesson) {
        const isArabic = state.language === 'arabic';
        const lessonTitle = isArabic && lesson.titleAr ? lesson.titleAr : lesson.title;
        chatContext.textContent = isArabic 
            ? `الدرس: ${lessonTitle}` 
            : `Lesson: ${lessonTitle}`;
    }
    
    // Update input placeholder
    const input = document.getElementById('chat-input');
    if (input) {
        input.placeholder = getChatText('placeholder');
    }
}

function getCurrentLessonId() {
    if (!state.currentTrack || !state.currentCourse) return null;
    const course = COURSES[state.currentTrack]?.find(c => c.id === state.currentCourse);
    if (!course || !course.lessons[state.currentLesson]) return null;
    return course.lessons[state.currentLesson].id;
}

// ===== VIDEO-AWARE AI FEATURES =====
function getQuickQuestions(lessonId, lessonTitle) {
    const isArabic = state.language === 'arabic';
    
    // Lesson-specific quick questions
    const questions = {
        'js1': isArabic ? [
            { q: 'إيه الفرق بين JavaScript و Java؟', icon: 'fa-code' },
            { q: 'أنا ليه محتاج أتعلم JavaScript؟', icon: 'fa-question' },
            { q: 'الجزء ده صعب، اشرحه تاني', icon: 'fa-redo' }
        ] : [
            { q: 'What\'s the difference between JS and Java?', icon: 'fa-code' },
            { q: 'Why should I learn JavaScript?', icon: 'fa-question' },
            { q: 'This part is hard, explain again', icon: 'fa-redo' }
        ],
        'js2': isArabic ? [
            { q: 'إيه الفرق بين let و const؟', icon: 'fa-code' },
            { q: 'متغير var ليه مش كويس؟', icon: 'fa-exclamation' },
            { q: 'أنواع البيانات إيه الفرق بينهم؟', icon: 'fa-database' }
        ] : [
            { q: 'What\'s the difference between let and const?', icon: 'fa-code' },
            { q: 'Why is var not good to use?', icon: 'fa-exclamation' },
            { q: 'Explain data types differences', icon: 'fa-database' }
        ],
        'js3': isArabic ? [
            { q: 'الدالة function ليه مهمة؟', icon: 'fa-cogs' },
            { q: 'إيه الفرق بين parameter و argument؟', icon: 'fa-exchange-alt' },
            { q: 'امتى استخدم return؟', icon: 'fa-undo' }
        ] : [
            { q: 'Why are functions important?', icon: 'fa-cogs' },
            { q: 'What\'s the difference between parameter and argument?', icon: 'fa-exchange-alt' },
            { q: 'When do I use return?', icon: 'fa-undo' }
        ],
        'py1': isArabic ? [
            { q: 'Python ليه سهلة للمبتدئين؟', icon: 'fa-smile' },
            { q: 'print() بتعمل إيه بالظبط؟', icon: 'fa-print' },
            { q: 'المسافة البادئة مهمة ليه؟', icon: 'fa-indent' }
        ] : [
            { q: 'Why is Python good for beginners?', icon: 'fa-smile' },
            { q: 'What exactly does print() do?', icon: 'fa-print' },
            { q: 'Why is indentation important?', icon: 'fa-indent' }
        ],
        'py2': isArabic ? [
            { q: 'input() بترجع إيه؟', icon: 'fa-keyboard' },
            { q: 'الكتابة الديناميكية يعني إيه؟', icon: 'fa-magic' },
            { q: 'التعليقات ليه مهمة؟', icon: 'fa-comment' }
        ] : [
            { q: 'What does input() return?', icon: 'fa-keyboard' },
            { q: 'What is dynamic typing?', icon: 'fa-magic' },
            { q: 'Why are comments important?', icon: 'fa-comment' }
        ],
        'html1': isArabic ? [
            { q: 'وسوم HTML ليه لازم أقفلها؟', icon: 'fa-tags' },
            { q: 'head و body إيه الفرق؟', icon: 'fa-sitemap' },
            { q: 'title ظاهر فين في الصفحة؟', icon: 'fa-heading' }
        ] : [
            { q: 'Why must HTML tags be closed?', icon: 'fa-tags' },
            { q: 'What\'s the difference between head and body?', icon: 'fa-sitemap' },
            { q: 'Where does title appear?', icon: 'fa-heading' }
        ],
        'css1': isArabic ? [
            { q: 'الـ class و id إيه الفرق؟', icon: 'fa-fingerprint' },
            { q: 'Box Model يعني إيه؟', icon: 'fa-cube' },
            { q: 'Flexbox بيسهل إيه؟', icon: 'fa-th' }
        ] : [
            { q: 'What\'s the difference between class and id?', icon: 'fa-fingerprint' },
            { q: 'What is the Box Model?', icon: 'fa-cube' },
            { q: 'What does Flexbox make easier?', icon: 'fa-th' }
        ],
        'ml1': isArabic ? [
            { q: 'التعلم الموجه يعني إيه؟', icon: 'fa-graduation-cap' },
            { q: 'الـ Model بيتكون إزاي؟', icon: 'fa-cube' },
            { q: 'scikit-learn بتعمل إيه؟', icon: 'fa-wrench' }
        ] : [
            { q: 'What is supervised learning?', icon: 'fa-graduation-cap' },
            { q: 'How is a model created?', icon: 'fa-cube' },
            { q: 'What does scikit-learn do?', icon: 'fa-wrench' }
        ],
        'ml2': isArabic ? [
            { q: 'الشبكات العصبية شبه المخ إزاي؟', icon: 'fa-brain' },
            { q: 'الطبقات Hidden بتعمل إيه؟', icon: 'fa-layer-group' },
            { q: 'Deep Learning يعني إيه؟', icon: 'fa-arrow-down' }
        ] : [
            { q: 'How are neural networks like brains?', icon: 'fa-brain' },
            { q: 'What do hidden layers do?', icon: 'fa-layer-group' },
            { q: 'What is Deep Learning?', icon: 'fa-arrow-down' }
        ],
        'hack1': isArabic ? [
            { q: 'White Hat يعني إيه؟', icon: 'fa-hat-cowboy' },
            { q: 'ليه محتاج إذن كتابي؟', icon: 'fa-file-signature' },
            { q: 'Vulnerability يعني إيه؟', icon: 'fa-unlock-alt' }
        ] : [
            { q: 'What is a White Hat?', icon: 'fa-hat-cowboy' },
            { q: 'Why do I need written permission?', icon: 'fa-file-signature' },
            { q: 'What is a vulnerability?', icon: 'fa-unlock-alt' }
        ],
        'hack2': isArabic ? [
            { q: 'Nmap بتعمل إيه بالظبط؟', icon: 'fa-network-wired' },
            { q: 'الـ Ports المفتوحة خطر إزاي؟', icon: 'fa-door-open' },
            { q: 'Footprinting يعني إيه؟', icon: 'fa-shoe-prints' }
        ] : [
            { q: 'What exactly does Nmap do?', icon: 'fa-network-wired' },
            { q: 'How are open ports dangerous?', icon: 'fa-door-open' },
            { q: 'What is footprinting?', icon: 'fa-shoe-prints' }
        ]
    };
    
    const lessonQuestions = questions[lessonId] || (isArabic ? [
        { q: 'اشرحلي الجزء ده', icon: 'fa-book-open' },
        { q: 'عندي سؤال', icon: 'fa-question-circle' },
        { q: 'مثال عملي', icon: 'fa-code' }
    ] : [
        { q: 'Explain this part', icon: 'fa-book-open' },
        { q: 'I have a question', icon: 'fa-question-circle' },
        { q: 'Give me an example', icon: 'fa-code' }
    ]);
    
    return lessonQuestions.map(q => `
        <button class="quick-question-btn" onclick="sendQuickQuestion('${escapeHtml(q.q)}')">
            <i class="fas ${q.icon}"></i>
            <span>${q.q}</span>
        </button>
    `).join('');
}

function escapeHtml(text) {
    return text.replace(/'/g, "\\'").replace(/"/g, '\\"');
}

function sendQuickQuestion(question) {
    // Open chat
    if (!chatState.isOpen) {
        toggleChat();
    }
    
    // Send the question
    const input = document.getElementById('chat-input');
    if (input) {
        input.value = question;
        sendChatMessage();
    }
}

function askAboutVideo(lessonId, lessonTitle) {
    // Open chat with context about current video
    if (!chatState.isOpen) {
        toggleChat();
    }
    
    const isArabic = state.language === 'arabic';
    const contextMessage = isArabic 
        ? `أنا بشاهد درس "${lessonTitle}" - ` 
        : `I'm watching "${lessonTitle}" - `;
    
    const input = document.getElementById('chat-input');
    if (input) {
        input.value = contextMessage;
        input.focus();
    }
    
    // Show notification toast
    showToast(isArabic ? 'اكتب سؤالك عن الفيديو...' : 'Type your question about the video...', 'success');
}

// ===== REAL AI API INTEGRATION =====

// Detect user's special intent from message
function detectSpecialIntent(message) {
    const lowerMsg = message.toLowerCase().trim();

    // Confused / Don't understand
    if (['مش فاهم', 'ما فهمت', 'صعب', 'معقد', 'confused', 'hard', 'difficult', 'dont understand'].some(p => lowerMsg.includes(p))) {
        return 'confused';
    }

    // Example request
    if (['مثال', 'example', 'show me', 'give example', 'اعطني مثال'].some(p => lowerMsg.includes(p))) {
        return 'example';
    }

    // Summary request
    if (['لخص', 'ملخص', 'summary', 'summarize', 'tl;dr', 'أعطني ملخص'].some(p => lowerMsg.includes(p))) {
        return 'summarize';
    }

    // Detailed explanation
    if (['اشرح بالتفصيل', 'اكتر', 'more details', 'detailed', 'deep explanation', 'شرح تفصيلي'].some(p => lowerMsg.includes(p))) {
        return 'detailed';
    }

    return null;
}

// Get current lesson data for context
function getCurrentLessonContext() {
    const course = COURSES[state.currentTrack]?.find(c => c.id === state.currentCourse);
    const lesson = course?.lessons[state.currentLesson];

    if (!lesson) return null;

    const isArabic = state.language === 'arabic';

    return {
        courseTitle: isArabic && course.titleAr ? course.titleAr : course.title,
        lessonTitle: isArabic && lesson.titleAr ? lesson.titleAr : lesson.title,
        lessonDescription: isArabic && lesson.descriptionAr ? lesson.descriptionAr : (lesson.description || ''),
        videoTopic: isArabic && lesson.topicAr ? lesson.topicAr : (lesson.topic || ''),
        transcript: lesson.transcript || null,
        language: state.language,
        lessonId: lesson.id
    };
}

// EMERGENCY DEBUG - Raw fetch test
window.debugFetch = async function() {
    console.log('🚨 EMERGENCY DEBUG FETCH');
    console.log('========================');

    try {
        console.log('1. Testing basic connection to /api/test...');
        const testResponse = await fetch('http://localhost:3000/api/test', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ message: 'TEST', lessonTitle: 'TEST' })
        });
        console.log('   Response status:', testResponse.status);
        const testData = await testResponse.json();
        console.log('   Response data:', testData);

        console.log('\n2. Testing /api/chat...');
        const chatResponse = await fetch('http://localhost:3000/api/chat', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                message: 'Hello from debug',
                courseTitle: 'Test Course',
                lessonTitle: 'Test Lesson',
                language: 'english'
            })
        });
        console.log('   Response status:', chatResponse.status);
        const chatData = await chatResponse.json();
        console.log('   Response data:', chatData);

        console.log('\n✅ DEBUG COMPLETE - Check server terminal for logs');

    } catch (error) {
        console.error('❌ DEBUG FAILED:', error);
        console.log('\n💡 CHECK:');
        console.log('   1. Is server running? (npm start)');
        console.log('   2. Are you on http://localhost:3000? (not file://)');
        console.log('   3. Check Windows Firewall');
    }
};

// Manual test function - call from browser console: testAI()
window.testAI = async function() {
    console.log('🧪 MANUAL AI TEST');
    console.log('==================');

    // Test 1: Connection
    console.log('\n1️⃣ Testing connection...');
    const connected = await testConnection();
    if (!connected) {
        console.error('❌ Connection test failed. Fix this first.');
        return;
    }

    // Test 2: Context
    console.log('\n2️⃣ Checking lesson context...');
    const context = getCurrentLessonContext();
    console.log('Context:', context);
    if (!context) {
        console.error('❌ No lesson context. Open a video lesson first.');
        return;
    }

    // Test 3: AI Response
    console.log('\n3️⃣ Testing AI response...');
    const testMessage = context.language === 'arabic' ? 'مرحبا' : 'hello';
    console.log('Sending test message:', testMessage);

    try {
        const reply = await getAIReply(testMessage);
        console.log('✅ AI Response:', reply);
        console.log('\n🎉 All tests passed! AI is working.');
    } catch (error) {
        console.error('❌ AI test failed:', error);
    }
};

// Test function - use this first to verify connection!
async function testConnection() {
    console.log('🧪 Testing connection to backend...');

    try {
        const response = await fetch('http://localhost:3000/api/test', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                message: 'Hello from frontend',
                lessonTitle: 'Test Lesson'
            })
        });

        console.log('📡 Response status:', response.status);

        if (!response.ok) {
            console.error('❌ HTTP Error:', response.status);
            return false;
        }

        const data = await response.json();
        console.log('✅ Test successful:', data);
        return true;

    } catch (error) {
        console.error('❌ Connection failed:', error);
        console.log('💡 Make sure server is running: npm start');
        console.log('💡 Make sure you\'re accessing via http://localhost:3000, not file://');
        return false;
    }
}

// Main AI reply function - calls backend API
async function getAIReply(userMessage) {
    console.log('🤖 Getting AI reply for:', userMessage);

    const context = getCurrentLessonContext();
    console.log('📚 Lesson context:', context);

    // If no lesson context, return error message
    if (!context) {
        console.warn('⚠️ No lesson context available');
        return state.language === 'arabic'
            ? 'السؤال ده مش واضح في الدرس الحالي، وضحه أكتر أو اسأل عن جزء من الفيديو'
            : 'This question isn\'t clear in the current lesson. Clarify it more or ask about a specific part of the video.';
    }

    // Detect special intent
    const specialIntent = detectSpecialIntent(userMessage);
    console.log('🎯 Detected intent:', specialIntent);

    // Prepare request body
    const requestBody = {
        message: userMessage,
        courseTitle: context.courseTitle,
        lessonTitle: context.lessonTitle,
        lessonDescription: context.lessonDescription,
        transcript: context.transcript,
        language: context.language,
        specialIntent: specialIntent
    };
    console.log('📤 Sending to backend:', requestBody);

    try {
        const response = await fetch('http://localhost:3000/api/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(requestBody)
        });

        console.log('📡 Response status:', response.status);

        if (!response.ok) {
            const errorText = await response.text();
            console.error('❌ HTTP Error:', response.status, errorText);
            throw new Error(`HTTP error! status: ${response.status}`);
        }

        const data = await response.json();
        console.log('📥 Received from backend:', data);

        if (data.success) {
            console.log('✅ AI reply received successfully');
            return data.reply;
        } else {
            console.error('❌ Backend returned error:', data.error);
            throw new Error(data.error || 'AI response failed');
        }

    } catch (error) {
        console.error('❌ Fetch Error:', error);
        console.log('💡 Troubleshooting:');
        console.log('   1. Is server running? (npm start)');
        console.log('   2. Are you on http://localhost:3000? (not file://)');
        console.log('   3. Check browser console for CORS errors');

        // Return clear error message
        return state.language === 'arabic'
            ? '❌ عذراً، لا يمكن الاتصال بالسيرفر. تأكد أنه يعمل على http://localhost:3000'
            : '❌ Sorry, cannot connect to server. Make sure it\'s running on http://localhost:3000';
    }
}

// Send smart prompt (Explain like I'm 5, Summarize, Key Points)
async function sendSmartPrompt(promptType) {
    const isArabic = state.language === 'arabic';
    let userMessage;

    switch(promptType) {
        case 'explain_simple':
            userMessage = isArabic ? 'اشرح لي ببساطة شديدة كأنني طفل في الخامسة' : 'Explain to me very simply like I\'m 5 years old';
            break;
        case 'summarize':
            userMessage = isArabic ? 'لخص لي هذا الدرس' : 'Summarize this lesson for me';
            break;
        case 'key_points':
            userMessage = isArabic ? 'ما هي النقاط الرئيسية؟' : 'What are the key points?';
            break;
        default:
            userMessage = isArabic ? 'اشرح لي هذا الدرس' : 'Explain this lesson to me';
    }

    // Open chat if closed
    if (!chatState.isOpen) {
        toggleChat();
    }

    // Add user message
    addMessage(userMessage, 'user');

    // Show typing
    showTyping(true);

    // Get AI response
    try {
        const response = await getAIReply(userMessage);
        showTyping(false);
        addMessage(response, 'ai');
    } catch (error) {
        showTyping(false);
        addMessage(
            isArabic
                ? 'عذراً، حدث خطأ. حاول مرة أخرى.'
                : 'Sorry, an error occurred. Please try again.',
            'ai'
        );
    }
}

// Send quick chip (مش فاهم, مثال, لخص, etc.)
async function sendQuickChip(text) {
    if (!chatState.isOpen) {
        toggleChat();
    }

    // Add user message
    addMessage(text, 'user');

    // Show typing
    showTyping(true);

    // Get AI response
    try {
        const response = await getAIReply(text);
        showTyping(false);
        addMessage(response, 'ai');
    } catch (error) {
        showTyping(false);
        const isArabic = state.language === 'arabic';
        addMessage(
            isArabic
                ? 'عذراً، حدث خطأ. حاول مرة أخرى.'
                : 'Sorry, an error occurred. Please try again.',
            'ai'
        );
    }
}

// Update context when view changes
const originalShowPlayer = showPlayer;
showPlayer = function(trackId, courseId, lessonIndex = 0) {
    originalShowPlayer(trackId, courseId, lessonIndex);
    updateChatContext();
};

// Start app when DOM is ready
document.addEventListener('DOMContentLoaded', init);
