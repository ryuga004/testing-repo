import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/components/landing/HeroSection";
import CategoriesSection from "@/components/landing/CategoriesSection";
import FeaturedItems from "@/components/landing/FeaturedItems";
import HowItWorks from "@/components/landing/HowItWorks";

export default function Home() {
    return (
        <div className="flex min-h-screen flex-col">
            <Navbar />
            <main className="flex-1">
                <HeroSection />
                <CategoriesSection />
                <FeaturedItems />
                <HowItWorks />
            </main>
            <Footer />
        </div>
    );
}
