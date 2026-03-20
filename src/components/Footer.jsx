import { useI18n } from '../i18n';
import { IMAGES } from '../config/images';

export default function Footer() {
    const { t } = useI18n();

    return (
        <footer id="footer" className="bg-secondary text-gray-300 pt-20 pb-10 px-6 border-t-8 border-accent">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                <div className="text-start">
                    <div className="flex items-center gap-3 mb-6">
                        <img src={IMAGES.logo.white} alt="Ramsys School" className="h-16 w-auto" style={{ maxWidth: '220px' }} />
                    </div>
                    <p className="text-gray-300 mb-6 text-sm leading-relaxed">
                        {t('footer_about_desc')}
                    </p>
                    <div className="flex space-x-4 rtl:space-x-reverse">
                        <a href="https://www.facebook.com/Ramsysschool/" aria-label="Facebook" className="w-10 h-10 rounded-full bg-gray-800 hover:bg-accent hover:text-secondary flex items-center justify-center transition text-white">
                            <i className="fa-brands fa-facebook-f"></i>
                        </a>
                        <a href="https://www.instagram.com/ramsys_school02/?hl=en" aria-label="Instagram" className="w-10 h-10 rounded-full bg-gray-800 hover:bg-accent hover:text-secondary flex items-center justify-center transition text-white">
                            <i className="fa-brands fa-instagram"></i>
                        </a>
                        <a href="https://www.tiktok.com/@ramsys_school2" aria-label="TikTok" className="w-10 h-10 rounded-full bg-gray-800 hover:bg-accent hover:text-secondary flex items-center justify-center transition text-white">
                            <i className="fa-brands fa-tiktok"></i>
                        </a>
                    </div>
                </div>
                <div className="text-start">
                    <h4 className="text-white text-xl font-bold mb-6 border-s-4 border-accent ps-3">{t('footer_links')}</h4>
                    <ul className="space-y-3">
                        <li><a href="#hero" className="hover:text-accent transition flex items-center gap-2"><i className="fa-solid fa-chevron-right text-xs rtl:-scale-x-100 text-accent"></i><span>{t('nav_home')}</span></a></li>
                        <li><a href="#welcome" className="hover:text-accent transition flex items-center gap-2"><i className="fa-solid fa-chevron-right text-xs rtl:-scale-x-100 text-accent"></i><span>{t('nav_about')}</span></a></li>
                        <li><a href="#cycles" className="hover:text-accent transition flex items-center gap-2"><i className="fa-solid fa-chevron-right text-xs rtl:-scale-x-100 text-accent"></i><span>{t('nav_academics')}</span></a></li>
                        <li><a href="#cta" className="hover:text-accent transition flex items-center gap-2"><i className="fa-solid fa-chevron-right text-xs rtl:-scale-x-100 text-accent"></i><span>{t('nav_admissions')}</span></a></li>
                        <li><a href="#gallery" className="hover:text-accent transition flex items-center gap-2"><i className="fa-solid fa-chevron-right text-xs rtl:-scale-x-100 text-accent"></i><span>{t('nav_gallery')}</span></a></li>
                        <li><a href="#footer" className="hover:text-accent transition flex items-center gap-2"><i className="fa-solid fa-chevron-right text-xs rtl:-scale-x-100 text-accent"></i><span>{t('nav_contact')}</span></a></li>
                    </ul>
                </div>
                <div className="text-start">
                    <h4 className="text-white text-xl font-bold mb-6 border-s-4 border-accent ps-3">{t('footer_contact')}</h4>
                    <ul className="space-y-4 text-sm">
                        <li className="flex items-start gap-3"><i className="fa-solid fa-location-dot mt-1 text-accent"></i><span>Nouvelle Ville Ali Mendjeli, Constantine, Algérie</span></li>
                        <li className="flex items-center gap-3"><i className="fa-solid fa-phone text-accent"></i><span dir="ltr">0775-23-41-27</span></li>
                        <li className="flex items-center gap-3"><i className="fa-solid fa-envelope text-accent"></i><span>info@ramsysschool.com</span></li>
                        <li className="flex items-center gap-3"><i className="fa-solid fa-clock text-accent"></i><span>{t('footer_hours')}</span></li>
                    </ul>
                </div>
                <div className="text-start">
                    <h4 className="text-white text-xl font-bold mb-6 border-s-4 border-accent ps-3">{t('footer_map')}</h4>
                    <div className="w-full h-48 rounded-lg overflow-hidden border border-gray-700">
                        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3217.774098830537!2d6.5798178!3d36.2449812!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12f16f164b7c1e5f%3A0xee8e94891fa92574!2z2KfZhNmF2KzZhdi5INin2YTZhdiv2LHYs9mKINix2YXYs9mK2LMg2LPZg9mI2YQgLSBSYW1zeXMgU2Nob29sIDIt!5e0!3m2!1sfr!2sdz!4v1709500000000!5m2!1sfr!2sdz" width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="Ramsys School Map"></iframe>
                    </div>
                </div>
            </div>
            <div className="max-w-7xl mx-auto border-t border-gray-800 pt-8 flex flex-col md:flex-row items-center justify-between text-sm">
                <p>{t('footer_copyright')}</p>
                <div className="flex space-x-6 rtl:space-x-reverse mt-4 md:mt-0">
                    <a href="#privacy" className="hover:text-accent transition">{t('footer_privacy')}</a>
                    <a href="#terms" className="hover:text-accent transition">{t('footer_terms')}</a>
                </div>
            </div>
        </footer>
    );
}
