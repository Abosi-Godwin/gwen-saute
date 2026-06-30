import React from "react";
import {
    MapPin,
    ArrowRight,
    Flame,
    Utensils,
    CupSoda,
    Phone,
    Leaf
} from "lucide-react";
import { FaWhatsapp, FaFire } from "react-icons/fa";

export default function GwenSauteHome() {
    const whatsappNumber = "2347016700736";
    const whatsappLink = `https://wa.me/${whatsappNumber}?text=Hello%20Gwen%20Sauté,%20I%20would%20like%20to%20place%20an%20order!`;

    // Categorized Menu Data based on the flyer
    const menuCategories = [
        {
            id: "grills",
            title: "Signature Grills",
            icon: <FaFire className="text-amber-500" size={24} />,
            image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=800&auto=format&fit=crop",
            items: [
                { name: "Full Chicken (Big)", price: "₦21,000" },
                { name: "Full Chicken (Small)", price: "₦18,000" },
                { name: "Turkey and Chips", price: "₦13,500" },
                { name: "Chicken and Chips", price: "₦11,500" }
            ]
        },
        {
            id: "shawarma",
            title: "Premium Shawarma",
            icon: <Utensils className="text-amber-500" size={24} />,
            image: "https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=800&auto=format&fit=crop",
            items: [
                { name: "Special Jumbo", price: "₦11,000" },
                { name: "Cheesy Bite Beef", price: "₦10,000" },
                { name: "Cheesy Bite Chicken", price: "₦9,000" },
                { name: "Special Combo", price: "₦7,500" }
            ]
        },
        {
            id: "healthy",
            title: "Healthy Drinks & Parfaits",
            icon: <Leaf className="text-green-400" size={24} />,
            image: "https://images.unsplash.com/photo-1497534446932-c925b458314e?q=80&w=800&auto=format&fit=crop",
            items: [
                { name: "Parfait (Bowl)", price: "₦7,500" },
                { name: "Parfait (Cup)", price: "₦6,000" },
                { name: "Tipsy Tigernut", price: "₦2,700" },
                { name: "Zobo / Yoghurt Drink", price: "₦1,500 - ₦2,500" }
            ]
        }
    ];

    return (
        <main className="min-h-screen bg-neutral-950 font-sans selection:bg-amber-500 selection:text-white pb-24 text-neutral-200">
            {/* Floating Dark Glassmorphism Header */}
            <header className="fixed top-0 w-full z-50 px-4 pt-4">
                <div className="max-w-6xl mx-auto bg-neutral-900/80 backdrop-blur-xl border border-neutral-800 rounded-full h-16 flex items-center justify-between px-3 pr-4 shadow-lg shadow-black/50">
                    <div className="flex items-center gap-2 pl-2">
                        <div className="w-9 h-9 bg-gradient-to-br from-amber-400 to-orange-600 rounded-full flex items-center justify-center shadow-inner">
                            <Flame size={20} className="text-neutral-950" />
                        </div>
                        <span className="font-extrabold text-xl tracking-wider text-white uppercase">
                            Gwen Sauté
                        </span>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="hidden md:flex items-center gap-1 text-sm font-medium text-neutral-400 bg-neutral-800 px-3 py-1.5 rounded-full">
                            <MapPin size={14} className="text-amber-500" />
                            Okpanam Road, Asaba
                        </div>
                        <a
                            href={whatsappLink}
                            target="_blank"
                            rel="noreferrer"
                            className="bg-amber-500 hover:bg-amber-400 text-neutral-950 px-5 py-2 rounded-full text-sm font-bold transition-all flex items-center gap-2"
                        >
                            Order Now
                        </a>
                    </div>
                </div>
            </header>

            {/* Cinematic Hero Section */}
            <section className="relative pt-32 pb-20 px-4 max-w-6xl mx-auto flex flex-col items-center text-center space-y-6">
                {/* Background ambient glow */}
                <div className="absolute top-20 left-1/2 -translate-x-1/2 w-3/4 h-64 bg-orange-600/20 blur-[100px] pointer-events-none rounded-full"></div>

                <div className="inline-flex items-center gap-2 bg-neutral-900 px-4 py-2 rounded-full border border-neutral-800 shadow-sm mx-auto z-10 relative">
                    <FaFire className="text-orange-500 animate-pulse" />
                    <span className="text-sm font-bold text-neutral-300 uppercase tracking-widest">
                        Grills & Healthy Drinks
                    </span>
                </div>

                <h1 className="text-5xl md:text-7xl font-black text-white tracking-tight leading-[1.1] z-10 relative uppercase">
                    Mastering the{" "}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-500 to-red-500">
                        Flame.
                    </span>
                </h1>

                <p className="text-lg text-neutral-400 max-w-2xl mx-auto font-medium z-10 relative">
                    Experience Asaba's finest wood-fired grills, premium jumbo
                    shawarmas, and refreshing healthy parfaits. Perfectly
                    balanced, intensely flavorful.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8 z-10 relative w-full sm:w-auto">
                    <a
                        href={whatsappLink}
                        target="_blank"
                        rel="noreferrer"
                        className="w-full sm:w-auto bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-neutral-950 px-8 py-4 rounded-2xl font-black flex items-center justify-center gap-3 transition-all shadow-lg shadow-orange-500/20 active:scale-95 text-lg"
                    >
                        <FaWhatsapp size={24} />
                        <span>Order via WhatsApp</span>
                    </a>
                </div>
            </section>

            {/* Structured Menu Section */}
            <section
                id="menu"
                className="px-4 max-w-6xl mx-auto py-12 relative z-10"
            >
                <div className="mb-12 text-center md:text-left">
                    <h2 className="text-3xl md:text-4xl font-black text-white uppercase tracking-wide">
                        The Menu
                    </h2>
                    <p className="text-neutral-500 font-medium mt-2">
                        Premium ingredients, crafted to perfection.
                    </p>
                </div>

                <div className="grid lg:grid-cols-3 gap-8">
                    {menuCategories.map(category => (
                        <div
                            key={category.id}
                            className="bg-neutral-900 border border-neutral-800 rounded-3xl overflow-hidden shadow-xl group"
                        >
                            <div className="h-48 relative overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 to-transparent z-10" />
                                <img
                                    src={category.image}
                                    alt={category.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-70"
                                />
                                <div className="absolute bottom-4 left-4 z-20 flex items-center gap-3">
                                    <div className="w-10 h-10 bg-neutral-950/80 rounded-xl flex items-center justify-center backdrop-blur-sm border border-neutral-800">
                                        {category.icon}
                                    </div>
                                    <h3 className="font-bold text-xl text-white">
                                        {category.title}
                                    </h3>
                                </div>
                            </div>

                            <div className="p-6 space-y-4">
                                {category.items.map((item, idx) => (
                                    <div
                                        key={idx}
                                        className="flex justify-between items-center border-b border-neutral-800 pb-3 last:border-0 last:pb-0"
                                    >
                                        <span className="font-medium text-neutral-300">
                                            {item.name}
                                        </span>
                                        <span className="font-bold text-amber-500">
                                            {item.price}
                                        </span>
                                    </div>
                                ))}

                                <a
                                    href={whatsappLink}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="w-full mt-4 bg-neutral-800 hover:bg-neutral-700 text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition-colors"
                                >
                                    Order {category.title}{" "}
                                    <ArrowRight size={16} />
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Footer & Location Info */}
            <footer className="px-4 max-w-6xl mx-auto mt-12 pt-12 border-t border-neutral-900 flex flex-col md:flex-row items-center justify-between gap-6 text-neutral-500">
                <div className="flex items-center gap-2">
                    <Flame size={24} className="text-amber-500" />
                    <span className="font-bold text-xl text-white tracking-widest uppercase">
                        Gwen Sauté
                    </span>
                </div>

                <div className="flex flex-col md:flex-row items-center gap-6 text-sm">
                    <span className="flex items-center gap-2">
                        <MapPin size={16} className="text-amber-500" /> Opposite
                        Legislative Quarters, Okpanam Road, Asaba
                    </span>
                    <span className="flex items-center gap-2">
                        <Phone size={16} className="text-amber-500" /> +234 808
                        674 8229
                    </span>
                </div>
            </footer>
        </main>
    );
}
