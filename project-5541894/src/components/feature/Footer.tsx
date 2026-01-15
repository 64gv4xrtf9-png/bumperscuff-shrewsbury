
const Footer = () => {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gradient-to-br from-gray-900 to-gray-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Logo & Description */}
          <div>
            <img
              src="https://static.readdy.ai/image/d07f8cd9ec482a72981188171ef199c9/e6ea9adbf4ecfccc9a00fdb92d20e8ee.png"
              alt="Paint Medic Logo"
              className="h-10 w-auto mb-4"
            />
            <p className="text-white/80 text-sm leading-relaxed mb-4">
              Professional mobile car body repair services in Shrewsbury and surrounding areas. Over 25 years of experience.
            </p>
            <a
              href="https://www.facebook.com/people/Paint-Medic/100054250220536/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center w-10 h-10 bg-white/10 hover:bg-blue-600 rounded-full transition-colors cursor-pointer"
            >
              <i className="ri-facebook-fill text-xl"></i>
            </a>
          </div>

          {/* Main Menu */}
          <div>
            <h4 className="text-base font-bold text-white mb-4">Main Menu</h4>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => scrollToSection('home')}
                  className="text-white/80 hover:text-blue-400 text-sm transition-colors cursor-pointer"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('services')}
                  className="text-white/80 hover:text-blue-400 text-sm transition-colors cursor-pointer"
                >
                  Our Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('pricing')}
                  className="text-white/80 hover:text-blue-400 text-sm transition-colors cursor-pointer"
                >
                  Pricing
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('about')}
                  className="text-white/80 hover:text-blue-400 text-sm transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('gallery')}
                  className="text-white/80 hover:text-blue-400 text-sm transition-colors cursor-pointer"
                >
                  Gallery
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection('contact')}
                  className="text-white/80 hover:text-blue-400 text-sm transition-colors cursor-pointer"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-base font-bold text-white mb-4">Services</h4>
            <ul className="space-y-2">
              <li className="text-white/80 text-sm">Bumper Scuffs</li>
              <li className="text-white/80 text-sm">Paintwork Scratches</li>
              <li className="text-white/80 text-sm">Headlight Repairs</li>
              <li className="text-white/80 text-sm">Alloy Wheel Refurbishment</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-base font-bold text-white mb-4">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-start">
                <i className="ri-phone-line text-blue-400 text-lg mr-2 mt-0.5"></i>
                <a href="tel:07811594987" className="text-white/80 hover:text-blue-400 text-sm transition-colors cursor-pointer">
                  07811 59 49 87
                </a>
              </li>
              <li className="flex items-start">
                <i className="ri-mail-line text-blue-400 text-lg mr-2 mt-0.5"></i>
                <a href="mailto:info@bumperscuffshrewsbury.co.uk" className="text-white/80 hover:text-blue-400 text-sm transition-colors cursor-pointer break-all">
                  info@bumperscuffshrewsbury.co.uk
                </a>
              </li>
              <li className="flex items-start">
                <i className="ri-map-pin-line text-blue-400 text-lg mr-2 mt-0.5"></i>
                <span className="text-white/80 text-sm">
                  Mike Archer Alford Gardens, Myddle Shrewsbury, SY4 3RG
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-white/60 text-sm mb-4 md:mb-0">
              Paint Medic © All rights reserved {new Date().getFullYear()}.
            </p>
            <a
              href="https://readdy.ai/?ref=logo"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/60 hover:text-blue-400 text-sm transition-colors cursor-pointer"
            >
              Powered by Readdy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
