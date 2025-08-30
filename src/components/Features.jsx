import React from 'react';
import { 
  Cpu, 
  Database, 
  Lock, 
  MonitorSmartphone,
  MapPin,
  Globe,
  Layers
} from 'lucide-react';
import Footer from './Footer';

const Features = () => {
  const currentImplementation = [
    {
      icon: <Cpu className="h-6 w-6" />, 
      title: "Custom AI Model",
      description: "Our MVP is powered by a dedicated AI model built specifically for accurate fact-checking in the chosen category.",
    },
    {
      icon: <Database className="h-6 w-6" />, 
      title: "Secure Data Storage",
      description: "We use our own database to store and manage verified information efficiently and reliably.",
    },
    {
      icon: <Lock className="h-6 w-6" />, 
      title: "Authentication System",
      description: "User authentication ensures that only verified users can access and contribute to the platform.",
    },
    {
      icon: <MonitorSmartphone className="h-6 w-6" />, 
      title: "Interactive User Interface",
      description: "A simple, user-friendly interface designed to help users fact-check content quickly and easily.",
    }
  ];

  const scopeAndFuture = [
    {
      icon: <MapPin className="h-6 w-6" />, 
      title: "India-Specific MVP",
      description: "Currently focused only on India and a specific category to test and validate the model effectively.",
    },
    {
      icon: <Globe className="h-6 w-6" />, 
      title: "Future Global Expansion",
      description: "Planned scale-up to include global regions and multiple categories for broader misinformation detection.",
    },
    {
      icon: <Layers className="h-6 w-6" />, 
      title: "Category Growth",
      description: "Beyond the initial category, the system will evolve to cover diverse domains and misinformation types.",
    }
  ];

  return (
    <div className="min-h-screen pt-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            MVP Implementation
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Learn how our minimum viable product is structured today and where we plan to take it in the future.
          </p>
        </div>

        {/* Current Implementation */}
        <section className="mb-16">
          <div className="flex items-center mb-8">
            <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
            <h2 className="text-2xl font-bold text-gray-900">Current MVP Build</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {currentImplementation.map((item, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200 hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-start mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-emerald-500 rounded-xl flex items-center justify-center text-white mr-4">
                    {item.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Scope & Future */}
        <section className="mb-16">
          <div className="flex items-center mb-8">
            <div className="w-3 h-3 bg-blue-500 rounded-full mr-3"></div>
            <h2 className="text-2xl font-bold text-gray-900">Scope & Future Vision</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {scopeAndFuture.map((item, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200 hover:shadow-xl transition-shadow duration-300">
                <div className="flex items-start mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-xl flex items-center justify-center text-white mr-4">
                    {item.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{item.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{item.description}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-12 text-white text-center">
          <h2 className="text-3xl font-bold mb-4">Be Part of Our Journey</h2>
          <p className="text-lg mb-6 text-blue-100">
            We’re starting small but aiming big — join us as we expand Cyberli’s capabilities beyond the MVP.
          </p>
          <button className="bg-white text-blue-600 px-8 py-3 rounded-xl font-semibold hover:bg-blue-50 transition-colors">
            Get Early Access
          </button>
        </section>
      </div>
      <Footer />
    </div>
  );
};

export default Features;
