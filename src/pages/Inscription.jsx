import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { useI18n } from '../i18n';

export default function Inscription() {
    const { lang, changeLang, t } = useI18n();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);
    const [errorCode, setErrorCode] = useState('');

    // REPLACE THIS URL WITH YOUR GOOGLE APPS SCRIPT WEB APP URL
    const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwA1AMSU_9qpqQW9VOpNHorKTbX18JkqEim3Wibu2evsgcas5pVuyXoR7kVwVf2ZkJX6Q/exec';

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setErrorCode('');

        if (SCRIPT_URL === 'YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL_HERE') {
            setIsSubmitting(false);
            setErrorCode('config');
            return;
        }

        const form = e.target;
        const formData = new FormData(form);

        // Convert FormData to URLSearchParams to force application/x-www-form-urlencoded
        // This is perfectly compatible with Google Apps Script's e.parameter object
        const urlEncodedData = new URLSearchParams();
        for (const [key, value] of formData.entries()) {
            urlEncodedData.append(key, value);
        }

        try {
            // mode: 'no-cors' is required for Google Apps Script to bypass browser blocks,
            // but it returns an "opaque" response (response.ok is false, status is 0)
            await fetch(SCRIPT_URL, {
                method: 'POST',
                mode: 'no-cors',
                body: urlEncodedData,
            });

            // With no-cors, if the fetch resolves without network error, we assume success!
            setIsSuccess(true);
            form.reset();
        } catch (error) {
            console.error("Fetch Error:", error);
            setErrorCode('network');
        } finally {
            setIsSubmitting(false);
        }
    };

    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    // Set page title depending on lang
    useEffect(() => {
        document.title = `${t('ins_page_title')} | Ramsys School`;
    }, [lang, t]);

    return (
        <div className="bg-gray-50 text-gray-800 antialiased font-sans flex flex-col min-h-screen">
            {/* Header / Logo */}
            <header className="bg-white shadow-sm py-4 px-6 fixed w-full top-0 z-50">
                <div className="max-w-6xl mx-auto flex justify-between items-center">
                    <Link to="/" className="flex items-center gap-3 group">
                        <div className="w-10 h-10 bg-accent rounded-full flex justify-center items-center text-white font-bold text-lg shadow-md group-hover:scale-105 transition-transform">
                            RS
                        </div>
                        <span className="font-bold text-xl text-primary tracking-wide hidden sm:block">Ramsys School</span>
                    </Link>
                    <div className="flex items-center gap-4">
                        <button onClick={() => changeLang(lang === 'fr' ? 'ar' : 'fr')} aria-label="Language Toggle" className="bg-primary/5 hover:bg-primary/10 text-primary px-3 py-1.5 rounded-full font-bold transition text-sm flex items-center gap-2">
                            <i className="fa-solid fa-globe"></i><span>{lang === 'fr' ? 'عربي' : 'FR'}</span>
                        </button>
                        <a href="tel:+21331000000" className="text-primary font-semibold hover:text-accent transition flex items-center gap-2" dir="ltr">
                            <i className="fa-solid fa-phone"></i>
                            <span className="hidden sm:inline">0775 23 41 27</span>
                        </a>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="flex-grow pt-20">
                {/* Hero Section */}
                <section className="relative bg-primary pt-16 pb-32 px-6">
                    {/* Decorative Background */}
                    <div className="absolute inset-0 overflow-hidden">
                        <div className="absolute -top-24 -inset-inline-end-24 w-96 h-96 bg-accent rounded-full opacity-20 blur-3xl"></div>
                        <div className="absolute bottom-0 inset-inline-start-0 w-full h-32 bg-gradient-to-t from-gray-50 to-transparent"></div>
                    </div>

                    <div className="relative max-w-6xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
                        {/* Text Content */}
                        <div className="text-center lg:text-start z-10">
                            <div className="inline-block bg-accent/20 text-accent font-semibold text-sm px-4 py-1.5 rounded-full mb-6 border border-accent/30">
                                <i className="fa-solid fa-calendar-check me-2"></i>{t('ins_rentree')}
                            </div>
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6 leading-tight drop-shadow-md">
                                {t('ins_hero_title_1')}<br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-[#A3E04A]">{t('ins_hero_title_2')}</span> {t('ins_hero_title_3')}
                            </h1>
                            <p className="text-xl text-blue-100 mb-8 font-medium">
                                {t('ins_hero_sub')}
                            </p>

                            {/* Trust Indicators Desktop */}
                            <div className="hidden lg:flex flex-col gap-4 text-white">
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-accent"><i className="fa-solid fa-check"></i></div>
                                    <span className="font-medium">{t('ins_trust_1')}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-accent"><i className="fa-solid fa-building-columns"></i></div>
                                    <span className="font-medium">{t('ins_trust_2')}</span>
                                </div>
                                <div className="flex items-center gap-3">
                                    <div className="w-8 h-8 rounded-full bg-accent/20 flex items-center justify-center text-accent"><i className="fa-solid fa-clock"></i></div>
                                    <span className="font-medium">{t('ins_trust_3')}</span>
                                </div>
                            </div>
                        </div>

                        {/* Form Section */}
                        <div className="relative z-20 mt-8 lg:mt-0 lg:-mb-32">
                            <div className="bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl p-8 border border-white/20">
                                {isSuccess ? (
                                    <div className="text-center py-10 animate-fade-in">
                                        <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center text-4xl mx-auto mb-6">
                                            <i className="fa-solid fa-check"></i>
                                        </div>
                                        <h3 className="text-2xl font-bold text-gray-800 mb-2">{t('ins_success_title')}</h3>
                                        <p className="text-gray-600 mb-8 font-medium">
                                            {t('ins_success_desc')}
                                        </p>
                                        <button onClick={() => setIsSuccess(false)} className="text-primary font-bold hover:underline transition">
                                            {t('ins_success_btn')}
                                        </button>
                                    </div>
                                ) : (
                                    <>
                                        <h2 className="text-2xl font-bold text-primary mb-6 text-center">{t('ins_form_title')}</h2>

                                        {errorCode && (
                                            <div className="bg-red-50 text-red-600 p-4 rounded-lg mb-6 text-sm font-medium border border-red-100 flex items-center gap-3">
                                                <i className="fa-solid fa-circle-exclamation"></i>
                                                {errorCode === 'config' ? t('ins_error_config') : t('ins_error_network')}
                                            </div>
                                        )}

                                        <form onSubmit={handleSubmit} className="space-y-5 text-start">
                                            <div>
                                                <label htmlFor="fullName" className="block text-sm font-semibold text-gray-700 mb-1">{t('ins_form_name')} <span className="text-red-500">*</span></label>
                                                <input type="text" id="fullName" name="fullName" required placeholder={t('ins_form_name_ph')}
                                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary transition outline-none" />
                                            </div>

                                            <div>
                                                <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-1">{t('ins_form_phone')} <span className="text-red-500">*</span></label>
                                                <input type="tel" id="phone" name="phone" required placeholder={t('ins_form_phone_ph')}
                                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary transition outline-none rtl:text-end ltr:text-start" dir="auto" />
                                            </div>

                                            <div>
                                                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-1">{t('ins_form_email')} <span className="text-gray-400 text-xs font-normal">{t('ins_form_opt')}</span></label>
                                                <input type="email" id="email" name="email" placeholder={t('ins_form_email_ph')}
                                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary transition outline-none rtl:text-end ltr:text-start" dir="auto" />
                                            </div>

                                            <div className="grid grid-cols-2 gap-4">
                                                <div>
                                                    <label htmlFor="childrenCount" className="block text-sm font-semibold text-gray-700 mb-1">{t('ins_form_children')}</label>
                                                    <select id="childrenCount" name="childrenCount"
                                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary transition outline-none bg-white">
                                                        <option value="1">1</option>
                                                        <option value="2">2</option>
                                                        <option value="3+">{t('ins_form_children_3')}</option>
                                                    </select>
                                                </div>
                                                <div>
                                                    <label htmlFor="grade" className="block text-sm font-semibold text-gray-700 mb-1">{t('ins_form_grade')}</label>
                                                    <select id="grade" name="grade"
                                                        className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary transition outline-none bg-white">
                                                        <option value="Préparatoire">{t('cycle_prep')}</option>
                                                        <option value="Primaire">{t('cycle_primary')}</option>
                                                        <option value="CEM">{t('cycle_middle')}</option>
                                                        <option value="Lycée">{t('cycle_high')}</option>
                                                    </select>
                                                </div>
                                            </div>

                                            <div>
                                                <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-1">{t('ins_form_msg')} <span className="text-gray-400 text-xs font-normal">{t('ins_form_opt')}</span></label>
                                                <textarea id="message" name="message" rows="3"
                                                    placeholder={t('ins_form_msg_ph')}
                                                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-primary focus:border-primary transition outline-none resize-none"></textarea>
                                            </div>

                                            <button type="submit" disabled={isSubmitting}
                                                className={`w-full bg-accent hover:bg-[#92D433] text-white font-bold py-4 px-6 rounded-xl transition shadow-lg text-lg flex justify-center items-center gap-2 ${isSubmitting ? 'opacity-70 cursor-not-allowed hidden' : 'transform hover:-translate-y-1'}`}>
                                                <span>{t('ins_form_submit')}</span>
                                                <i className="fa-solid fa-paper-plane rtl:-scale-x-100"></i>
                                            </button>

                                            {isSubmitting && (
                                                <div className="w-full bg-gray-100 border border-gray-200 text-gray-600 font-bold py-4 px-6 rounded-xl flex justify-center items-center gap-3 shadow-inner">
                                                    <div className="w-5 h-5 border-2 border-gray-600 border-t-transparent rounded-full animate-spin"></div>
                                                    <span>{t('ins_form_sending')}</span>
                                                </div>
                                            )}

                                            <p className="text-xs text-center text-gray-500 mt-4">
                                                {t('ins_form_secure')}
                                            </p>
                                        </form>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </section>

                {/* Trust Indicators Mobile */}
                <section className="lg:hidden bg-gray-50 pt-20 pb-12 px-6">
                    <div className="max-w-xl mx-auto flex flex-col gap-6 text-start">
                        <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xl flex-shrink-0">
                                <i className="fa-solid fa-check"></i>
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-800">{t('ins_trust_1')}</h4>
                                <p className="text-sm text-gray-500">{t('ins_trust_sub_1')}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xl flex-shrink-0">
                                <i className="fa-solid fa-building-columns"></i>
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-800">{t('ins_trust_2')}</h4>
                                <p className="text-sm text-gray-500">{t('ins_trust_sub_2')}</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary text-xl flex-shrink-0">
                                <i className="fa-solid fa-clock"></i>
                            </div>
                            <div>
                                <h4 className="font-bold text-gray-800">{t('ins_trust_3')}</h4>
                                <p className="text-sm text-gray-500">{t('ins_trust_sub_3')}</p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="bg-white border-t border-gray-200 py-8 mt-auto">
                <div className="max-w-6xl mx-auto px-6 text-center text-gray-500 text-sm">
                    <p>{t('footer_copyright')}</p>
                    <div className="mt-2 flex justify-center gap-4">
                        <Link to="/" className="hover:text-primary transition">{t('ins_back')}</Link>
                        <a href="#" className="hover:text-primary transition">{t('ins_legal')}</a>
                    </div>
                </div>
            </footer>
        </div>
    );
}
