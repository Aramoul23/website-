import { useNavbar } from '../hooks/useNavbar';
import { useI18n } from '../i18n';
import { Link } from 'react-router-dom';
import { IMAGES } from '../config/images';

export default function Navbar() {
    const { isScrolled, isMobileMenuOpen, toggleMobileMenu, closeMobileMenu } = useNavbar();
    const { lang, changeLang, t } = useI18n();

    return (
        <>
            <nav id="navbar" className={`fixed w-full z-50 transition-all duration-300 px-6 md:px-12 flex items-center justify-between ${isScrolled ? 'navbar-scrolled py-2' : 'navbar-transparent py-4'}`} role="navigation" aria-label="Navigation">
                <a href="#hero" className="flex items-center gap-3">
                    <img src={IMAGES.logo.horizontal} alt="Ramsys School" className="h-16 w-auto navbar-logo-transition" style={{ maxWidth: '260px' }} />
                </a>
                <div className="hidden lg:flex space-x-6 xl:space-x-8 rtl:space-x-reverse font-semibold text-sm">
                    <a href="#hero" className="nav-active hover:text-accent transition">{t('nav_home')}</a>
                    <a href="#welcome" className="hover:text-accent transition">{t('nav_about')}</a>
                    <a href="#cycles" className="hover:text-accent transition">{t('nav_academics')}</a>
                    <a href="#cta" className="hover:text-accent transition">{t('nav_admissions')}</a>
                    <a href="#features" className="hover:text-accent transition">{t('nav_life')}</a>
                    <a href="#news-preview" className="hover:text-accent transition">{t('nav_news')}</a>
                    <a href="#footer" className="hover:text-accent transition">{t('nav_contact')}</a>
                </div>
                <div className="flex items-center gap-3">
                    <button onClick={() => changeLang(lang === 'fr' ? 'ar' : 'fr')} aria-label="Language Toggle" className="bg-primary/20 hover:bg-primary/40 text-current px-3 py-2 rounded-full font-bold transition border border-current backdrop-blur-sm text-sm flex items-center gap-2">
                        <i className="fa-solid fa-globe"></i><span>{lang === 'fr' ? 'عربي' : 'FR'}</span>
                    </button>
                    <Link to="/inscription-2027" className="hidden sm:inline-flex btn-shimmer bg-accent hover:bg-[#92D433] text-white font-bold py-2 px-5 rounded-full transition text-sm shadow">
                        {t('nav_admissions_btn')}
                    </Link>
                    <button onClick={toggleMobileMenu} aria-label="Menu Toggle" aria-expanded={isMobileMenuOpen} className="lg:hidden text-2xl p-2 relative z-[60] hover:text-accent transition">
                        <i className={`fa-solid ${isMobileMenuOpen ? 'fa-xmark' : 'fa-bars'}`}></i>
                    </button>
                </div>
            </nav>

            <div className={`mobile-menu fixed inset-y-0 inset-inline-end-0 w-72 bg-primary z-[55] flex flex-col pt-24 px-8 shadow-2xl lg:hidden ${isMobileMenuOpen ? 'open' : ''}`}>
                <a href="#hero" onClick={closeMobileMenu} className="mobile-link text-accent text-lg font-bold py-3 border-b border-white/10">{t('nav_home')}</a>
                <a href="#welcome" onClick={closeMobileMenu} className="mobile-link text-white text-lg font-semibold py-3 border-b border-white/10 hover:text-accent transition">{t('nav_about')}</a>
                <a href="#cycles" onClick={closeMobileMenu} className="mobile-link text-white text-lg font-semibold py-3 border-b border-white/10 hover:text-accent transition">{t('nav_academics')}</a>
                <Link to="/inscription-2027" onClick={closeMobileMenu} className="mobile-link text-white text-lg font-semibold py-3 border-b border-white/10 hover:text-accent transition">{t('nav_admissions')}</Link>
                <a href="#features" onClick={closeMobileMenu} className="mobile-link text-white text-lg font-semibold py-3 border-b border-white/10 hover:text-accent transition">{t('nav_life')}</a>
                <a href="#news-preview" onClick={closeMobileMenu} className="mobile-link text-white text-lg font-semibold py-3 border-b border-white/10 hover:text-accent transition">{t('nav_news')}</a>
                <a href="#footer" onClick={closeMobileMenu} className="mobile-link text-white text-lg font-semibold py-3 border-b border-white/10 hover:text-accent transition">{t('nav_contact')}</a>
            </div>
            {isMobileMenuOpen && <div onClick={closeMobileMenu} className="fixed inset-0 bg-black/50 z-[54] lg:hidden"></div>}
        </>
    );
}
