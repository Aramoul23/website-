import { useI18n } from '../i18n';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

export default function CampusVideo() {
    const { t } = useI18n();
    const header = useScrollAnimation();
    const video = useScrollAnimation();

    return (
        <section id="campus-video" className="py-24 px-6 bg-gray-50 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-accent opacity-5 rounded-full filter blur-3xl translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary opacity-5 rounded-full filter blur-3xl -translate-x-1/2 translate-y-1/2"></div>

            <div className="max-w-6xl mx-auto relative z-10">
                <div ref={header} className="text-center mb-16 fade-up">
                    <h3 className="text-accent font-bold tracking-wider uppercase mb-2">{t('video_sub')}</h3>
                    <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">{t('video_title')}</h2>
                    <div className="w-24 h-1 bg-accent mx-auto mt-6 rounded-full"></div>
                </div>

                <div ref={video} className="relative max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-2xl group fade-up fd1 border-[6px] border-white">
                    <div className="absolute -inset-1 bg-gradient-to-r from-accent to-primary opacity-30 group-hover:opacity-50 blur transition duration-1000 group-hover:duration-200 z-0"></div>
                    <div className="relative w-full aspect-video bg-gray-900 rounded-2xl overflow-hidden z-10 border border-gray-100">
                        <iframe
                            className="absolute top-0 left-0 w-full h-full"
                            src="https://www.youtube.com/embed/Al6WewfgkNo?rel=0&showinfo=0&modestbranding=1"
                            title="Groupement Scolaire Ramsys School"
                            frameBorder="0"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                            allowFullScreen
                        ></iframe>
                    </div>
                </div>
            </div>
        </section>
    );
}
