import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Welcome from '../components/Welcome';
import Stats from '../components/Stats';
import Cycles from '../components/Cycles';
import Facilities from '../components/Facilities';
import CampusVideo from '../components/CampusVideo';
import Features from '../components/Features';
import Testimonials from '../components/Testimonials';
import NewsPreview from '../components/NewsPreview';
import CTA from '../components/CTA';
import Footer from '../components/Footer';

export default function Home() {
    return (
        <main id="main-content">
            <Navbar />
            <Hero />
            <Welcome />
            <Stats />
            <Cycles />
            <Facilities />
            <CampusVideo />
            <Features />
            <Testimonials />
            <NewsPreview />
            <CTA />
            <Footer />
        </main>
    );
}
