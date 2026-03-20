import { useI18n } from '../i18n';
import { Link } from 'react-router-dom';
import { IMAGES } from '../config/images';

export default function Hero() {
    const { t } = useI18n();

    return (
        <section id="hero" className="relative h-screen flex items-center justify-center text-center">
            <div
                className="absolute inset-0 bg-cover bg-top"
                style={{ backgroundImage: `url('${IMAGES.hero}')` }}
            >
                <div className="absolute inset-0 hero-gradient"></div>
            </div>
            <div className="relative z-10 px-4 max-w-4xl pt-20">
                <div className="inline-block bg-accent/20 text-accent font-semibold text-sm px-4 py-1.5 rounded-full mb-6 backdrop-blur-sm border border-accent/30">
                    <i className="fa-solid fa-check-circle me-1 text-gold"></i>
                    <span>Établissement agréé par l'état</span>
                </div>
                <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 drop-shadow-lg leading-tight">
                    {t('hero_title')}
                </h1>
                <p className="text-xl md:text-2xl text-gray-200 mb-10 font-medium">
                    {t('hero_subtitle')}
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link to="/inscription-2027" className="btn-shimmer bg-accent hover:bg-[#92D433] text-white font-bold py-3 px-8 rounded-full transition shadow-lg text-lg transform hover:scale-105">
                        {t('hero_cta_primary')}
                    </Link>
                    <a href="#welcome" className="bg-white hover:bg-gray-100 text-primary font-bold py-3 px-8 rounded-full transition shadow-lg text-lg transform hover:scale-105">
                        {t('hero_cta_secondary')}
                    </a>
                </div>
            </div>
            <a href="#welcome" aria-label="Scroll Down" className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce cursor-pointer text-white opacity-80 hover:text-accent transition bg-transparent border-none">
                <i className="fa-solid fa-chevron-down text-3xl"></i>
            </a>
        </section>
    );
}
