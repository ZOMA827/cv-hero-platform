/**
 * CV HERO ENGINE - Logic v6.3 (PRO MAX - Custom Upload UI & Word Break Fix)
 */

// ==========================================
// 1. إعدادات الترجمة الشاملة
// ==========================================
const config = {
    ar: { 
        dir: "rtl", btn_export: "📄 تصدير PDF", btn_back: "العودة للمتجر", btn_preview: "معاينة", studio_mode: "وضع الاستوديو", ai_suggestions: "اقتراحات الذكاء الاصطناعي:", btn_upload: "اختر صورة من جهازك...",
        s_summary: "الملخص المهني", s_edu: "التعليم", s_work: "الخبرة المهنية", s_skills: "المهارات", s_tech_skills: "تقنية:", s_soft_skills: "ناعمة:", s_proj: "المشاريع", s_certs: "الشهادات", s_langs: "اللغات", s_intern: "التدريب المهني", s_achieve: "الإنجازات والجوائز", s_volun: "العمل التطوعي", s_hobbies: "الهوايات", s_digital: "المهارات الرقمية", s_refs: "المراجع", s_pubs: "المنشورات العلمية", s_conf: "المؤتمرات",
        t_personal: "1. المعلومات الشخصية", ph_photo: "الصورة الشخصية", ph_name: "الاسم الكامل", ph_phone: "رقم الهاتف", ph_email: "البريد الإلكتروني", ph_loc: "المدينة، الدولة", ph_nat: "الجنسية", ph_dob: "تاريخ الميلاد", ph_link: "رابط لينكدإن", ph_git: "رابط جيتهاب", ph_port: "رابط البورتفوليو",
        t_summary: "2. الملخص المهني", ph_summary: "اكتب كلمة (مثال: javascript) لترى سحر الذكاء الاصطناعي...", t_edu: "3. التعليم", ph_edu: "اسم الجامعة \nالدرجة العلمية \nالتاريخ...", t_work: "4. الخبرة", ph_work: "اسم الشركة \nالمسمى الوظيفي...", t_skills: "5. المهارات", ph_tech: "مهارات تقنية (مفصولة بفاصلة)", ph_soft: "مهارات ناعمة (مفصولة بفاصلة)", t_proj: "6. المشاريع", t_certs: "7. الشهادات", t_langs: "8. اللغات", t_intern: "9. التدريب", t_achieve: "10. الإنجازات", t_volun: "11. التطوع", t_hobbies: "12. الهوايات", t_digital: "13. مهارات رقمية", t_refs: "14. المراجع", t_pubs: "15. المنشورات", t_conf: "16. المؤتمرات"
    },
    en: { 
        dir: "ltr", btn_export: "📄 Export PDF", btn_back: "Back to Store", btn_preview: "Preview", studio_mode: "Studio Mode", ai_suggestions: "AI Suggestions:", btn_upload: "Choose an image...",
        s_summary: "Summary", s_edu: "Education", s_work: "Experience", s_skills: "Skills", s_tech_skills: "Tech:", s_soft_skills: "Soft:", s_proj: "Projects", s_certs: "Certifications", s_langs: "Languages", s_intern: "Internships", s_achieve: "Achievements", s_volun: "Volunteer Work", s_hobbies: "Hobbies", s_digital: "Digital Skills", s_refs: "References", s_pubs: "Publications", s_conf: "Conferences",
        t_personal: "1. Personal Info", ph_photo: "Profile Photo", ph_name: "Full Name", ph_phone: "Phone Number", ph_email: "Email Address", ph_loc: "City, Country", ph_nat: "Nationality", ph_dob: "Date of Birth", ph_link: "LinkedIn URL", ph_git: "GitHub URL", ph_port: "Portfolio URL",
        t_summary: "2. Summary", ph_summary: "Write a keyword (e.g. javascript) to see AI magic...", t_edu: "3. Education", ph_edu: "Institution \nDegree \nDate...", t_work: "4. Work Experience", ph_work: "Company \nJob Title...", t_skills: "5. Skills", ph_tech: "Tech Skills (comma separated)", ph_soft: "Soft Skills (comma separated)", t_proj: "6. Projects", t_certs: "7. Certifications", t_langs: "8. Languages", t_intern: "9. Internships", t_achieve: "10. Achievements", t_volun: "11. Volunteer", t_hobbies: "12. Hobbies", t_digital: "13. Digital Skills", t_refs: "14. References", t_pubs: "15. Publications", t_conf: "16. Conferences"
    },
    fr: { 
        dir: "ltr", btn_export: "📄 Exporter PDF", btn_back: "Boutique", btn_preview: "Aperçu", studio_mode: "Mode Studio", ai_suggestions: "Suggestions de l'IA:", btn_upload: "Choisir une image...",
        s_summary: "Profil", s_edu: "Éducation", s_work: "Expérience", s_skills: "Compétences", s_tech_skills: "Tech:", s_soft_skills: "Soft:", s_proj: "Projets", s_certs: "Certifications", s_langs: "Langues", s_intern: "Stages", s_achieve: "Réalisations", s_volun: "Bénévolat", s_hobbies: "Loisirs", s_digital: "Comp. Numériques", s_refs: "Références", s_pubs: "Publications", s_conf: "Conférences",
        t_personal: "1. Infos Personnelles", ph_photo: "Photo de profil", ph_name: "Nom Complet", ph_phone: "Téléphone", ph_email: "Email", ph_loc: "Ville, Pays", ph_nat: "Nationalité", ph_dob: "Date de Naissance", ph_link: "Lien LinkedIn", ph_git: "Lien GitHub", ph_port: "Lien Portfolio",
        t_summary: "2. Profil", ph_summary: "Écrivez un mot (ex: javascript) pour l'IA...", t_edu: "3. Éducation", ph_edu: "Institution \nDiplôme...", t_work: "4. Expérience", ph_work: "Entreprise \nPoste...", t_skills: "5. Compétences", ph_tech: "Compétences techniques", ph_soft: "Compétences interpersonnelles", t_proj: "6. Projets", t_certs: "7. Certifications", t_langs: "8. Langues", t_intern: "9. Stages", t_achieve: "10. Réalisations", t_volun: "11. Bénévolat", t_hobbies: "12. Loisirs", t_digital: "13. Comp. Numériques", t_refs: "14. Références", t_pubs: "15. Publications", t_conf: "16. Conférences"
    }
};

