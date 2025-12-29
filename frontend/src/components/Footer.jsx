import React from "react";
import { Mail, Twitter, Facebook, Instagram, Github } from "lucide-react";
import { Link } from "react-router-dom"; 

const Footer = () => {

  const sections = [
    {
      title: "Company",
      links: [
        { label: "About", path: "/about" },
        { label: "Features", path: "/features" },
        { label: "Works", path: "/works" },
        { label: "Career", path: "/career" },
      ],
    },
    {
      title: "Help",
      links: [
        { label: "Customer Support", path: "/support" },
        { label: "Delivery Details", path: "/delivery" },
        { label: "Terms & Conditions", path: "/terms" },
        { label: "Privacy Policy", path: "/privacy" },
      ],
    },
    {
      title: "FAQ",
      links: [
        { label: "Account", path: "/account" },
        { label: "Manage Deliveries", path: "/manage-deliveries" },
        { label: "Orders", path: "/orders" },
        { label: "Payments", path: "/payments" },
      ],
    },
    {
      title: "Resources",
      links: [
        { label: "Free eBooks", path: "/ebooks" },
        { label: "Development Tutorial", path: "/tutorials" },
        { label: "How to - Blog", path: "/blog" },
        { label: "Youtube Playlist", path: "/playlist" },
      ],
    },
  ];

  return (
    <footer className="bg-[#F0F0F0] mt-24 relative pt-36 sm:pt-40 pb-10">

      {/* Newsletter Box */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 
                      w-[92%] sm:w-[90%] md:w-3/4 bg-black 
                      rounded-2xl p-5 sm:p-6 md:p-10 
                      flex flex-col md:flex-row items-start md:items-center 
                      justify-between gap-5 sm:gap-6 
                      shadow-xl z-10">

        <h2 className="font-display text-white 
                       text-xl sm:text-2xl md:text-4xl 
                       font-bold uppercase leading-tight 
                       max-w-full md:max-w-lg">
          Stay upto date about our latest offers
        </h2>

        <div className="flex flex-col gap-3 w-full md:w-auto">
          <div className="bg-white rounded-full px-4 py-3 flex items-center gap-2 w-full md:w-80">
            <Mail className="text-gray-400 shrink-0" size={18} />
            <input
              type="email"
              placeholder="Enter your email address"
              className="outline-none flex-1 text-xs sm:text-sm min-w-0"
            />
          </div>

          <button className="bg-white text-black font-medium 
                             rounded-full px-4 py-3 w-full 
                             text-xs sm:text-sm
                             hover:bg-gray-100 transition-colors">
            Subscribe to Newsletter
          </button>
        </div>
      </div>

      <div className="container mx-auto px-3 sm:px-4 md:px-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 
                        gap-6 sm:gap-8 
                        border-b border-gray-300 pb-10 sm:pb-12">

          {/* Brand Column */}
          <div className="col-span-2 sm:col-span-3 md:col-span-1 flex flex-col gap-4">
            <h3 className="font-display font-bold text-2xl sm:text-3xl uppercase">
              <Link to="/">SHOP.CO</Link>
            </h3>

            <p className="text-gray-500 text-xs sm:text-sm leading-relaxed">
              We have clothes that suits your style and which you're proud to
              wear. From women to men.
            </p>

            <div className="flex gap-3">
              {[
                { Icon: Twitter, url: "https://twitter.com" },
                { Icon: Facebook, url: "https://facebook.com" },
                { Icon: Instagram, url: "https://instagram.com" },
                { Icon: Github, url: "https://github.com" },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white p-2 rounded-full border border-gray-200 
                             hover:bg-black hover:text-white transition-colors"
                >
                  <social.Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Dynamic Links */}
          {sections.map((section, idx) => (
            <div key={idx} className="flex flex-col gap-3 sm:gap-4">
              <h4 className="font-bold uppercase tracking-wider text-xs sm:text-sm md:text-base">
                {section.title}
              </h4>

              <ul className="flex flex-col gap-2 sm:gap-3 text-gray-500 text-xs sm:text-sm">
                {section.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.path}
                      className="hover:text-black transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Copyright */}
        <div className="flex flex-col md:flex-row justify-between items-center pt-6 gap-4">
          <p className="text-gray-500 text-xs sm:text-sm text-center md:text-left">
            Shop.co © 2000-2023, All Rights Reserved
          </p>

          <div className="flex flex-wrap justify-center gap-2">
            {["Visa", "Mastercard", "PayPal", "ApplePay"].map((pay) => (
              <div
                key={pay}
                className="bg-white px-3 py-1.5 rounded border 
                           border-gray-200 text-[10px] sm:text-xs 
                           font-bold text-gray-600 shadow-sm"
              >
                {pay}
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
