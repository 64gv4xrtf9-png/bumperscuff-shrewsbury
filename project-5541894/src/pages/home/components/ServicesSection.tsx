const ServicesSection = () => {
  const services = [
    {
      title: 'Bumper Scuffs',
      description: 'Professional repair of scuffed and scratched bumpers, restoring them to their original condition.',
      image: 'https://static.readdy.ai/image/d07f8cd9ec482a72981188171ef199c9/71cadf22f6c20a41f91b3ab6b41bb6e7.jpeg',
      icon: 'ri-car-line'
    },
    {
      title: 'Paintwork Scratches',
      description: 'Expert removal of scratches and paint damage, matching your vehicle\'s original color perfectly.',
      image: 'https://static.readdy.ai/image/d07f8cd9ec482a72981188171ef199c9/6bd5c5792cfba956fa41e7ca5e7c2fe7.jpeg',
      icon: 'ri-brush-line'
    },
    {
      title: 'Headlight Repairs',
      description: 'Restoration of cloudy or damaged headlights to improve visibility and appearance.',
      image: 'https://static.readdy.ai/image/d07f8cd9ec482a72981188171ef199c9/f0dc18a187116da2dd142bbdf6e0cd3d.jpeg',
      icon: 'ri-lightbulb-line'
    },
    {
      title: 'Alloy Wheel Refurbishment',
      description: 'Complete refurbishment of kerbed and damaged alloy wheels to like-new condition.',
      image: 'https://static.readdy.ai/image/d07f8cd9ec482a72981188171ef199c9/b347c0256b03bf697827b50a905f3de3.jpeg',
      icon: 'ri-steering-2-line'
    }
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Services</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We offer a comprehensive range of mobile car body repair services to keep your vehicle looking its best
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
            >
              <div className="relative h-56 w-full overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute bottom-4 left-4 w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                  <i className={`${service.icon} text-2xl text-white`}></i>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{service.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-600 to-blue-700 rounded-2xl p-8 md:p-12 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
            Professional & Efficient Service
          </h3>
          <p className="text-white/95 text-base mb-6 max-w-3xl mx-auto">
            We take great pride in our work and can make cosmetic damage on your car disappear in a few hours. Our mobile service means we come to you, saving you time and hassle.
          </p>
          <a
            href="tel:07811594987"
            className="inline-block bg-white text-blue-600 px-8 py-3 rounded-lg text-base font-semibold hover:bg-gray-100 transition-all shadow-lg whitespace-nowrap cursor-pointer"
          >
            Call Now: 07811 59 49 87
          </a>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
