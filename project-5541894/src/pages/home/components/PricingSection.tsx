
const PricingSection = () => {
  const benefits = [
    {
      icon: 'ri-money-pound-circle-line',
      title: 'Less Than Insurance Excess',
      description: 'Our competitive prices are often lower than your insurance excess, saving you money'
    },
    {
      icon: 'ri-shield-check-line',
      title: 'Retain Your No Claims Bonus',
      description: 'Avoid claiming on your insurance and keep your no claims discount intact'
    },
    {
      icon: 'ri-time-line',
      title: 'Quick Turnaround',
      description: 'Most repairs completed within a few hours at your location'
    },
    {
      icon: 'ri-star-line',
      title: 'Quality Guarantee',
      description: 'All work is guaranteed and completed to the highest professional standards'
    }
  ];

  const priceList = [
    { service: 'Bumper Scuffs & Scratches', price: '£95' },
    { service: 'Bumper Scuff which requires body filler/plastic welding', price: '£125' },
    { service: 'Full Car Bumper Repairs', price: '£165' },
    { service: 'Scratched or Dented Panel', price: '£140' },
    { service: 'Scratched Panel which requires stud welding/body filler', price: '£165' },
    { service: 'Wing Mirror casing', price: '£45' },
    { service: 'Wing Mirror casing which requires plastic welding/body filler', price: '£65' },
    { service: 'Glass Repair', price: '£65' }
  ];

  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Affordable Pricing</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Competitive rates that won't break the bank. Get a free, no-obligation quote today
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {benefits.map((benefit, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-white rounded-xl p-6 border border-gray-200 hover:border-blue-600 transition-all duration-300 hover:shadow-lg"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center mb-4">
                <i className={`${benefit.icon} text-2xl text-white`}></i>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{benefit.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{benefit.description}</p>
            </div>
          ))}
        </div>

        {/* Price Guide */}
        <div className="mb-16">
          <div className="text-center mb-8">
            <h3 className="text-3xl font-bold text-gray-900 mb-3">Average Guide Prices</h3>
            <p className="text-base text-gray-600">
              Below is an average guide price of repairs using only the best materials and equipment!
            </p>
          </div>
          <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
            <div className="divide-y divide-gray-200">
              {priceList.map((item, index) => (
                <div
                  key={index}
                  className="flex justify-between items-center p-5 hover:bg-gray-50 transition-colors"
                >
                  <span className="text-sm md:text-base text-gray-700 font-medium pr-4">{item.service}</span>
                  <span className="text-lg md:text-xl font-bold text-blue-600 whitespace-nowrap">{item.price}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 md:p-12">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-3xl md:text-4xl font-bold text-white mb-4">
                Get Your Free Quote Today
              </h3>
              <p className="text-white/90 text-base mb-6 leading-relaxed">
                Every repair is unique, which is why we provide personalized quotes based on your specific needs. Contact us today for a free, no-obligation assessment. We'll provide a transparent quote with no hidden fees.
              </p>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start">
                  <i className="ri-check-line text-blue-400 text-xl mr-3 mt-0.5"></i>
                  <span className="text-white/90 text-sm">Free consultation and damage assessment</span>
                </li>
                <li className="flex items-start">
                  <i className="ri-check-line text-blue-400 text-xl mr-3 mt-0.5"></i>
                  <span className="text-white/90 text-sm">Transparent pricing with no hidden costs</span>
                </li>
                <li className="flex items-start">
                  <i className="ri-check-line text-blue-400 text-xl mr-3 mt-0.5"></i>
                  <span className="text-white/90 text-sm">Flexible payment options available</span>
                </li>
                <li className="flex items-start">
                  <i className="ri-check-line text-blue-400 text-xl mr-3 mt-0.5"></i>
                  <span className="text-white/90 text-sm">Same-day service for most repairs</span>
                </li>
              </ul>
            </div>
            <div className="bg-white rounded-xl p-8 shadow-2xl">
              <div className="text-center mb-6">
                <div className="inline-block bg-blue-50 rounded-full p-4 mb-4">
                  <i className="ri-phone-line text-4xl text-blue-600"></i>
                </div>
                <h4 className="text-2xl font-bold text-gray-900 mb-2">Call for a Quote</h4>
                <p className="text-sm text-gray-600">Speak directly with our expert team</p>
              </div>
              <a
                href="tel:07811594987"
                className="block w-full bg-gradient-to-r from-blue-600 to-blue-700 text-white text-center px-8 py-4 rounded-lg text-lg font-semibold hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg whitespace-nowrap cursor-pointer mb-4"
              >
                07811 59 49 87
              </a>
              <div className="text-center">
                <p className="text-sm text-gray-500 mb-2">Or email us at</p>
                <a
                  href="mailto:info@bumperscuffshrewsbury.co.uk"
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium cursor-pointer"
                >
                  info@bumperscuffshrewsbury.co.uk
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