const svgIcon = '<svg class="w-5 h-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h7"></path></svg>';

const formStructure = [
    { id: 'personal', title: '1. المعلومات الشخصية', icon: svgIcon, i18nTitle: 't_personal', fields: [{ ref: 'photo', type: 'file', ph: 'الصورة الشخصية', i18nPh: 'ph_photo' }, { ref: 'name', type: 'text', ph: 'الاسم الكامل', i18nPh: 'ph_name' }, { ref: 'phone', type: 'text', ph: 'رقم الهاتف', i18nPh: 'ph_phone' }, { ref: 'email', type: 'text', ph: 'البريد الإلكتروني', i18nPh: 'ph_email' }, { ref: 'location', type: 'text', ph: 'المدينة، الدولة', i18nPh: 'ph_loc' }, { ref: 'nationality', type: 'text', ph: 'الجنسية', i18nPh: 'ph_nat' }, { ref: 'dob', type: 'text', ph: 'تاريخ الميلاد', i18nPh: 'ph_dob' }, { ref: 'linkedin', type: 'text', ph: 'رابط LinkedIn', i18nPh: 'ph_link' }, { ref: 'github', type: 'text', ph: 'رابط GitHub', i18nPh: 'ph_git' }, { ref: 'portfolio', type: 'text', ph: 'رابط الموقع', i18nPh: 'ph_port' }]},
    { id: 'summary', title: '2. الملخص المهني', icon: svgIcon, i18nTitle: 't_summary', type: 'textarea', ref: 'summary', ph: 'اكتب كلمة (مثال: javascript) لترى سحر الذكاء الاصطناعي...', i18nPh: 'ph_summary' },
    { id: 'education', title: '3. التعليم', icon: svgIcon, i18nTitle: 't_edu', type: 'textarea', ref: 'education', ph: 'الجامعة \nالدرجة...', i18nPh: 'ph_edu' },
    { id: 'work', title: '4. الخبرة المهنية', icon: svgIcon, i18nTitle: 't_work', type: 'textarea', ref: 'work', ph: 'اسم الشركة \nالمنصب...', i18nPh: 'ph_work' },
    { id: 'skills', title: '5. المهارات', icon: svgIcon, i18nTitle: 't_skills', fields: [{ ref: 'skills_tech', type: 'text', ph: 'مهارات تقنية', i18nPh: 'ph_tech' }, { ref: 'skills_soft', type: 'text', ph: 'مهارات ناعمة', i18nPh: 'ph_soft' }]},
    { id: 'projects', title: '6. المشاريع', icon: svgIcon, i18nTitle: 't_proj', type: 'textarea', ref: 'projects' },
    { id: 'certs', title: '7. الشهادات', icon: svgIcon, i18nTitle: 't_certs', type: 'textarea', ref: 'certs' },
    { id: 'langs', title: '8. اللغات', icon: svgIcon, i18nTitle: 't_langs', type: 'textarea', ref: 'langs' },
    { id: 'intern', title: '9. التدريب المهني', icon: svgIcon, i18nTitle: 't_intern', type: 'textarea', ref: 'intern' },
    { id: 'achieve', title: '10. الإنجازات والجوائز', icon: svgIcon, i18nTitle: 't_achieve', type: 'textarea', ref: 'achieve' },
    { id: 'volun', title: '11. العمل التطوعي', icon: svgIcon, i18nTitle: 't_volun', type: 'textarea', ref: 'volun' },
    { id: 'hobbies', title: '12. الهوايات والاهتمامات', icon: svgIcon, i18nTitle: 't_hobbies', type: 'textarea', ref: 'hobbies' },
    { id: 'digital', title: '13. المهارات الرقمية', icon: svgIcon, i18nTitle: 't_digital', type: 'textarea', ref: 'digital' },
    { id: 'refs', title: '14. المراجع', icon: svgIcon, i18nTitle: 't_refs', type: 'textarea', ref: 'refs' },
    { id: 'pubs', title: '15. المنشورات العلمية', icon: svgIcon, i18nTitle: 't_pubs', type: 'textarea', ref: 'pubs' },
    { id: 'conf', title: '16. المؤتمرات', icon: svgIcon, i18nTitle: 't_conf', type: 'textarea', ref: 'conf' }
];

