'use client';
import Link from "next/link";
import { MapPin, Mail, Phone, ChevronUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-[#0d5a8f] text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          {/* Location Map */}
          <div>
            <h3 className="text-xl font-bold mb-6">Location Map</h3>
            <div className="bg-white rounded overflow-hidden">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3531.8447449469744!2d85.32833631506213!3d27.72556098279234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb191f4e3c2e37%3A0x5e8e0e0f0f0f0f0f!2sKantimarga%2C%20Kathmandu%2044600!5e0!3m2!1sen!2snp!4v1234567890123!5m2!1sen!2snp"
                width="100%"
                height="200"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Asha International Location"
              />
            </div>
          </div>

          {/* Sitemap Links */}
          <div>
            <h3 className="text-xl font-bold mb-6">Sitemap Links</h3>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/about/introduction"
                  className="hover:text-gray-300 transition-colors flex items-center"
                >
                  <span className="mr-2">›</span> Introduction
                </Link>
              </li>
              <li>
                <Link
                  href="/about/organization-chart"
                  className="hover:text-gray-300 transition-colors flex items-center"
                >
                  <span className="mr-2">›</span> Organization Chart
                </Link>
              </li>
              <li>
                <Link
                  href="/about/chairman-message"
                  className="hover:text-gray-300 transition-colors flex items-center"
                >
                  <span className="mr-2">›</span> Message From Chairman
                </Link>
              </li>
            </ul>
          </div>

          {/* Useful Links */}
          <div>
            <h3 className="text-xl font-bold mb-6">Useful Links</h3>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://dofe.gov.np"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gray-300 transition-colors flex items-center"
                >
                  <span className="mr-2">›</span> DOFE
                </a>
              </li>
              <li>
                <a
                  href="https://www.rba.gov.np"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gray-300 transition-colors flex items-center"
                >
                  <span className="mr-2">›</span> RBA
                </a>
              </li>
              <li>
                <a
                  href="https://www.ilo.org"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gray-300 transition-colors flex items-center"
                >
                  <span className="mr-2">›</span> ILO
                </a>
              </li>
              <li>
                <a
                  href="https://mofa.gov.np"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gray-300 transition-colors flex items-center"
                >
                  <span className="mr-2">›</span> MOFA
                </a>
              </li>
            </ul>
          </div>

          {/* For Complaints */}
          <div>
            <h3 className="text-xl font-bold mb-6">For Complaints</h3>
            <div className="bg-white p-2 rounded">
              <img
                src="/images/qr-code.png"
                alt="Complaints QR Code"
                className="w-full max-w-[150px]"
              />
            </div>
          </div>

          {/* Our Contacts */}
          <div>
            <h3 className="text-xl font-bold mb-6">Our Contacts</h3>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin size={20} className="flex-shrink-0 mt-1" />
                <p className="text-sm">
                  Kantimarga, Maharajgunj,
                  <br />
                  Kathmandu, Nepal
                </p>
              </div>

              <div className="flex items-start gap-3">
                <Mail size={20} className="flex-shrink-0 mt-1" />
                <div className="text-sm">
                  <a
                    href="mailto:ashagroup.org@gmail.com"
                    className="hover:text-gray-300 block"
                  >
                    ashagroup.org@gmail.com
                  </a>
                  <a
                    href="mailto:hr.asha@ashaintl.com"
                    className="hover:text-gray-300 block"
                  >
                    hr.asha@ashaintl.com
                  </a>
                  <a
                    href="mailto:ashaintl7@gmail.com"
                    className="hover:text-gray-300 block"
                  >
                    ashaintl7@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone size={20} className="flex-shrink-0 mt-1" />
                <div className="text-sm">
                  <a
                    href="tel:+9771-14541361"
                    className="hover:text-gray-300 block"
                  >
                    +977-1-4541361
                  </a>
                  <a
                    href="tel:+9771-14539911"
                    className="hover:text-gray-300 block"
                  >
                    +977-1-4539911
                  </a>
                  <a
                    href="tel:+9771-14543967"
                    className="hover:text-gray-300 block"
                  >
                    +977-1-4543967
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright Bar */}
      <div className="bg-[#094870] py-4">
        <div className="container mx-auto px-4 text-center text-sm text-gray-300">
          © Copyright 2023. All Rights Reserved.
        </div>
      </div>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 bg-[#4A9FD8] hover:bg-[#0d5a8f] text-white p-3 rounded shadow-lg transition-colors z-50"
        aria-label="Scroll to top"
      >
        <ChevronUp size={24} />
      </button>
    </footer>
  );
}
