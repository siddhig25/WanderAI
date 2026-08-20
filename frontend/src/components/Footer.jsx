function Footer() {
  return (
    <footer className="bg-black text-white pt-16 sm:pt-20 lg:pt-30 pb-12 sm:pb-16 lg:pb-24">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-8">
        {/* Top Section */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12 lg:gap-16 py-12 sm:py-16 lg:py-20 border-b border-white/10">
          {/* Logo */}

          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold">WanderAI</h2>

            <p className="text-gray-400 mt-5 leading-7 text-sm sm:text-base">
              Discover destinations, build AI-powered itineraries and explore
              the world smarter.
            </p>
          </div>

          {/* Explore */}

          <div>
            <h3 className="text-lg font-medium mb-5">Explore</h3>

            <ul className="space-y-3 sm:space-y-4 text-gray-400 text-sm sm:text-base">
              <li className="hover:text-white cursor-pointer transition">
                Destinations
              </li>

              <li className="hover:text-white cursor-pointer transition">
                Experiences
              </li>

              <li className="hover:text-white cursor-pointer transition">
                Travel Guides
              </li>

              <li className="hover:text-white cursor-pointer transition">
                Stories
              </li>
            </ul>
          </div>

          {/* Company */}

          <div>
            <h3 className="text-lg font-medium mb-5">Company</h3>

            <ul className="space-y-3 sm:space-y-4 text-gray-400 text-sm sm:text-base">
              <li className="hover:text-white cursor-pointer transition">
                About Us
              </li>

              <li className="hover:text-white cursor-pointer transition">
                Careers
              </li>

              <li className="hover:text-white cursor-pointer transition">
                Contact
              </li>

              <li className="hover:text-white cursor-pointer transition">
                Blog
              </li>
            </ul>
          </div>

          {/* Newsletter */}

          <div>
            <h3 className="text-lg font-medium mb-5">Stay Updated</h3>

            <p className="text-gray-400 text-sm sm:text-base leading-7">
              Get travel inspiration and AI travel tips.
            </p>
          </div>
        </div>

        {/* Bottom Section */}

        <div className="flex flex-col md:flex-row justify-between items-center gap-5 pt-8 text-center md:text-left">
          <p className="text-gray-500 text-xs sm:text-sm">
            © 2026 WanderAI. All rights reserved.
          </p>

          <div className="flex flex-wrap justify-center md:justify-end gap-5 sm:gap-8 text-gray-500 text-xs sm:text-sm">
            <p className="hover:text-white cursor-pointer transition">
              Privacy
            </p>

            <p className="hover:text-white cursor-pointer transition">Terms</p>

            <p className="hover:text-white cursor-pointer transition">
              Cookies
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