window.toggleMobilePreview = function() {
    const mainView = document.getElementById('preview-main');
    const closeBtn = document.querySelector('.close-preview-btn');
    mainView.classList.toggle('mobile-preview-active');
    
    if(mainView.classList.contains('mobile-preview-active')) {
        closeBtn.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    } else {
        closeBtn.classList.add('hidden');
        document.body.style.overflow = 'auto';
    }
};

function updateLanguage(lang) {
    const data = config[lang];
    if (!data) return;
    
    localStorage.setItem('cv_hero_lang', lang);
    document.getElementById('html-root').setAttribute('dir', data.dir);
    
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (data[key]) el.innerText = data[key];
    });

    document.querySelectorAll('[data-i18n-title]').forEach(el => {
        const key = el.getAttribute('data-i18n-title');
        if (data[key]) el.innerText = data[key];
    });

    document.querySelectorAll('[data-i18n-ph]').forEach(el => {
        const key = el.getAttribute('data-i18n-ph');
        if (data[key]) el.setAttribute('placeholder', data[key]);
    });
}

let aiDictionary = {
    "flutter": ["Built cross-platform applications with high performance.", "Integrated Firebase Authentication.", "Customized complex UI widgets."],
    "javascript": ["Developed interactive web elements using ES6+.", "Handled asynchronous API calls.", "Optimized DOM manipulation."],
    "react": ["Developed single-page applications using React Hooks.", "Managed global state using Redux Toolkit."]
};

