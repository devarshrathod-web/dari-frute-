import React, { useState, useEffect } from 'react';
import { 
  ShoppingBag, 
  Star, 
  Phone, 
  Mail, 
  MapPin, 
  Award, 
  Leaf, 
  Heart,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const products = [
    {
      name: "Premium Almonds", 
      description: "Rich, crunchy premium quality almonds",
      price: "₹850/kg",
      image: "https://i.pinimg.com/736x/3f/54/ea/3f54ea563d924f93031a835d353e5b03.jpg"
    },
    {
      name: "Premium Cashews",
      description: "Premium grade cashew nuts",
      price: "₹950/kg",
      image: "https://i.pinimg.com/736x/37/3d/33/373d33d39b2dadb0040c098f4e426a23.jpg"
    },
    {
      name: "Golden Raisins",
      description: "Sun-dried golden raisins",
      price: "₹320/kg", 
      image: "https://i.pinimg.com/736x/00/0e/53/000e53f2222749eb45b970680156f576.jpg"
    },
    {
      name: "Premium Walnuts",
      description: "Fresh premium quality walnuts",
      price: "₹1200/kg",
      image: "https://i.pinimg.com/1200x/e9/a7/d5/e9a7d52955bb8a3401eb74d77ee5a1ca.jpg"
    },
    {
      name: "Premium Pistachios",
      description: "Premium quality pistachios",
      price: "₹1350/kg",
      image: "https://i.pinimg.com/1200x/ee/26/09/ee2609854adfed9585dd52424ee1de71.jpg"
    }
  ];

  const features = [
    {
      icon: <Award className="w-8 h-8" />,
      title: "Premium Quality",
      description: "Hand-picked, highest grade dry fruits from the best sources worldwide"
    },
    {
      icon: <Leaf className="w-8 h-8" />,
      title: "Natural & Fresh",
      description: "No artificial preservatives, completely natural and fresh products"
    },
    {
      icon: <Heart className="w-8 h-8" />,
      title: "Health First",
      description: "Nutritious dry fruits that promote health and well-being"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrollY > 50 ? 'bg-[#FBEEDE]/95 backdrop-blur-sm shadow-lg' : 'bg-[#FBEEDE]/90'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-4">
              <img 
                src="/image.png" 
                alt="Rajaya Dry Fruits" 
                className="w-12 h-12 object-contain"
              />
              <div className="hidden sm:block">
                <h1 className="text-xl font-bold text-amber-800">Rajaya Dry Fruits</h1>
                <p className="text-sm text-amber-600">Premium Quality Startup</p>
              </div>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-amber-800 hover:text-amber-600 transition-colors">Home</a>
              <a href="#products" className="text-amber-800 hover:text-amber-600 transition-colors">Products</a>
              <a href="#about" className="text-amber-800 hover:text-amber-600 transition-colors">About</a>
              <a href="#contact" className="text-amber-800 hover:text-amber-600 transition-colors">Contact</a>
              <div className="flex items-center space-x-3">
                <a 
                  href="https://www.instagram.com/rajaya_dryfruits/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-amber-600 to-orange-600 text-white px-4 py-2 rounded-full hover:from-amber-700 hover:to-orange-700 transition-all transform hover:scale-105 text-sm"
                >
                  Instagram
                </a>
                <a 
                  href="https://wa.me/917984870691?text=Hello%20Rajaya%20Dry%20Fruits%20—I%27d%20like%20to%20order" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-amber-700 to-orange-700 text-white px-4 py-2 rounded-full hover:from-amber-800 hover:to-orange-800 transition-all transform hover:scale-105 text-sm"
                >
                  WhatsApp
                </a>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-[#FBEEDE]/95 backdrop-blur-sm border-t">
            <div className="px-4 py-4 space-y-4">
              <a href="#home" className="block text-amber-800 hover:text-amber-600">Home</a>
              <a href="#products" className="block text-amber-800 hover:text-amber-600">Products</a>
              <a href="#about" className="block text-amber-800 hover:text-amber-600">About</a>
              <a href="#contact" className="block text-amber-800 hover:text-amber-600">Contact</a>
              <div className="flex space-x-2">
                <a 
                  href="https://www.instagram.com/rajaya_dryfruits/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex-1 bg-gradient-to-r from-amber-600 to-orange-600 text-white px-4 py-2 rounded-full text-center text-sm"
                >
                  Instagram
                </a>
                <a 
                  href="https://wa.me/917984870691?text=Hello%20Rajaya%20Dry%20Fruits%20—I%27d%20like%20to%20order" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex-1 bg-gradient-to-r from-amber-700 to-orange-700 text-white px-4 py-2 rounded-full text-center text-sm"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="mb-8 animate-fade-in">
              <img 
                src="/image.png" 
                alt="Rajaya Dry Fruits Logo" 
                className="w-32 h-32 mx-auto mb-8 drop-shadow-lg"
              />
            </div>
            <h1 className="text-5xl md:text-6xl font-bold text-amber-900 mb-6 animate-fade-in-up">
              Premium Dry Fruits
              <span className="block text-3xl md:text-4xl text-amber-700 mt-2">
                Nature's Finest Selection
              </span>
            </h1>
            <p className="text-xl text-amber-700 mb-8 max-w-2xl mx-auto leading-relaxed">
              Welcome to our premium dry fruits startup! We're passionate about bringing you 
              the finest quality almonds, cashews, raisins, walnuts, and pistachios.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a 
                href="https://wa.me/917984870691?text=Hello%20Rajaya%20Dry%20Fruits%20—I%27d%20like%20to%20order" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-amber-600 to-orange-600 text-white px-8 py-3 rounded-full text-lg font-semibold hover:from-amber-700 hover:to-orange-700 transition-all transform hover:scale-105 shadow-lg inline-flex items-center justify-center"
              >
                Order on WhatsApp
                <ChevronRight className="w-5 h-5 inline ml-2" />
              </a>
              <a 
                href="https://www.instagram.com/rajaya_dryfruits/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="border-2 border-amber-600 text-amber-700 px-8 py-3 rounded-full text-lg font-semibold hover:bg-amber-600 hover:text-white transition-all transform hover:scale-105"
              >
                Follow on Instagram
              </a>
            </div>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {features.map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="bg-gradient-to-br from-amber-100 to-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-amber-700 group-hover:scale-110 transition-transform">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold text-amber-900 mb-2">{feature.title}</h3>
                <p className="text-amber-700">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-16 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-amber-900 mb-4">Our Premium Collection</h2>
            <p className="text-xl text-amber-700 max-w-2xl mx-auto">
              Each product is carefully selected and quality tested to ensure you receive 
              only the finest dry fruits for your family.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {products.map((product, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden group hover:shadow-xl transition-all transform hover:-translate-y-1">
                <div className="aspect-w-16 aspect-h-12 overflow-hidden">
                  <img 
                    src={product.image} 
                    alt={product.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-amber-900 mb-2">{product.name}</h3>
                  <p className="text-amber-700 mb-4">{product.description}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-orange-600">{product.price}</span>
                    <div className="flex space-x-2">
                      <a 
                        href="https://wa.me/917984870691?text=Hello%20Rajaya%20Dry%20Fruits%20—I%27d%20like%20to%20order" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="bg-gradient-to-r from-amber-600 to-orange-600 text-white px-3 py-2 rounded-full hover:from-amber-700 hover:to-orange-700 transition-all transform hover:scale-105 flex items-center text-sm"
                      >
                        <Phone className="w-4 h-4 mr-1" />
                        WhatsApp
                      </a>
                      <a 
                        href="https://www.instagram.com/rajaya_dryfruits/" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="bg-gradient-to-r from-amber-700 to-orange-700 text-white px-3 py-2 rounded-full hover:from-amber-800 hover:to-orange-800 transition-all transform hover:scale-105 flex items-center text-sm"
                      >
                        <Heart className="w-4 h-4 mr-1" />
                        DM
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-amber-900 mb-6">Our Story</h2>
              <p className="text-lg text-amber-700 mb-6 leading-relaxed">
                Rajaya Dry Fruits is a passionate startup dedicated to bringing you the finest 
                selection of premium dry fruits. Our journey began with a simple mission: to provide 
                families with healthy, natural, and delicious dry fruits at the best prices.
              </p>
              <p className="text-lg text-amber-700 mb-8 leading-relaxed">
                As a growing startup, we focus on five premium products: almonds, cashews, raisins, 
                walnuts, and pistachios. We source directly from trusted suppliers, ensuring every 
                product meets our high quality standards while keeping prices affordable.
              </p>
              <div className="flex items-center space-x-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-600">2025</div>
                  <div className="text-amber-700">Founded</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-600">500+</div>
                  <div className="text-amber-700">Happy Customers</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-orange-600">5</div>
                  <div className="text-amber-700">Premium Products</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-amber-100 to-orange-100 rounded-3xl p-8 shadow-lg">
                <img 
                  src="/image.png" 
                  alt="Rajaya Logo" 
                  className="w-48 h-48 mx-auto opacity-20"
                />
                <div className="absolute inset-0 bg-gradient-to-br from-amber-200/30 to-orange-200/30 rounded-3xl"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-white/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-amber-900 mb-4">Get In Touch</h2>
            <p className="text-xl text-amber-700">
              Ready to order? Have questions? We're here to help you choose the perfect dry fruits.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="text-center group">
              <div className="bg-gradient-to-br from-amber-100 to-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-amber-700 group-hover:scale-110 transition-transform">
                <Phone className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-amber-900 mb-2">Call Us</h3>
              <p className="text-amber-700">+91 79848 70691</p>
              <p className="text-amber-700">+91 94995 80077</p>
            </div>

            <div className="text-center group">
              <div className="bg-gradient-to-br from-amber-100 to-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 text-amber-700 group-hover:scale-110 transition-transform">
                <Mail className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-amber-900 mb-2">Email Us</h3>
              <p className="text-amber-700">devarshrathod2006@gmail.com</p>
            </div>

            <div className="text-center group lg:col-start-2">
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a 
                  href="https://wa.me/917984870691?text=Hello%20Rajaya%20Dry%20Fruits%20—I%27d%20like%20to%20order" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-amber-600 to-orange-600 text-white px-8 py-3 rounded-full text-lg font-semibold hover:from-amber-700 hover:to-orange-700 transition-all transform hover:scale-105 shadow-lg"
                >
                  Order on WhatsApp
                </a>
                <a 
                  href="https://www.instagram.com/rajaya_dryfruits/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="bg-gradient-to-r from-amber-700 to-orange-700 text-white px-8 py-3 rounded-full text-lg font-semibold hover:from-amber-800 hover:to-orange-800 transition-all transform hover:scale-105 shadow-lg"
                >
                  Follow on Instagram
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-amber-900 to-orange-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
             
              <h3 className="text-xl font-bold mb-2">Rajaya Dry Fruits</h3>
              <p className="text-amber-200">Premium quality dry fruits startup</p>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Quick Links</h4>
              <div className="space-y-2">
                <a href="#home" className="block text-amber-200 hover:text-white">Home</a>
                <a href="#products" className="block text-amber-200 hover:text-white">Products</a>
                <a href="#about" className="block text-amber-200 hover:text-white">About</a>
                <a href="#contact" className="block text-amber-200 hover:text-white">Contact</a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Products</h4>
              <div className="space-y-2">
                <a href="#" className="block text-amber-200 hover:text-white">Almonds</a>
                <a href="#" className="block text-amber-200 hover:text-white">Cashews</a>
                <a href="#" className="block text-amber-200 hover:text-white">Raisins</a>
                <a href="#" className="block text-amber-200 hover:text-white">Walnuts</a>
                <a href="#" className="block text-amber-200 hover:text-white">Pistachios</a>
              </div>
            </div>
            
            <div>
              <h4 className="font-bold mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                <div className="w-8 h-8 bg-amber-700 rounded-full flex items-center justify-center cursor-pointer hover:bg-amber-600">
                  <Star className="w-4 h-4" />
                </div>
                <div className="w-8 h-8 bg-amber-700 rounded-full flex items-center justify-center cursor-pointer hover:bg-amber-600">
                  <Heart className="w-4 h-4" />
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-amber-800 pt-8 mt-8 text-center">
            <p className="text-amber-200">
              © 2024 Rajaya Dry Fruits Startup. All rights reserved. | Made with ❤️ for healthy living
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;