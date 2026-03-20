import { useI18n } from '../i18n';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { IMAGES } from '../config/images';

export default function Welcome() {
    const { t } = useI18n();
    const imageRef = useScrollAnimation();
    const textRef = useScrollAnimation();

    return (
        <section id="welcome" className="py-24 px-6 md:px-12 max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
                <div ref={imageRef} className="w-full md:w-1/2 relative fade-up">
                    <div className="absolute -inset-4 bg-accent/20 rounded-3xl transform -rotate-3 z-0"></div>
                    <img
                        src={IMAGES.about}
                        alt="Directrice de Ramsys School"
                        className="w-full rounded-2xl shadow-xl relative z-10 aspect-video object-cover md:aspect-square"
                        loading="lazy"
                    />
                </div>
                <div ref={textRef} className="w-full md:w-1/2 text-start fade-up fd1">
                    <h3 className="text-accent font-bold tracking-wider uppercase mb-2">{t('welcome_sub')}</h3>
                    <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6 leading-tight border-s-4 border-accent ps-4">
                        {t('welcome_title')}
                    </h2>
                    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 relative">
                        <i className="fa-solid fa-quote-left absolute top-4 inset-inline-start-4 text-gray-200 text-4xl opacity-50 z-0"></i>
                        <p className="text-lg text-secondary leading-relaxed relative z-10 ps-6">
                            {t('welcome_text')}
                        </p>
                    </div>
                    <div className="mt-8 flex items-center gap-4">
                        <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-bold text-xl">
                            DF
                        </div>
                        <div>
                            <p className="font-bold text-lg text-secondary">{t('welcome_name')}</p>
                            <p className="text-sm text-gray-500">{t('welcome_role')}</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
