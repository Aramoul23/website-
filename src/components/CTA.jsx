import { useI18n } from '../i18n';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Link } from 'react-router-dom';

export default function CTA() {
    const { t } = useI18n();
    const ctaRef = useScrollAnimation();

    return (
        <section id="cta" className="relative py-20 bg-primary overflow-hidden">
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#fff 2px,transparent 2px)', backgroundSize: '30px 30px' }}></div>
            <div className="absolute -top-24 -inset-inline-end-24 w-64 h-64 bg-accent rounded-full opacity-30 blur-3xl"></div>
            <div className="absolute -bottom-24 -inset-inline-start-24 w-64 h-64 bg-white rounded-full opacity-10 blur-3xl"></div>
            <div ref={ctaRef} className="max-w-4xl mx-auto px-6 text-center relative z-10 fade-up">
                <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-8 drop-shadow-md">
                    {t('cta_title')}
                </h2>
                <p className="text-xl text-blue-100 mb-10">
                    {t('cta_subtitle')}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link to="/inscription-2027" className="btn-shimmer bg-accent hover:bg-[#92D433] text-white font-bold py-4 px-10 rounded-full text-lg transition shadow-xl transform hover:-translate-y-1">
                        <i className="fa-regular fa-file-lines me-2"></i><span>{t('cta_btn_1')}</span>
                    </Link>
                    <a href="#contact" className="bg-white hover:bg-gray-100 text-primary font-bold py-4 px-10 rounded-full text-lg transition shadow-xl transform hover:-translate-y-1">
                        <i className="fa-solid fa-phone me-2"></i><span>{t('cta_btn_2')}</span>
                    </a>
                </div>
            </div>
        </section>
    );
}
