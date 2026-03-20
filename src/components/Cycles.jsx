import { useI18n } from '../i18n';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { IMAGES } from '../config/images';

export default function Cycles() {
    const { t } = useI18n();
    const header = useScrollAnimation();
    const c1 = useScrollAnimation();
    const c2 = useScrollAnimation();
    const c3 = useScrollAnimation();
    const c4 = useScrollAnimation();

    return (
        <section id="cycles" className="py-24 bg-gray-100 px-6">
            <div className="max-w-7xl mx-auto">
                <div ref={header} className="text-center mb-16 fade-up">
                    <h3 className="text-accent font-bold tracking-wider uppercase mb-2">{t('cycles_sub')}</h3>
                    <h2 className="text-4xl md:text-5xl font-bold text-primary">{t('cycles_title')}</h2>
                    <div className="w-24 h-1 bg-accent mx-auto mt-6 rounded-full"></div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-start">

                    <div ref={c1} className="bg-white rounded-2xl overflow-hidden premium-card border border-transparent flex flex-col h-full group fade-up">
                        <div className="h-40 overflow-hidden relative">
                            <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition duration-300 z-10"></div>
                            <img src={IMAGES.cycles.maternelle} alt="Préparatoire" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" loading="lazy" />
                        </div>
                        <div className="p-6 flex-grow flex flex-col">
                            <div className="w-12 h-12 bg-green-50 text-accent rounded-full flex items-center justify-center text-xl mb-4">
                                <i className="fa-solid fa-shapes"></i>
                            </div>
                            <h3 className="text-xl font-bold text-primary mb-2">{t('cycle_prep')}</h3>
                            <p className="text-secondary text-sm mb-4 flex-grow opacity-80">{t('cycle_prep_desc')}</p>
                            <a href="#academics" className="text-accent font-semibold hover:text-primary transition flex items-center gap-2 mt-auto self-start text-sm">
                                <span>{t('read_more')}</span><i className="fa-solid fa-arrow-right rtl:-scale-x-100"></i>
                            </a>
                        </div>
                    </div>

                    <div ref={c2} className="bg-white rounded-2xl overflow-hidden premium-card border border-transparent flex flex-col h-full group fade-up fd1">
                        <div className="h-40 overflow-hidden relative">
                            <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition duration-300 z-10"></div>
                            <img src={IMAGES.cycles.primaire} alt="Primaire" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" loading="lazy" />
                        </div>
                        <div className="p-6 flex-grow flex flex-col">
                            <div className="w-12 h-12 bg-green-50 text-accent rounded-full flex items-center justify-center text-xl mb-4">
                                <i className="fa-solid fa-pencil"></i>
                            </div>
                            <h3 className="text-xl font-bold text-primary mb-2">{t('cycle_primary')}</h3>
                            <p className="text-secondary text-sm mb-4 flex-grow opacity-80">{t('cycle_primary_desc')}</p>
                            <a href="#academics" className="text-accent font-semibold hover:text-primary transition flex items-center gap-2 mt-auto self-start text-sm">
                                <span>{t('read_more')}</span><i className="fa-solid fa-arrow-right rtl:-scale-x-100"></i>
                            </a>
                        </div>
                    </div>

                    <div ref={c3} className="bg-white rounded-2xl overflow-hidden premium-card border border-transparent flex flex-col h-full group fade-up fd2">
                        <div className="h-40 overflow-hidden relative">
                            <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition duration-300 z-10"></div>
                            <img src={IMAGES.cycles.moyen} alt="CEM" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" loading="lazy" />
                        </div>
                        <div className="p-6 flex-grow flex flex-col">
                            <div className="w-12 h-12 bg-green-50 text-accent rounded-full flex items-center justify-center text-xl mb-4">
                                <i className="fa-solid fa-book-open"></i>
                            </div>
                            <h3 className="text-xl font-bold text-primary mb-2">{t('cycle_middle')}</h3>
                            <p className="text-secondary text-sm mb-4 flex-grow opacity-80">{t('cycle_middle_desc')}</p>
                            <a href="#academics" className="text-accent font-semibold hover:text-primary transition flex items-center gap-2 mt-auto self-start text-sm">
                                <span>{t('read_more')}</span><i className="fa-solid fa-arrow-right rtl:-scale-x-100"></i>
                            </a>
                        </div>
                    </div>

                    <div ref={c4} className="bg-white rounded-2xl overflow-hidden premium-card border border-transparent flex flex-col h-full group fade-up fd3">
                        <div className="h-40 overflow-hidden relative">
                            <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition duration-300 z-10"></div>
                            <img src={IMAGES.cycles.high} alt="Lycée" className="w-full h-full object-cover group-hover:scale-110 transition duration-500" loading="lazy" />
                        </div>
                        <div className="p-6 flex-grow flex flex-col">
                            <div className="w-12 h-12 bg-green-50 text-accent rounded-full flex items-center justify-center text-xl mb-4">
                                <i className="fa-solid fa-graduation-cap"></i>
                            </div>
                            <h3 className="text-xl font-bold text-primary mb-2">{t('cycle_high')}</h3>
                            <p className="text-secondary text-sm mb-4 flex-grow opacity-80">{t('cycle_high_desc')}</p>
                            <a href="#academics" className="text-accent font-semibold hover:text-primary transition flex items-center gap-2 mt-auto self-start text-sm">
                                <span>{t('read_more')}</span><i className="fa-solid fa-arrow-right rtl:-scale-x-100"></i>
                            </a>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
}