fetch('../src/data/dictionary.json')
    .then(res => res.json())
    .then(data => { if(data.skills_suggestions) aiDictionary = data.skills_suggestions; })
    .catch(() => console.log('يتم استخدام القاموس الداخلي المؤقت.'));

function triggerAI(ref, value) {
    const suggContainer = document.getElementById('suggestions-container');
    const aiButtonsBox = document.getElementById('ai-buttons');
    aiButtonsBox.innerHTML = '';
    
    const words = value.toLowerCase().split(/[\s,\n]+/);
    const lastWord = words[words.length - 1];
    
    if (lastWord.length < 2) {
        suggContainer.classList.add('hidden');
        return;
    }

    let foundMatch = false;
    Object.keys(aiDictionary).forEach(keyword => {
        if (keyword.includes(lastWord) || lastWord.includes(keyword)) {
            foundMatch = true;
            suggContainer.classList.remove('hidden');
            
            aiDictionary[keyword].forEach(sentence => {
                const btn = document.createElement('button');
                btn.className = "text-xs bg-white hover:bg-indigo-600 text-indigo-700 hover:text-white px-3 py-2 rounded-md transition-all border border-indigo-200 text-right shadow-sm w-full font-medium";
                btn.innerText = "✨ " + sentence;
                btn.onclick = () => {
                    const inputField = document.querySelector(`[data-ref="${ref}"]`);
                    const separator = inputField.value.trim() ? "\n• " : "• ";
                    inputField.value = inputField.value.replace(new RegExp(lastWord + "$"), '') + separator + sentence;
                    
                    localStorage.setItem(`cv_data_${ref}`, inputField.value);
                    renderValueToPaper(ref, inputField.value);
                    suggContainer.classList.add('hidden');
                };
                aiButtonsBox.appendChild(btn);
            });
        }
    });
    
    if(!foundMatch) suggContainer.classList.add('hidden');
}

function renderValueToPaper(ref, value) {
    const viewEl = document.getElementById(`view-${ref}`);
    if(viewEl) {
        if (ref === 'skills_tech' || ref === 'skills_soft') {
            const tags = value.split(',').filter(t => t.trim() !== "");
            viewEl.innerHTML = tags.map(tag => `<span class="skill-tag px-2 py-0.5 text-[11px] font-bold m-0.5 inline-block">${tag.trim()}</span>`).join('');
        }
        else if (['phone', 'email', 'location', 'nationality', 'dob'].includes(ref)) {
            viewEl.innerText = value ? `• ${value} ` : '';
        } else {
            viewEl.innerText = value;
        }
    }

    const parentSec = document.getElementById(`sec-${ref}`);
    if(parentSec) parentSec.classList.toggle('active', value.trim().length > 0);
    
    if(ref === 'skills_tech' || ref === 'skills_soft') {
        const tInput = document.querySelector('[data-ref="skills_tech"]');
        const sInput = document.querySelector('[data-ref="skills_soft"]');
        const t = tInput ? tInput.value : '';
        const s = sInput ? sInput.value : '';
        const skillsSec = document.getElementById('sec-skills');
        if(skillsSec) skillsSec.classList.toggle('active', (t.trim() || s.trim()));
    }
}

