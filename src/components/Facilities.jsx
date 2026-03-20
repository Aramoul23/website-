import { useI18n } from '../i18n';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function Facilities() {
    const { t } = useI18n();
    const header = useScrollAnimation();
    const f1 = useScrollAnimation();
    const f2 = useScrollAnimation();
    const f3 = useScrollAnimation();
    const f4 = useScrollAnimation();
    const f5 = useScrollAnimation();
    const f6 = useScrollAnimation();
    const f7 = useScrollAnimation();
    const f8 = useScrollAnimation();

    const items = [
        { key: 'fac_pool', icon: 'fa-person-swimming', ref: f1 },
        { key: 'fac_court', icon: 'fa-basketball', ref: f2, delay: 'fd1' },
        { key: 'fac_judo', icon: 'fa-khanda', ref: f3, delay: 'fd2' },
        { key: 'fac_dance', icon: 'fa-music', ref: f4, delay: 'fd3' },
        { key: 'fac_library', icon: 'fa-book-open', ref: f5 },
        { key: 'fac_auditorium', icon: 'fa-microphone-lines', ref: f6, delay: 'fd1' },
        { key: 'fac_restaurant', icon: 'fa-utensils', ref: f7, delay: 'fd2' },
        { key: 'fac_residence', icon: 'fa-bed', ref: f8, delay: 'fd3' },
    ];

    return (
        <section id="facilities" className="py-24 px-6 bg-white">
            <div className="max-w-7xl mx-auto">
                <div ref={header} className="text-center mb-16 fade-up">
                    <h3 className="text-accent font-bold tracking-wider uppercase mb-2">{t('facilities_sub')}</h3>
                    <h2 className="text-4xl md:text-5xl font-bold text-primary">{t('facilities_title')}</h2>
                    <p className="text-gray-500 mt-4 max-w-2xl mx-auto">{t('facilities_desc')}</p>
                    <div className="w-24 h-1 bg-accent mx-auto mt-6 rounded-full"></div>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                    {items.map((item) => (
                        <div
                            key={item.key}
                            ref={item.ref}
                            className={`bg-gray-50 rounded-2xl p-6 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300 fade-up ${item.delay || ''}`}
                        >
                            <div className="w-14 h-14 bg-primary/10 text-primary rounded-full flex items-center justify-center text-2xl mx-auto mb-4">
                                <i className={`fa-solid ${item.icon}`}></i>
                            </div>
                            <h4 className="font-bold text-primary">{t(item.key)}</h4>
                            <p className="text-xs text-gray-500 mt-1">{t(item.key + '_desc')}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
