import React from 'react';
import { Shield, Target, Heart, Users, Award, Globe } from 'lucide-react';

const About = () => {
  const teamMembers = [
    {
      name: "Garvit Trivedi",
      role: "Team Leader",
      bio: "Leads the vision, strategy, and ensures smooth collaboration throughout the hackathon.",
    },
    {
      name: "Mahir Patel",
      role: "Tech Lead (CTO)",
      bio: "Focused on building scalable, optimized, and robust technical solutions.",
    },
    {
      name: "Yashvi Dholakiya",
      role: "Head of Research",
      bio: "Drives innovation and ensures our ideas are backed with solid research.",
    },
    {
      name: "Dev Patel",
      role: "Head of Research",
      bio: "Explores practical applications and ensures the solution aligns with real-world problems.",
    },
  ];

  const values = [
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Innovation First",
      description:
        "Every idea starts with curiosity. We embrace innovation and creative problem-solving.",
    },
    {
      icon: <Target className="h-8 w-8" />,
      title: "Hackathon Spirit",
      description:
        "Fast, focused, and impactful — we thrive on turning concepts into prototypes overnight.",
    },
    {
      icon: <Heart className="h-8 w-8" />,
      title: "Impact Driven",
      description:
        "Our project isn’t just code — it’s designed to solve real problems for real people.",
    },
  ];

