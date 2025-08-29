import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { 
  Shield, 
  Zap, 
  Globe, 
  Brain, 
  Users, 
  BarChart3,
  Clock,
  CheckCircle
} from 'lucide-react';

const Features = () => {
  const { theme, getThemeClasses } = useTheme();
  const themeClasses = getThemeClasses();

  const currentFeatures = [
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Real-time Fact Checking",
      description: "Instantly verify URLs and text content with our advanced AI analysis engine.",
      status: "available"
    },
    {
      icon: <Zap className="h-6 w-6" />,
      title: "Lightning Fast Results",
      description: "Get comprehensive analysis results in under 3 seconds with 95% accuracy.",
      status: "available"
    },
    {
      icon: <Globe className="h-6 w-6" />,
      title: "Multi-language Support",
      description: "Fact-check content in over 50 languages with native language processing.",
      status: "available"
    },
    {
      icon: <Brain className="h-6 w-6" />,
      title: "AI-Powered Analysis",
      description: "Advanced machine learning algorithms trained on millions of verified sources.",
      status: "available"
    }
  ];

  const upcomingFeatures = [
    {
      icon: <Users className="h-6 w-6" />,
      title: "Community Verification",
      description: "Crowd-sourced fact checking with verified community contributors.",
      status: "coming-soon"
    },
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: "Detailed Analytics",
      description: "Comprehensive reports on misinformation patterns and source credibility.",
      status: "coming-soon"
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: "Historical Tracking",
      description: "Track how information evolves over time and detect manipulation.",
      status: "coming-soon"
    },
    {
      icon: <CheckCircle className="h-6 w-6" />,
      title: "API Integration",
      description: "Integrate Cyberli's fact-checking capabilities into your applications.",
      status: "coming-soon"
    }
  ];

  return (
    <div className="min-h-screen pt-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className={`text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r ${theme === 'blue' ? 'from-blue-600 to-indigo-600' : 'from-orange-600 to-red-600'} bg-clip-text text-transparent`}>
            Powerful Features
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Discover the comprehensive tools and capabilities that make Cyberli 
            the most trusted fact-checking platform available today.
          </p>
        </div>

        {/* Current Features */}
        <section className="mb-16">
          <div className="flex items-center mb-8">
            <div className="w-3 h-3 bg-green-500 rounded-full mr-3"></div>
            <h2 className="text-2xl font-bold text-gray-900">Available Now</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {currentFeatures.map((feature, index) => (
              <div key={index} className={`bg-white rounded-2xl p-8 shadow-lg border ${themeClasses.border} hover:shadow-xl transition-shadow duration-300`}>
                <div className="flex items-start mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-400 to-emerald-500 rounded-xl flex items-center justify-center text-white mr-4">
                    {feature.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
                <div className="flex items-center text-green-600 text-sm font-medium">
                  <CheckCircle className="h-4 w-4 mr-1" />
                  Live & Ready
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Upcoming Features */}
        <section className="mb-16">
          <div className="flex items-center mb-8">
            <div className="w-3 h-3 bg-orange-500 rounded-full mr-3"></div>
            <h2 className="text-2xl font-bold text-gray-900">Coming Soon</h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {upcomingFeatures.map((feature, index) => (
              <div key={index} className={`bg-white rounded-2xl p-8 shadow-lg border ${themeClasses.border} hover:shadow-xl transition-shadow duration-300 relative overflow-hidden`}>
                <div className="flex items-start mb-4">
                  <div className={`w-12 h-12 ${theme === 'blue' ? 'bg-gradient-to-r from-blue-400 to-indigo-500' : 'bg-gradient-to-r from-orange-400 to-red-500'} rounded-xl flex items-center justify-center text-white mr-4`}>
                    {feature.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                  </div>
                </div>
                <div className={`flex items-center ${themeClasses.primary} text-sm font-medium`}>
                  <Clock className="h-4 w-4 mr-1" />
                  In Development
                </div>
                <div className="absolute top-4 right-4">
                  <span className={`${theme === 'blue' ? 'bg-blue-100 text-blue-700' : 'bg-orange-100 text-orange-700'} px-2 py-1 rounded-full text-xs font-medium`}>
                    Soon
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className={`${themeClasses.gradient} rounded-3xl p-12 text-white text-center`}>
          <h2 className="text-3xl font-bold mb-4">Ready to Start Fact-Checking?</h2>
          <p className={`text-lg mb-6 ${theme === 'blue' ? 'text-blue-100' : 'text-orange-100'}`}>
            Join thousands of users who trust Cyberli to verify information and fight misinformation.
          </p>
          <button className={`bg-white ${themeClasses.primary} px-8 py-3 rounded-xl font-semibold ${theme === 'blue' ? 'hover:bg-blue-50' : 'hover:bg-orange-50'} transition-colors`}>
            Get Started Free
          </button>
        </section>
      </div>
    </div>
  );
};

export default Features;
