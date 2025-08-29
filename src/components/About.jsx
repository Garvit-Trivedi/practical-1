import React from 'react';
import { Shield, Target, Heart, Users, Award, Globe } from 'lucide-react';
import { useTheme } from '../contexts/ThemeContext';

const About = () => {
  const { theme, getThemeClasses } = useTheme();
  const themeClasses = getThemeClasses();

  const teamMembers = [
    {
      name: "Sarah Chen",
      role: "CEO & Founder",
      bio: "Former Google AI researcher with 10+ years in machine learning and misinformation detection."
    },
    {
      name: "Marcus Rodriguez",
      role: "CTO",
      bio: "Ex-Facebook engineer specializing in large-scale content analysis and real-time processing systems."
    },
    {
      name: "Dr. Elena Kowalski",
      role: "Head of Research",
      bio: "PhD in Computational Linguistics, published researcher in automated fact-checking algorithms."
    }
  ];

  const values = [
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Truth & Transparency",
      description: "We believe in empowering people with accurate information and transparent analysis processes."
    },
    {
      icon: <Target className="h-8 w-8" />,
      title: "Accuracy First",
      description: "Our commitment to precision drives every algorithm, feature, and decision we make."
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Community Impact",
      description: "We're dedicated to creating a more informed society by democratizing fact-checking tools."
    }
  ];

  const stats = [
    { number: "10M+", label: "Fact Checks Performed" },
    { number: "95%", label: "Accuracy Rate" },
    { number: "150+", label: "Countries Served" },
    { number: "50+", label: "Languages Supported" }
  ];

  return (
    <div className="min-h-screen pt-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className={`text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r ${theme === 'blue' ? 'from-blue-600 to-indigo-600' : 'from-orange-600 to-red-600'} bg-clip-text text-transparent`}>
            About Cyberli
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We're on a mission to combat misinformation and empower people with 
            the tools they need to verify information in our digital age.
          </p>
        </div>

        {/* Mission Section */}
        <section className="mb-16">
          <div className={`bg-white rounded-2xl p-12 shadow-lg border ${themeClasses.border}`}>
            <div className="text-center mb-8">
              <div className={`inline-flex items-center justify-center w-16 h-16 ${themeClasses.gradient} rounded-2xl mb-4`}>
                <Target className="h-8 w-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Mission</h2>
            </div>
            <p className="text-lg text-gray-600 text-center leading-relaxed max-w-4xl mx-auto">
              In an era of information overload and digital misinformation, Cyberli stands as a beacon 
              of truth. We leverage cutting-edge artificial intelligence and machine learning to provide 
              instant, accurate fact-checking capabilities to individuals, organizations, and communities 
              worldwide. Our goal is to create a more informed society where decisions are based on 
              verified, trustworthy information.
            </p>
          </div>
        </section>

        {/* Values Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Our Core Values</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center">
                <div className={`inline-flex items-center justify-center w-16 h-16 ${theme === 'blue' ? 'bg-gradient-to-r from-blue-400 to-indigo-500' : 'bg-gradient-to-r from-orange-400 to-red-500'} rounded-2xl mb-6 text-white`}>
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Stats Section */}
        <section className="mb-16">
          <div className={`${themeClasses.gradient} rounded-2xl p-12 text-white`}>
            <h2 className="text-3xl font-bold text-center mb-12">Impact by Numbers</h2>
            <div className="grid md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl font-bold mb-2">{stat.number}</div>
                  <div className={`${theme === 'blue' ? 'text-blue-100' : 'text-orange-100'}`}>{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Meet Our Team</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className={`bg-white rounded-2xl p-8 shadow-lg border ${themeClasses.border} text-center`}>
                <div className={`w-20 h-20 ${theme === 'blue' ? 'bg-gradient-to-r from-blue-400 to-indigo-500' : 'bg-gradient-to-r from-orange-400 to-red-500'} rounded-full mx-auto mb-4 flex items-center justify-center`}>
                  <Users className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{member.name}</h3>
                <p className={`${themeClasses.primary} font-medium mb-4`}>{member.role}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Technology Section */}
        <section className="mb-16">
          <div className={`bg-white rounded-2xl p-12 shadow-lg border ${themeClasses.border}`}>
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl mb-4">
                <Globe className="h-8 w-8 text-white" />
              </div>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Technology</h2>
            </div>
            <div className="max-w-4xl mx-auto text-center">
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                Cyberli is built on a foundation of advanced AI technologies, including natural language 
                processing, machine learning, and real-time data analysis. Our proprietary algorithms 
                are trained on millions of verified sources and continuously updated to stay ahead of 
                emerging misinformation tactics.
              </p>
              <div className="grid md:grid-cols-2 gap-8 mt-8">
                <div className="flex items-center justify-center space-x-2 text-gray-700">
                  <Award className={`h-5 w-5 ${themeClasses.secondary}`} />
                  <span>AI-Powered Analysis Engine</span>
                </div>
                <div className="flex items-center justify-center space-x-2 text-gray-700">
                  <Award className={`h-5 w-5 ${themeClasses.secondary}`} />
                  <span>Real-time Processing</span>
                </div>
                <div className="flex items-center justify-center space-x-2 text-gray-700">
                  <Award className={`h-5 w-5 ${themeClasses.secondary}`} />
                  <span>Multi-language Support</span>
                </div>
                <div className="flex items-center justify-center space-x-2 text-gray-700">
                  <Award className={`h-5 w-5 ${themeClasses.secondary}`} />
                  <span>Continuous Learning</span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
