
import { useState } from 'react';

const GallerySection = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const galleryImages = [
    {
      src: 'https://static.readdy.ai/image/d07f8cd9ec482a72981188171ef199c9/71cadf22f6c20a41f91b3ab6b41bb6e7.jpeg',
      title: 'Bumper Repair Work',
      category: 'Bumper Work'
    },
    {
      src: 'https://static.readdy.ai/image/d07f8cd9ec482a72981188171ef199c9/6bd5c5792cfba956fa41e7ca5e7c2fe7.jpeg',
      title: 'Car Body Repair',
      category: 'Paint Work'
    },
    {
      src: 'https://static.readdy.ai/image/d07f8cd9ec482a72981188171ef199c9/0ff022d7d43b6efc932918253d01e133.jpeg',
      title: 'Professional Repair Work',
      category: 'Paint Work'
    },
    {
      src: 'https://static.readdy.ai/image/d07f8cd9ec482a72981188171ef199c9/8c56762168653ab05075984b3d2e83dd.jpeg',
      title: 'Quality Repair Service',
      category: 'Paint Work'
    }
  ];

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Our Work Gallery</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            See the quality of our work through our gallery of completed repairs
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="group relative h-80 w-full rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 cursor-pointer"
              onClick={() => setSelectedImage(image.src)}
            >
              <img
                src={image.src}
                alt={image.title}
                className="w-full h-full object-cover object-center group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <span className="inline-block bg-blue-600 text-white text-xs font-semibold px-3 py-1 rounded-full mb-2">
                    {image.category}
                  </span>
                  <h3 className="text-white font-bold text-lg">{image.title}</h3>
                </div>
              </div>
              <div className="absolute top-4 right-4 w-10 h-10 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <i className="ri-zoom-in-line text-white text-xl"></i>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-base text-gray-600 mb-6">
            Want to see more of our work? Follow us on social media or contact us for more examples
          </p>
          <a
            href="https://www.facebook.com/people/Paint-Medic/100054250220536/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-gradient-to-r from-blue-600 to-blue-700 text-white px-8 py-3 rounded-lg text-base font-semibold hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg whitespace-nowrap cursor-pointer"
          >
            <i className="ri-facebook-fill text-xl mr-2"></i>
            Visit Our Facebook Page
          </a>
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-4 right-4 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors cursor-pointer"
            onClick={() => setSelectedImage(null)}
          >
            <i className="ri-close-line text-white text-2xl"></i>
          </button>
          <img
            src={selectedImage}
            alt="Gallery image"
            className="max-w-full max-h-full object-contain rounded-lg"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
};

export default GallerySection;
