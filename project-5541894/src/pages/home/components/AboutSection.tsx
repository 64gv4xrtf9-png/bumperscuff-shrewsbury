const AboutSection = () => {
  return (
    <section id="about" className="py-20 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">About Paint Medic</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Over 25 years of excellence in mobile car body repair services
          </p>
        </div>

        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12">
            <h3 className="text-3xl font-bold text-gray-900 mb-6">Mike Archer</h3>
            <p className="text-base text-gray-700 mb-4 leading-relaxed">
              Mike Archer is the founder and operator of Paint Medic. Mike has been in the industry for over 25 years and since setting up his repair shop over 6 years ago in Shrewsbury, he is still providing a mobile service covering a huge 30 mile radius.
            </p>
            <p className="text-base text-gray-700 mb-6 leading-relaxed">
              Outside of this 30 mile radius, Mike can still carry out repairs, but would normally include an additional travel cost. Mike has built a strong following of clients during the past 25 years, all of whom speak very highly of his quality work and friendly nature.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                <div className="text-3xl font-bold text-blue-600 mb-1">25+</div>
                <div className="text-sm text-gray-700">Years Experience</div>
              </div>
              <div className="bg-blue-50 rounded-lg p-4 border border-blue-200">
                <div className="text-3xl font-bold text-blue-600 mb-1">30</div>
                <div className="text-sm text-gray-700">Mile Service Radius</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <h3 className="text-3xl font-bold text-gray-900 mb-8 text-center">What Our Customers Say</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  <i className="ri-star-fill text-lg"></i>
                  <i className="ri-star-fill text-lg"></i>
                  <i className="ri-star-fill text-lg"></i>
                  <i className="ri-star-fill text-lg"></i>
                  <i className="ri-star-fill text-lg"></i>
                </div>
              </div>
              <p className="text-sm text-gray-700 mb-4 leading-relaxed">
                "Mike did an absolutely brilliant job on my car bumper. You honestly can't tell there was ever any damage. Very professional service and came to my workplace which was so convenient. Highly recommend!"
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 font-semibold text-sm">SJ</span>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-semibold text-gray-900">Sarah Johnson</p>
                  <p className="text-xs text-gray-500">Shrewsbury</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  <i className="ri-star-fill text-lg"></i>
                  <i className="ri-star-fill text-lg"></i>
                  <i className="ri-star-fill text-lg"></i>
                  <i className="ri-star-fill text-lg"></i>
                  <i className="ri-star-fill text-lg"></i>
                </div>
              </div>
              <p className="text-sm text-gray-700 mb-4 leading-relaxed">
                "I've used Mike's services twice now and both times the results have been outstanding. Fair pricing, excellent communication, and the quality of work is second to none. Won't go anywhere else!"
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 font-semibold text-sm">DT</span>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-semibold text-gray-900">David Thompson</p>
                  <p className="text-xs text-gray-500">Telford</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
              <div className="flex items-center mb-4">
                <div className="flex text-yellow-400">
                  <i className="ri-star-fill text-lg"></i>
                  <i className="ri-star-fill text-lg"></i>
                  <i className="ri-star-fill text-lg"></i>
                  <i className="ri-star-fill text-lg"></i>
                  <i className="ri-star-fill text-lg"></i>
                </div>
              </div>
              <p className="text-sm text-gray-700 mb-4 leading-relaxed">
                "Had some nasty scratches on my car door that I thought would cost a fortune to fix. Mike gave me a very reasonable quote and the repair was perfect. Really friendly guy and very reliable. Thank you!"
              </p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 font-semibold text-sm">EM</span>
                </div>
                <div className="ml-3">
                  <p className="text-sm font-semibold text-gray-900">Emma Mitchell</p>
                  <p className="text-xs text-gray-500">Oswestry</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 md:p-12">
          <h3 className="text-3xl md:text-4xl font-bold text-white mb-8 text-center">
            Why Choose Us for Car Body Repairs in Shrewsbury?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-xl font-bold text-white mb-4 flex items-center">
                <i className="ri-user-heart-line text-blue-400 text-2xl mr-3"></i>
                Customer Trust and Satisfaction
              </h4>
              <p className="text-white/90 text-sm leading-relaxed mb-6">
                We have built a strong following of clients who speak highly of our quality work and friendly nature. You can find many positive reviews from happy customers who trust us with their vehicles. We believe in excellent communication from the first contact until the job is completed.
              </p>

              <h4 className="text-xl font-bold text-white mb-4 flex items-center">
                <i className="ri-time-line text-blue-400 text-2xl mr-3"></i>
                A Convenient and Efficient Service
              </h4>
              <p className="text-white/90 text-sm leading-relaxed">
                Our mobile service is built around your needs. We arrange a time and location that works for you, providing a quote with no obligation. The efficiency of our team ensures a fast turnaround without compromising on quality.
              </p>
            </div>
            <div>
              <h4 className="text-xl font-bold text-white mb-4 flex items-center">
                <i className="ri-shield-star-line text-blue-400 text-2xl mr-3"></i>
                Quality and Professionalism You Can Rely On
              </h4>
              <p className="text-white/90 text-sm leading-relaxed mb-6">
                As experts in car body repair, we work on any car brand or model. Our goal is to provide a service that you are completely happy with. We use the latest techniques to ensure every repair, from a small scratch to a full respray, is completed to the highest standard.
              </p>

              <h4 className="text-xl font-bold text-white mb-4 flex items-center">
                <i className="ri-map-pin-line text-blue-400 text-2xl mr-3"></i>
                Serving Shrewsbury & Surrounding Areas
              </h4>
              <p className="text-white/90 text-sm leading-relaxed">
                Based in Shrewsbury, we proudly serve customers throughout Shropshire and the surrounding areas. Our mobile service brings professional car body repairs directly to your doorstep, whether at home or work.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
