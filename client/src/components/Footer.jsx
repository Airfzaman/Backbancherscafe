import logoImage from '../assets/logo.png';
import { footerLinks } from "../assets/assets";

const Footer = () => {
    return (
        <footer className="px-6 md:px-16 lg:px-24 xl:px-32 mt-24 bg-gray-900 text-gray-300">
            
            {/* Top Section */}
            <div className="flex flex-col md:flex-row items-start justify-between gap-10 py-12 border-b border-gray-700">
                
                {/* Logo + Description */}
                <div>
                    <img
                        src={logoImage}
                        alt="Backbenchers Cafe"
                        className="w-36 md:w-40 lg:w-44 object-contain"
                    />

                    <p className="max-w-[420px] mt-6 text-gray-400 text-sm leading-relaxed">
                        Welcome to <span className="text-white font-semibold">Backbenchers Cafe</span> — 
                        where great food meets great vibes. From quick bites to full meals, 
                        we serve freshly prepared dishes crafted with passion.
                    </p>
                </div>

                {/* Links */}
                <div className="flex flex-wrap justify-between w-full md:w-[45%] gap-8">
                    {footerLinks.map((section, index) => (
                        <div key={index}>
                            <h3 className="font-semibold text-white text-base mb-3">
                                {section.title}
                            </h3>
                            <ul className="text-sm space-y-2">
                                {section.links.map((link, i) => (
                                    <li key={i}>
                                        <a
                                            href={link.url}
                                            className="hover:text-white transition duration-200"
                                        >
                                            {link.text}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>

            {/* Bottom Section */}
            <div className="py-5 text-center text-sm text-gray-500">
                © {new Date().getFullYear()} Backbenchers Cafe. All Rights Reserved.
            </div>
        </footer>
    );
};

export default Footer;