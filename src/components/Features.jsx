import { useI18n } from '../i18n';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function Features() {
    const { t } = useI18n();
    const header = useScrollAnimation();
    const f1 = useScrollAnimation();
    const f2 = useScrollAnimation();
    const f3 = useScrollAnimation();
    const f4 = useScrollAnimation();
    const f5 = useScrollAnimation();
    const f6 = useScrollAnimation();

    return (
        <section id="features" className="py-24 px-6 max-w-7xl mx-auto">
            <div ref={header} className="text-center mb-16 fade-up">
                <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">{t('features_title')}</h2>
                <p className="text-xl text-secondary opacity-70 max-w-2xl mx-auto">{t('features_subtitle')}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div ref={f1} className="flex items-start gap-4 p-6 rounded-xl hover:bg-gray-50 transition border border-transparent hover:border-accent/20 text-start group fade-up">
                    <div className="w-16 h-16 bg-accent/10 rounded-full flex-shrink-0 flex items-center justify-center text-accent text-2xl group-hover:bg-accent group-hover:text-white transition">
                        <i className="fa-solid fa-star"></i>
                    </div>
                    <div>
                        <h4 className="text-xl font-bold text-primary mb-2">{t('feature_1')}</h4>
                        <p className="text-secondary opacity-80 text-sm leading-relaxed">{t('feature_1_desc')}</p>
                    </div>
                </div>
                <div ref={f2} className="flex items-start gap-4 p-6 rounded-xl hover:bg-gray-50 transition border border-transparent hover:border-accent/20 text-start group fade-up fd1">
                    <div className="w-16 h-16 bg-accent/10 rounded-full flex-shrink-0 flex items-center justify-center text-accent text-2xl group-hover:bg-accent group-hover:text-white transition">
                        <i className="fa-solid fa-building"></i>
                    </div>
                    <div>
                        <h4 className="text-xl font-bold text-primary mb-2">{t('feature_2')}</h4>
                        <p className="text-secondary opacity-80 text-sm leading-relaxed">{t('feature_2_desc')}</p>
                    </div>
                </div>
                <div ref={f3} className="flex items-start gap-4 p-6 rounded-xl hover:bg-gray-50 transition border border-transparent hover:border-accent/20 text-start group fade-up fd2">
                    <div className="w-16 h-16 bg-accent/10 rounded-full flex-shrink-0 flex items-center justify-center text-accent text-2xl group-hover:bg-accent group-hover:text-white transition">
                        <i className="fa-solid fa-futbol"></i>
                    </div>
                    <div>
                        <h4 className="text-xl font-bold text-primary mb-2">{t('feature_3')}</h4>
                        <p className="text-secondary opacity-80 text-sm leading-relaxed">{t('feature_3_desc')}</p>
                    </div>
                </div>
                <div ref={f4} className="flex items-start gap-4 p-6 rounded-xl hover:bg-gray-50 transition border border-transparent hover:border-accent/20 text-start group fade-up">
                    <div className="w-16 h-16 bg-accent/10 rounded-full flex-shrink-0 flex items-center justify-center text-accent text-2xl group-hover:bg-accent group-hover:text-white transition">
                        <i className="fa-solid fa-hands-holding-child"></i>
                    </div>
                    <div>
                        <h4 className="text-xl font-bold text-primary mb-2">{t('feature_4')}</h4>
                        <p className="text-secondary opacity-80 text-sm leading-relaxed">{t('feature_4_desc')}</p>
                    </div>
                </div>
                <div ref={f5} className="flex items-start gap-4 p-6 rounded-xl hover:bg-gray-50 transition border border-transparent hover:border-accent/20 text-start group fade-up fd1">
                    <div className="w-16 h-16 bg-accent/10 rounded-full flex-shrink-0 flex items-center justify-center text-accent text-2xl group-hover:bg-accent group-hover:text-white transition">
                        <i className="fa-solid fa-shield-halved"></i>
                    </div>
                    <div>
                        <h4 className="text-xl font-bold text-primary mb-2">{t('feature_5')}</h4>
                        <p className="text-secondary opacity-80 text-sm leading-relaxed">{t('feature_5_desc')}</p>
                    </div>
                </div>
                <div ref={f6} className="flex items-start gap-4 p-6 rounded-xl hover:bg-gray-50 transition border border-transparent hover:border-accent/20 text-start group fade-up fd2">
                    <div className="w-16 h-16 bg-accent/10 rounded-full flex-shrink-0 flex items-center justify-center text-accent text-2xl group-hover:bg-accent group-hover:text-white transition">
                        <i className="fa-solid fa-lightbulb"></i>
                    </div>
                    <div>
                        <h4 className="text-xl font-bold text-primary mb-2">{t('feature_6')}</h4>
                        <p className="text-secondary opacity-80 text-sm leading-relaxed">{t('feature_6_desc')}</p>
                    </div>
                </div>
            </div>
        </section>
    );
}
