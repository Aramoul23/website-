import { useState } from 'react';
import { useI18n } from '../i18n';

const testimonialsData = {
    fr: [
        { text: "Nous sommes très satisfaits de Ramsys School. Notre fils a énormément progressé depuis son inscription. L'équipe pédagogique est exceptionnelle et toujours à l'écoute.", name: "Ahmed Benali", role: "Parent d'élève – Primaire", avatar: "AB" },
        { text: "Ramsys School a permis à ma fille d'obtenir son BEM avec une moyenne excellente. L'encadrement et le suivi personnalisé ont fait toute la différence.", name: "Samira Boudjemaa", role: "Parent d'élève – CEM", avatar: "SB" },
        { text: "En tant qu'ancien élève, je dois beaucoup à Ramsys School. L'éducation que j'y ai reçue m'a préparé parfaitement pour l'université et ma carrière.", name: "Karim Messaoudi", role: "Ancien élève – Promotion 2020", avatar: "KM" }
    ],
    ar: [
        { text: "نحن راضون جداً عن مدرسة رمسيس. ابننا تقدم كثيراً منذ تسجيله. الفريق التربوي استثنائي ودائماً مستعد للاستماع.", name: "أحمد بن علي", role: "ولي تلميذ – ابتدائي", avatar: "أب" },
        { text: "مكّنت مدرسة رمسيس ابنتي من الحصول على شهادة التعليم المتوسط بمعدل ممتاز. المتابعة الشخصية أحدثت فرقاً كبيراً.", name: "سميرة بوجمعة", role: "ولية تلميذة – متوسط", avatar: "سب" },
        { text: "كتلميذ سابق، أدين بالكثير لمدرسة رمسيس. التعليم الذي تلقيته أعدني بشكل مثالي للجامعة ومسيرتي المهنية.", name: "كريم مسعودي", role: "تلميذ سابق – دفعة 2020", avatar: "كم" }
    ]
};

export default function Testimonials() {
    const { lang, t } = useI18n();
    const [idx, setIdx] = useState(0);

    const list = testimonialsData[lang] || testimonialsData.fr;
    const current = list[idx % list.length];

    const prev = () => setIdx((i) => (i - 1 + list.length) % list.length);
    const next = () => setIdx((i) => (i + 1) % list.length);

    return (
        <section id="testimonials" className="py-24 bg-gray-100 px-6">
            <div className="max-w-4xl mx-auto text-center">
                <h3 className="text-accent font-bold tracking-wider uppercase mb-2">{t('testi_sub')}</h3>
                <h2 className="text-4xl md:text-5xl font-bold text-primary mb-12">{t('testi_title')}</h2>
                <div className="relative bg-white rounded-2xl shadow-lg p-10 border border-gray-100">
                    <i className="fa-solid fa-quote-left text-accent text-5xl opacity-20 absolute top-6 inset-inline-start-6"></i>
                    <div>
                        <p className="text-lg text-secondary leading-relaxed mb-6 relative z-10 italic">{current.text}</p>
                        <div className="flex items-center justify-center gap-3">
                            <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold">
                                {current.avatar}
                            </div>
                            <div className="text-start">
                                <p className="font-bold text-primary">{current.name}</p>
                                <p className="text-sm text-gray-500">{current.role}</p>
                            </div>
                        </div>
                    </div>
                    <div className="flex justify-center gap-2 mt-8">
                        {list.map((_, i) => (
                            <span
                                key={i}
                                onClick={() => setIdx(i)}
                                className={`w-3 h-3 rounded-full cursor-pointer transition ${i === idx % list.length ? 'bg-accent' : 'bg-gray-300'}`}
                            ></span>
                        ))}
                    </div>
                    <button aria-label="Témoignage précédent" onClick={prev} className="absolute top-1/2 -translate-y-1/2 inset-inline-start-0 -translate-x-1/2 w-10 h-10 bg-white shadow-md rounded-full flex items-center justify-center text-primary hover:bg-accent hover:text-white transition">
                        <i className="fa-solid fa-chevron-left rtl:-scale-x-100"></i>
                    </button>
                    <button aria-label="Témoignage suivant" onClick={next} className="absolute top-1/2 -translate-y-1/2 inset-inline-end-0 translate-x-1/2 w-10 h-10 bg-white shadow-md rounded-full flex items-center justify-center text-primary hover:bg-accent hover:text-white transition">
                        <i className="fa-solid fa-chevron-right rtl:-scale-x-100"></i>
                    </button>
                </div>
            </div>
        </section>
    );
}
