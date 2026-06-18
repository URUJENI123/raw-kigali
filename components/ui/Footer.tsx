// RAW KIGALI - Footer Component

import { Link } from 'wouter';
import { Instagram, Twitter, MessageCircle } from 'lucide-react';

interface FooterProps {
  instagramHandle?: string;
  tiktokHandle?: string;
  whatsappNumber?: string;
  email?: string;
}

export function Footer({
  instagramHandle = 'raw_kigali',
  tiktokHandle = 'raw_kigali',
  whatsappNumber = '+250',
  email = 'hello@raw-kigali.com',
}: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0F0E0D] border-t border-[#2B2D5E]/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-lg font-bold text-[#F7F4EF] tracking-widest mb-2">
              RAW KIGALI
            </h3>
            <p className="text-[#C9BFA8] text-sm font-light">
              Unfinished. Unapologetic.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="text-sm font-semibold text-[#F7F4EF] tracking-widest mb-4">
              Shop
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/shop">
                  <a className="text-[#C9BFA8] text-sm font-light hover:text-[#F7F4EF] transition-colors">
                    All Products
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/drops">
                  <a className="text-[#C9BFA8] text-sm font-light hover:text-[#F7F4EF] transition-colors">
                    Limited Drops
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/custom">
                  <a className="text-[#C9BFA8] text-sm font-light hover:text-[#F7F4EF] transition-colors">
                    Custom Orders
                  </a>
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold text-[#F7F4EF] tracking-widest mb-4">
              Company
            </h4>
            <ul className="space-y-2">
              <li>
                <Link href="/about">
                  <a className="text-[#C9BFA8] text-sm font-light hover:text-[#F7F4EF] transition-colors">
                    About Us
                  </a>
                </Link>
              </li>
              <li>
                <Link href="/contact">
                  <a className="text-[#C9BFA8] text-sm font-light hover:text-[#F7F4EF] transition-colors">
                    Contact
                  </a>
                </Link>
              </li>
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-sm font-semibold text-[#F7F4EF] tracking-widest mb-4">
              Connect
            </h4>
            <div className="flex gap-4">
              <a
                href={`https://instagram.com/${instagramHandle}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#C9BFA8] hover:text-[#F7F4EF] transition-colors"
              >
                <Instagram size={20} />
              </a>
              <a
                href={`https://wa.me/${whatsappNumber.replace(/\D/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#C9BFA8] hover:text-[#F7F4EF] transition-colors"
              >
                <MessageCircle size={20} />
              </a>
              <a
                href={`mailto:${email}`}
                className="text-[#C9BFA8] hover:text-[#F7F4EF] transition-colors"
              >
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#2B2D5E]/20 pt-8">
          <p className="text-center text-[#C9BFA8] text-xs font-light">
            © {currentYear} RAW KIGALI. All rights reserved. | Kigali, Rwanda
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
