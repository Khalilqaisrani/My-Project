import React, { useEffect, useState } from "react";
import { Mail, Twitter, Facebook, Instagram, Github } from "lucide-react";
import { Link } from "react-router-dom";
import { doc, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";

const Footer = () => {
  const [footer, setFooter] = useState(null);

  useEffect(() => {

    const ref = doc(db, "site_content", "footer");
    const unsub = onSnapshot(ref, (snap) => {
      if (snap.exists()) {
        setFooter(snap.data());
      }
    });

    return () => unsub();
  }, []);

  if (!footer) return null;

  return (
    <footer className="bg-[#F0F0F0] mt-24 relative pt-36 sm:pt-40 pb-10">

      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2
                      w-[92%] sm:w-[90%] md:w-3/4 bg-black
                      rounded-2xl p-5 sm:p-6 md:p-10
                      flex flex-col md:flex-row items-start md:items-center
                      justify-between gap-5 shadow-xl z-10">

        <h2 className="font-display text-white text-xl sm:text-2xl md:text-4xl font-bold uppercase max-w-lg">
          {footer.newsletterText || "STAY UP TO DATE ABOUT OUR LATEST OFFERS"}
        </h2>

        <div className="flex flex-col gap-3 w-full md:w-auto">
          <div className="bg-white rounded-full px-4 py-3 flex items-center gap-2 md:w-80">
            <Mail size={18} className="text-gray-400" />
            <input
              type="email"
              placeholder="Enter your email address"
              className="outline-none flex-1 text-sm"
            />
          </div>

          <button className="bg-white rounded-full py-3 text-sm font-medium hover:bg-gray-100 transition-all active:scale-95">
            Subscribe to Newsletter
          </button>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-10">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 border-b pb-12">


          <div className="col-span-2 md:col-span-1 flex flex-col gap-4">
            <h3 className="font-bold text-3xl uppercase italic">
              <Link to="/">{footer.brandName || "SHOP.CO"}</Link>
            </h3>

            <p className="text-gray-500 text-sm leading-relaxed">
              {footer.description || "We have clothes that suit your style and which you’re proud to wear."}
            </p>

            <div className="flex gap-3">
              {[
                { Icon: Twitter, url: footer.socials?.twitter },
                { Icon: Facebook, url: footer.socials?.facebook },
                { Icon: Instagram, url: footer.socials?.instagram },
                { Icon: Github, url: footer.socials?.github },
              ].filter(item => item.url).map((item, i) => (
                <a
                  key={i}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white p-2 rounded-full border hover:bg-black hover:text-white transition-all shadow-sm"
                >
                  <item.Icon size={16} />
                </a>
              ))}
            </div>

          </div>


          {footer.sections?.map((section, i) => (
            <div key={i} className="flex flex-col gap-4">
              <h4 className="font-bold uppercase text-sm tracking-widest">
                {section.title}
              </h4>

              <ul className="flex flex-col gap-3 text-gray-500 text-sm">
                {section.links?.map((link, index) => (
                  <li key={index}>
                    <Link to={link.path} className="hover:text-black transition-colors font-medium">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>


        <div className="flex flex-col md:flex-row justify-between items-center pt-6 gap-4">
          <p className="text-gray-500 text-[12px] font-medium">
            {footer.brandName || "Shop.co"} © 2000-{new Date().getFullYear()}, All Rights Reserved
          </p>

          <div className="flex gap-2 flex-wrap">

            {footer.payments?.map((pay) => (
              <div key={pay} className="bg-white px-3 py-1.5 border border-gray-100 rounded shadow-sm text-[10px] font-black text-gray-400 uppercase">
                {pay}
              </div>
            )) || (
                <>
                  <div className="bg-white px-3 py-1.5 border border-gray-100 rounded shadow-sm text-[10px] font-black text-gray-400 italic">VISA</div>
                  <div className="bg-white px-3 py-1.5 border border-gray-100 rounded shadow-sm text-[10px] font-black text-gray-400 italic">MASTERCARD</div>
                  <div className="bg-white px-3 py-1.5 border border-gray-100 rounded shadow-sm text-[10px] font-black text-gray-400 italic">PAYPAL</div>
                </>
              )}
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;