const techStack = [
  "Custom AI Model for Fact-Checking",
  "Secure Database for Data Storage",
  "User Authentication System",
  "Interactive User Interface",
  "MVP: Specific Category, India-Only",
  "Future: Global Expansion & Multi-Category Support"
];


  return (
    <div className="min-h-screen pt-20 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
            About Cyberli
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            We're on a mission to combat misinformation and empower people with 
            the tools they need to verify information in our digital age.
          </p>
        </div>

        {/* Mission Section */}
        <section className="mb-16">
          <div className="bg-white rounded-2xl p-12 shadow-lg border border-gray-200">
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 rounded-2xl mb-4">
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
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-2xl mb-6 text-white">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">{value.title}</h3>
                <p className="text-gray-600 leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </section>

 

        {/* Team Section */}
        <section className="mb-16">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Meet Our Team</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="bg-white rounded-2xl p-8 shadow-lg border border-gray-200 text-center">
                <div className="w-20 h-20 bg-gradient-to-r from-blue-400 to-indigo-500 rounded-full mx-auto mb-4 flex items-center justify-center">
                  <Users className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{member.name}</h3>
                <p className="text-blue-600 font-medium mb-4">{member.role}</p>
                <p className="text-gray-600 text-sm leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Tech Stack */}
       <section>
         <div className="bg-white rounded-3xl p-12 shadow-xl border border-gray-200">
           <div className="text-center mb-10">
             <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-500 to-teal-500 rounded-2xl shadow-md">
               <Globe className="h-8 w-8 text-white" />
             </div>
             <h2 className="text-3xl font-bold text-gray-900 mt-4">
               Tech We Used
             </h2>
           </div>
           <p className="text-lg text-gray-600 text-center leading-relaxed max-w-3xl mx-auto mb-10">
              Cyberli was built in just{" "}
              <span className="font-semibold">36 hours</span> during this
              hackathon. Our stack blends AI, NLP, and ML with modern web tech
              to prove what’s possible in the fight against misinformation.
           </p>
          <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
              {techStack.map((item, index) => (
                <div
                  key={index}
                  className="flex items-center justify-center space-x-2 text-gray-700 hover:text-indigo-600 transition-colors"
                >
                  <Award className="h-5 w-5 text-indigo-500" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;










// import React from "react";
// import {
//   Shield,
//   Target,
//   Heart,
//   Users,
//   Award,
//   Globe,
//   Lightbulb,
// } from "lucide-react";

// const About = () => {
//   const teamMembers = [
//     {
//       name: "Garvit Trivedi",
//       role: "Team Leader",
//       bio: "Leads the vision, strategy, and ensures smooth collaboration throughout the hackathon.",
//     },
//     {
//       name: "Mahir Patel",
//       role: "Tech Lead (CTO)",
//       bio: "Focused on building scalable, optimized, and robust technical solutions.",
//     },
//     {
//       name: "Yashvi Dholakiya",
//       role: "Head of Research",
//       bio: "Drives innovation and ensures our ideas are backed with solid research.",
//     },
//     {
//       name: "Dev Patel",
//       role: "Head of Research",
//       bio: "Explores practical applications and ensures the solution aligns with real-world problems.",
//     },
//   ];

//   const values = [
//     {
//       icon: <Shield className="h-8 w-8" />,
//       title: "Innovation First",
//       description:
//         "Every idea starts with curiosity. We embrace innovation and creative problem-solving.",
//     },
//     {
//       icon: <Target className="h-8 w-8" />,
//       title: "Hackathon Spirit",
//       description:
//         "Fast, focused, and impactful — we thrive on turning concepts into prototypes overnight.",
//     },
//     {
//       icon: <Heart className="h-8 w-8" />,
//       title: "Impact Driven",
//       description:
//         "Our project isn’t just code — it’s designed to solve real problems for real people.",
//     },
//   ];

//   const techStack = [
//     "AI-Powered Fact Checking",
//     "Real-time Verification",
//     "Web + Cloud Deployment",
//     "Scalable Architecture",
//   ];

//   return (
//     <div className="min-h-screen pt-20 px-6 bg-gradient-to-b from-gray-50 to-white">
//       <div className="max-w-6xl mx-auto">
//         {/* Header */}
//         <div className="text-center mb-20">
//           <h1 className="text-5xl font-extrabold mb-6 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent animate-text">
//             About Cyberli 🚀
//           </h1>
//           <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
//             We’re a passionate team of innovators tackling one of the biggest
//             challenges of our time:{" "}
//             <span className="font-semibold">misinformation in the digital era</span>.  
//             Our hackathon solution,{" "}
//             <span className="text-blue-600 font-semibold">Cyberli</span>, uses
//             AI and real-time analysis to bring truth back into the spotlight.
//           </p>
//         </div>

//         {/* Problem Statement */}
//         <section className="mb-20">
//           <div className="bg-white rounded-3xl p-12 shadow-xl border border-gray-200 transition-transform hover:scale-[1.01]">
//             <div className="text-center mb-8">
//               <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl shadow-md">
//                 <Lightbulb className="h-8 w-8 text-white" />
//               </div>
//               <h2 className="text-3xl font-bold text-gray-900 mt-4">
//                 The Problem
//               </h2>
//             </div>
//             <p className="text-lg text-gray-600 text-center leading-relaxed max-w-4xl mx-auto">
//               Today, <span className="font-semibold">misinformation spreads faster than truth</span>.  
//               Fake news, manipulated content, and unchecked claims create a trust
//               crisis. <span className="text-blue-600 font-semibold">Cyberli</span> is
//               our bold response to this challenge — a prototype built in just 36
//               hours to prove what’s possible.
//             </p>
//           </div>
//         </section>

//         {/* Mission */}
//         <section className="mb-20">
//           <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-3xl p-12 shadow-xl text-white">
//             <h2 className="text-3xl font-bold text-center mb-6">Our Mission</h2>
//             <p className="text-lg text-center max-w-4xl mx-auto leading-relaxed">
//               To showcase how a small team with big ideas can, in just{" "}
//               <span className="font-semibold">36 hours</span>, create a prototype
//               that leverages AI, ML, and NLP to{" "}
//               <span className="font-semibold">detect misinformation in real time</span>  
//               and empower individuals with truth-first tools.
//             </p>
//           </div>
//         </section>

//         {/* Values */}
//         <section className="mb-20">
//           <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
//             Our Core Principles
//           </h2>
//           <div className="grid md:grid-cols-3 gap-10">
//             {values.map((value, index) => (
//               <div
//                 key={index}
//                 className="bg-white rounded-2xl shadow-lg p-8 text-center border border-gray-100 hover:shadow-xl transition-transform hover:scale-105"
//               >
//                 <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-2xl mb-6 text-white shadow-md">
//                   {value.icon}
//                 </div>
//                 <h3 className="text-xl font-semibold text-gray-900 mb-4">
//                   {value.title}
//                 </h3>
//                 <p className="text-gray-600">{value.description}</p>
//               </div>
//             ))}
//           </div>
//         </section>

//         {/* Team */}
//         <section className="mb-20">
//           <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
//             Meet Our Team
//           </h2>
//           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
//             {teamMembers.map((member, index) => (
//               <div
//                 key={index}
//                 className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8 text-center hover:shadow-xl transition-transform hover:scale-105"
//               >
//                 <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full mx-auto mb-4 flex items-center justify-center shadow-md">
//                   <Users className="h-10 w-10 text-white" />
//                 </div>
//                 <h3 className="text-lg font-semibold text-gray-900 mb-1">
//                   {member.name}
//                 </h3>
//                 <p className="text-blue-600 font-medium mb-3">{member.role}</p>
//                 <p className="text-gray-600 text-sm leading-relaxed">
//                   {member.bio}
//                 </p>
//               </div>
//             ))}
//           </div>
//         </section>

//         {/* Tech Stack */}
//         <section>
//           <div className="bg-white rounded-3xl p-12 shadow-xl border border-gray-200">
//             <div className="text-center mb-10">
//               <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-green-500 to-teal-500 rounded-2xl shadow-md">
//                 <Globe className="h-8 w-8 text-white" />
//               </div>
//               <h2 className="text-3xl font-bold text-gray-900 mt-4">
//                 Tech We Used
//               </h2>
//             </div>
//             <p className="text-lg text-gray-600 text-center leading-relaxed max-w-3xl mx-auto mb-10">
//               Cyberli was built in just{" "}
//               <span className="font-semibold">36 hours</span> during this
//               hackathon. Our stack blends AI, NLP, and ML with modern web tech
//               to prove what’s possible in the fight against misinformation.
//             </p>
//             <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
//               {techStack.map((item, index) => (
//                 <div
//                   key={index}
//                   className="flex items-center justify-center space-x-2 text-gray-700 hover:text-indigo-600 transition-colors"
//                 >
//                   <Award className="h-5 w-5 text-indigo-500" />
//                   <span>{item}</span>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </section>
//       </div>
//     </div>
//   );
// };

// export default About;