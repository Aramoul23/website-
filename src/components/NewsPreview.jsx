import { useI18n } from '../i18n';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { IMAGES } from '../config/images';

export default function NewsPreview() {
    const { t } = useI18n();
    const header = useScrollAnimation();
    const n1 = useScrollAnimation();
    const n2 = useScrollAnimation();
    const n3 = useScrollAnimation();

    return (
        <section id="news-preview" className="py-24 px-6 max-w-7xl mx-auto">
            <div ref={header} className="text-center mb-16 fade-up">
                <h3 className="text-accent font-bold tracking-wider uppercase mb-2">{t('news_sub')}</h3>
                <h2 className="text-4xl md:text-5xl font-bold text-primary">{t('news_title')}</h2>
                <div className="w-24 h-1 bg-accent mx-auto mt-6 rounded-full"></div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                <a href="#news" ref={n1} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition border border-gray-100 fade-up">
                    <div className="h-48 overflow-hidden">
                        <img src={IMAGES.news.rentree} alt="Actualité 1" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" loading="lazy" />
                    </div>
                    <div className="p-6 text-start">
                        <span className="text-xs text-accent font-bold uppercase">{t('news_cat_event')}</span>
                        <h4 className="text-lg font-bold text-primary mt-2 group-hover:text-accent transition">{t('news_1_title')}</h4>
                        <p className="text-sm text-secondary opacity-70 mt-2">{t('news_1_desc')}</p>
                        <span className="text-sm text-gray-400 mt-3 block">15 Mars 2026</span>
                    </div>
                </a>
                <a href="#news" ref={n2} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition border border-gray-100 fade-up fd1">
                    <div className="h-48 overflow-hidden">
                        <img src={IMAGES.news.activities} alt="Actualité 2" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" loading="lazy" />
                    </div>
                    <div className="p-6 text-start">
                        <span className="text-xs text-accent font-bold uppercase">{t('news_cat_academic')}</span>
                        <h4 className="text-lg font-bold text-primary mt-2 group-hover:text-accent transition">{t('news_2_title')}</h4>
                        <p className="text-sm text-secondary opacity-70 mt-2">{t('news_2_desc')}</p>
                        <span className="text-sm text-gray-400 mt-3 block">02 Février 2026</span>
                    </div>
                </a>
                <a href="#news" ref={n3} className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition border border-gray-100 fade-up fd2">
                    <div className="h-48 overflow-hidden">
                        <img src={IMAGES.inscriptionBanner} alt="Actualité 3" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" loading="lazy" />
                    </div>
                    <div className="p-6 text-start">
                        <span className="text-xs text-accent font-bold uppercase">{t('news_cat_sport')}</span>
                        <h4 className="text-lg font-bold text-primary mt-2 group-hover:text-accent transition">{t('news_3_title')}</h4>
                        <p className="text-sm text-secondary opacity-70 mt-2">{t('news_3_desc')}</p>
                        <span className="text-sm text-gray-400 mt-3 block">20 Janvier 2026</span>
                    </div>
                </a>
            </div>
        </section>
    );
}
