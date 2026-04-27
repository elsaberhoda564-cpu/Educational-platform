// 1. بيانات الدروس
const lessons = [
    { title: "أساسيات HTML", desc: "تعلم كيف تبني هيكل موقعك الأول." },
    { title: "تنسيق CSS", desc: "اجعل موقعك يبدو جميلاً وجذاباً." },
    { title: "تفاعل JS", desc: "أضف الروح والحركة لصفحات الويب." }
];

// وظيفة لعرض الدروس تلقائياً
function loadLessons() {
    const grid = document.getElementById('lessons-grid');
    lessons.forEach(lesson => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `<h3>${lesson.title}</h3><p>${lesson.desc}</p>`;
        grid.appendChild(card);
    });
}

// 2. نظام اختبار مصغر
const quizData = [
    { q: "ما هي لغة هيكلة الويب؟", options: ["HTML", "PHP"], a: "HTML" },
    { q: "ما هي لغة البرمجة التي تعمل في المتصفح؟", options: ["Java", "JavaScript"], a: "JavaScript" }
];

let currentQ = 0;

function startQuiz() {
    const questionEl = document.getElementById('quiz-question');
    const optionsEl = document.getElementById('quiz-options');
    const btn = document.getElementById('quiz-btn');

    btn.style.display = 'none'; // إخفاء زر البدء
    
    if (currentQ < quizData.length) {
        questionEl.innerText = quizData[currentQ].q;
        optionsEl.innerHTML = '';
        
        quizData[currentQ].options.forEach(opt => {
            const optBtn = document.createElement('button');
            optBtn.innerText = opt;
            optBtn.onclick = () => checkAnswer(opt);
            optionsEl.appendChild(optBtn);
        });
    } else {
        questionEl.innerText = "أحسنت! أكملت الاختبار بنجاح.";
        optionsEl.innerHTML = '';
        btn.innerText = "إعادة الاختبار";
        btn.style.display = 'inline-block';
        currentQ = 0;
    }
}

function checkAnswer(selected) {
    if (selected === quizData[currentQ].a) {
        alert("إجابة صحيحة!");
    } else {
        alert("حاول مرة أخرى.");
    }
    currentQ++;
    startQuiz();
}

// تشغيل الوظائف عند تحميل الصفحة
window.onload = loadLessons;