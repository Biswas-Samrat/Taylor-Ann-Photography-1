
import React from 'react';
import { Instagram, Facebook, Linkedin, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  
  const socialLinks = [
    { icon: Instagram, href: '#', label: 'Instagram' },
    { icon: Facebook, href: '#', label: 'Facebook' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' }
  ];
  
  return (
    <footer className="bg-card text-card-foreground border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center space-y-6">
          <p className="text-2xl font-bold font-['Playfair_Display']">
            Taylor Ann Photography
          </p>
          
          <div className="flex justify-center items-center space-x-6">
            <div className="flex items-center space-x-2 text-sm">
              <Mail size={16} />
              <span>hello@taylorannphoto.com</span>
            </div>
            <div className="flex items-center space-x-2 text-sm">
              <MapPin size={16} />
              <span>Manhattan, IL</span>
            </div>
          </div>
          
          <div className="flex justify-center items-center space-x-6">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="text-card-foreground hover:text-wine-red transition-colors duration-300"
              >
                <social.icon size={20} />
              </a>
            ))}
          </div>
          
          <div className="pt-6 border-t border-border">
            <p className="text-sm text-card-foreground/70">
              © {currentYear} Taylor Ann Photography. All rights reserved.
            </p>
            <div className="flex justify-center items-center space-x-4 mt-2">
              <a href="#" className="text-sm text-card-foreground/70 hover:text-wine-red transition-colors duration-300">
                Privacy Policy
              </a>
              <span className="text-card-foreground/70">•</span>
              <a href="#" className="text-sm text-card-foreground/70 hover:text-wine-red transition-colors duration-300">
                Terms of Service
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