document.addEventListener('DOMContentLoaded', () => {
    
    const editorContainer = document.getElementById('editor-sections');
    formStructure.forEach((sec, index) => {
        let html = `<details class="bg-white rounded-lg shadow-sm border border-slate-200 overflow-hidden" ${index === 0 ? 'open' : ''}>
            <summary class="bg-slate-800 text-white p-3 font-bold flex items-center gap-3 select-none hover:bg-slate-700">
                ${sec.icon} <span data-i18n-title="${sec.i18nTitle}">${sec.title}</span>
            </summary>
            <div class="p-4 flex flex-col gap-3">`;
        
        if (sec.type === 'textarea') {
            html += `<textarea data-ref="${sec.ref}" data-i18n-ph="${sec.i18nPh || ''}" placeholder="${sec.ph || ''}" rows="4" class="input-style"></textarea>`;
        } else {
            sec.fields.forEach(f => {
                if(f.type === 'file') {
                    // تصميم الزر الاحترافي لرفع الصورة
                    html += `
                    <div class="mb-1">
                        <label class="text-xs font-bold text-slate-500 block mb-1" data-i18n-title="${f.i18nPh}">${f.ph}</label>
                        <input type="file" id="file-${f.ref}" data-ref="${f.ref}" accept="image/*" class="hidden">
                        <label for="file-${f.ref}" class="w-full flex items-center justify-center gap-2 bg-slate-100 border border-slate-300 border-dashed rounded-md p-3 text-slate-600 font-bold text-sm cursor-pointer hover:bg-blue-50 hover:text-blue-600 hover:border-blue-300 transition-all">
                            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12"></path></svg>
                            <span id="label-text-${f.ref}" data-i18n="btn_upload">اختر صورة من جهازك...</span>
                        </label>
                    </div>`;
                } else {
                    html += `<input type="text" data-ref="${f.ref}" data-i18n-ph="${f.i18nPh || ''}" placeholder="${f.ph || ''}" class="input-style">`;
                }
            });
        }
        html += `</div></details>`;
        editorContainer.innerHTML += html;
    });

    const savedTheme = localStorage.getItem('cv_hero_theme') || 'modern';
    const cvPaper = document.getElementById('cv-preview');
    if (cvPaper) {
        cvPaper.classList.remove('theme-modern', 'theme-classic', 'theme-creative', 'theme-minimal', 'theme-elegant', 'theme-tech');
        cvPaper.classList.add(`theme-${savedTheme}`);
    }
    
    const savedLang = localStorage.getItem('cv_hero_lang') || 'ar';
    const langSelector = document.getElementById('language-selector');
    if(langSelector) {
        langSelector.value = savedLang;
        updateLanguage(savedLang);
        langSelector.addEventListener('change', (e) => updateLanguage(e.target.value));
    } else {
        updateLanguage(savedLang);
    }

    document.querySelectorAll('[data-ref]').forEach(input => {
        const ref = input.getAttribute('data-ref');
        
        const savedData = localStorage.getItem(`cv_data_${ref}`);
        if(savedData && ref !== 'photo') {
            input.value = savedData;
            renderValueToPaper(ref, savedData); 
        }

        input.addEventListener('change', (e) => {
            if (ref === 'photo') {
                const file = e.target.files[0];
                if (file) {
                    // تغيير نص الزر لاسم الصورة المرفوعة
                    const labelText = document.getElementById(`label-text-${ref}`);
                    if(labelText) labelText.innerText = file.name;

                    const r = new FileReader();
                    r.onload = ev => { 
                        document.getElementById('view-photo').src = ev.target.result; 
                        document.getElementById('view-photo').classList.remove('hidden'); 
                    };
                    r.readAsDataURL(file);
                }
            }
        });

        input.addEventListener('input', (e) => {
            const value = e.target.value;
            
            if (ref !== 'photo') {
                localStorage.setItem(`cv_data_${ref}`, value);
            }
            
            if (['skills_tech', 'summary', 'work'].includes(ref)) {
                triggerAI(ref, value);
            }

            if (ref !== 'photo') {
               renderValueToPaper(ref, value);
            }
        });
    });
});