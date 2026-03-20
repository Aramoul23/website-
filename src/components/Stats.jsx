import { useI18n } from '../i18n';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useCountUp } from '../hooks/useCountUp';

export default function Stats() {
    const { t } = useI18n();
    const c1 = useCountUp(20);
    const c2 = useCountUp(1500);
    const c3 = useCountUp(98);
    const c4 = useCountUp(120);

    const f1 = useScrollAnimation();
    const f2 = useScrollAnimation();
    const f3 = useScrollAnimation();
    const f4 = useScrollAnimation();

    return (
        <section id="stats" className="bg-primary text-white py-16 px-6 relative overflow-hidden">
            <div className="absolute top-0 inset-inline-start-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 inset-inline-end-0 w-96 h-96 bg-accent opacity-20 rounded-full translate-x-1/3 translate-y-1/3"></div>
            <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center relative z-10">
                <div ref={f1} className="stat-card p-6 fade-up">
                    <i className="fa-solid fa-calendar-check text-4xl text-accent mb-4"></i>
                    <div ref={c1.ref} className="text-5xl font-extrabold mb-2"><span>{c1.count}</span>+</div>
                    <p className="text-lg font-medium text-gray-200">{t('stats_years')}</p>
                </div>
                <div ref={f2} className="stat-card p-6 fade-up fd1">
                    <i className="fa-solid fa-user-graduate text-4xl text-accent mb-4"></i>
                    <div ref={c2.ref} className="text-5xl font-extrabold mb-2"><span>{c2.count}</span>+</div>
                    <p className="text-lg font-medium text-gray-200">{t('stats_students')}</p>
                </div>
                <div ref={f3} className="stat-card p-6 fade-up fd2">
                    <i className="fa-solid fa-award text-4xl text-accent mb-4"></i>
                    <div ref={c3.ref} className="text-5xl font-extrabold mb-2"><span>{c3.count}</span>%</div>
                    <p className="text-lg font-medium text-gray-200">{t('stats_success')}</p>
                </div>
                <div ref={f4} className="stat-card p-6 fade-up fd3">
                    <i className="fa-solid fa-chalkboard-user text-4xl text-accent mb-4"></i>
                    <div ref={c4.ref} className="text-5xl font-extrabold mb-2"><span>{c4.count}</span>+</div>
                    <p className="text-lg font-medium text-gray-200">{t('stats_teachers')}</p>
                </div>
            </div>
        </section>
    );
}
