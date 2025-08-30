import React, { useState } from 'react';
import { Search, Link, Type, Shield, AlertCircle, CheckCircle, Clock } from 'lucide-react';
import { motion } from "framer-motion";
import Footer from "./Footer";


const categories = ["General", "News", "Health", "Politics", "Technology", "Social Media"];

const Main = () => {
  const [inputType, setInputType] = useState('url');
  const [inputValue, setInputValue] = useState('');
  const [category, setCategory] = useState('General');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState(null);

  const handleCheck = async () => {
    if (!inputValue.trim()) return;
    setIsAnalyzing(true);
    setResult(null);

    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 3000));

    // Simulated result
    const isSafe = Math.random() > 0.3;
    setResult({
      isSafe,
      confidence: Math.floor(Math.random() * 30 + 70),
      details: isSafe 
        ? "This content appears credible with no major misinformation detected."
        : "This content contains potential misinformation or unverified claims.",
      riskFactors: isSafe 
        ? ["Verified domain", "Credible references", "No suspicious patterns"]
        : ["Unverified claims", "Suspicious domain", "Potential bias detected"],
    });
    setIsAnalyzing(false);
  };

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-b from-gray-50 to-white">

    <div className="flex-grow pt-20 px-4 max-w-5xl mx-auto">

        {/* Header */}
        <div className="text-center mb-16">
  {/* Animated Heading */}
  <motion.h1
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, ease: "easeOut" }}
    className="text-4xl md:text-6xl font-extrabold mb-6 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent drop-shadow-lg"
  >
    Fact Check Anything
  </motion.h1>

  {/* Subheading with delay */}
  <motion.p
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
    className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto leading-relaxed"
  >
    Enter a <span className="font-semibold text-blue-600">URL</span> or paste{" "}
    <span className="font-semibold text-indigo-600">text</span>, choose a{" "}
    <span className="font-semibold text-purple-600">category</span>, and let our{" "}
    <span className="font-semibold text-emerald-600">AI</span> analyze the
    credibility & safety.
  </motion.p>
</div>

        {/* Input Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-gray-200">
          {/* Type Selector */}
          <div className="flex mb-6 space-x-4">
            <button
              onClick={() => setInputType('url')}
              className={`flex items-center px-4 py-2 rounded-lg font-medium transition-all ${
                inputType === 'url' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Link className="h-4 w-4 mr-2" /> URL
            </button>
            <button
              onClick={() => setInputType('text')}
              className={`flex items-center px-4 py-2 rounded-lg font-medium transition-all ${
                inputType === 'text' ? 'bg-blue-100 text-blue-700' : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
              <Type className="h-4 w-4 mr-2" /> Text
            </button>
          </div>

     {/* Category Selector */}
<div className="mb-6">
  <label className="block text-sm font-medium text-gray-700 mb-3">
    Select Category
  </label>
  <div className="flex flex-wrap gap-3">
    {categories.map((cat) => (
      <button
        key={cat}
        onClick={() => setCategory(cat)}
        className={`px-4 py-2 rounded-xl border transition-all ${
          category === cat
            ? "bg-blue-600 text-white border-blue-600 shadow-md"
            : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
        }`}
      >
        {cat}
      </button>
    ))}

    {/* Other option */}
    <button
      onClick={() => setCategory("Other")}
      className={`px-4 py-2 rounded-xl border transition-all ${
        category === "Other"
          ? "bg-blue-600 text-white border-blue-600 shadow-md"
          : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
      }`}
    >
      Other
    </button>

    {/* Custom category input if Other is selected */}
    {category === "Other" && (
      <input
        type="text"
        value={customCategory}
        onChange={(e) => setCustomCategory(e.target.value)}
        placeholder="Enter custom category"
        className="px-4 py-2 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      />
    )}
  </div>
</div>


          {/* Input Field */}
          <div className="relative mb-6">
            {inputType === 'url' ? (
              <input
                type="url"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Enter URL (e.g., https://example.com/article)"
                className="w-full px-4 py-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-lg"
              />
            ) : (
              <textarea
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Paste text to fact-check..."
                className="w-full px-4 py-4 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none text-lg min-h-32 resize-y"
              />
            )}
          </div>

          {/* Check Button */}
          <button
            onClick={handleCheck}
            disabled={!inputValue.trim() || isAnalyzing}
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white py-4 rounded-xl font-semibold text-lg shadow-lg transform hover:scale-[1.02] transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
          >
            {isAnalyzing ? (
              <span className="flex items-center justify-center">
                <Clock className="animate-spin h-5 w-5 mr-2" /> Analyzing...
              </span>
            ) : (
              <span className="flex items-center justify-center">
                <Search className="h-5 w-5 mr-2" /> Check Now
              </span>
            )}
          </button>
        </div>






        {/* Results Section */}
        {(isAnalyzing || result) && (
          <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200 animate-fadeIn">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
              <Shield className="h-6 w-6 mr-2 text-blue-600" /> Analysis Results
            </h3>

            {isAnalyzing ? (
              <div className="flex flex-col items-center py-12">
                <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-500 mb-4"></div>
                <p className="text-gray-600">Analyzing {category} content...</p>
              </div>
            ) : result ? (
              <div className="space-y-6">
                {/* Safety Indicator */}
                <div className={`p-6 rounded-xl border-2 ${
                  result.isSafe ? 'bg-green-50 border-green-200' : 'bg-red-50 border-red-200'
                }`}>
                  <div className="flex items-center mb-4">
                    {result.isSafe ? (
                      <CheckCircle className="h-8 w-8 text-green-500 mr-3" />
                    ) : (
                      <AlertCircle className="h-8 w-8 text-red-500 mr-3" />
                    )}
                    <div>
                      <h4 className={`text-xl font-bold ${result.isSafe ? 'text-green-700' : 'text-red-700'}`}>
                        {result.isSafe ? 'Safe Content' : 'Potentially Unsafe'}
                      </h4>
                      {/* Confidence Bar */}
                      <div className="mt-2 w-full bg-gray-200 rounded-full h-3">
                        <div
                          className={`h-3 rounded-full ${result.isSafe ? 'bg-green-500' : 'bg-red-500'}`}
                          style={{ width: `${result.confidence}%` }}
                        ></div>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">Confidence: {result.confidence}%</p>
                    </div>
                  </div>
                  <p className={`${result.isSafe ? 'text-green-700' : 'text-red-700'}`}>{result.details}</p>
                </div>

                {/* Risk Factors */}
                <div>
                  <h5 className="text-lg font-semibold text-gray-900 mb-3">
                    {result.isSafe ? 'Positive Indicators' : 'Risk Factors'}
                  </h5>
                  <ul className="space-y-2">
                    {result.riskFactors.map((factor, index) => (
                      <li key={index} className="flex items-center text-gray-600">
                        <div className={`w-2 h-2 rounded-full mr-3 ${result.isSafe ? 'bg-green-400' : 'bg-red-400'}`}></div>
                        {factor}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : null}
          </div>



        )}

<div className="mt-20 mb-16">
 <motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.6, ease: "easeOut" }}
  className="text-center mb-16"
>
  {/* Gradient Heading */}
  <h2 className="text-4xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent drop-shadow-md">
    How It Works
  </h2>

  {/* Gradient underline */}
  <div className="mx-auto w-24 h-1 rounded-full bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600"></div>
</motion.div>

    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
    {/* Step 1 */}
    <div className="flex flex-col items-center text-center p-8 rounded-2xl shadow-xl hover:scale-105 hover:shadow-2xl transition-transform bg-white">
      <div className="h-24 w-24 flex items-center justify-center mb-6">
        <Shield className="h-16 w-16 text-blue-600" />
      </div>
      <h3 className="text-xl font-semibold mb-3 text-gray-900">1. Choose Category</h3>
      <p className="text-gray-700 text-base">
        Select a category or create your own to organize your fact-check.
      </p>
    </div>

    {/* Step 2 */}
    <div className="flex flex-col items-center text-center p-8 rounded-2xl shadow-xl hover:scale-105 hover:shadow-2xl transition-transform bg-white">
      <div className="h-24 w-24 flex items-center justify-center mb-6">
        <Link className="h-16 w-16 text-indigo-600" />
      </div>
      <h3 className="text-xl font-semibold mb-3 text-gray-900">2. Enter URL/Text</h3>
      <p className="text-gray-700 text-base">
        Paste the article link or text you want to verify.
      </p>
    </div>

    {/* Step 3 */}
    <div className="flex flex-col items-center text-center p-8 rounded-2xl shadow-xl hover:scale-105 hover:shadow-2xl transition-transform bg-white">
      <div className="h-24 w-24 flex items-center justify-center mb-6">
        <Search className="h-16 w-16 text-pink-600" />
      </div>
      <h3 className="text-xl font-semibold mb-3 text-gray-900">3. Click Check</h3>
      <p className="text-gray-700 text-base">
        Our AI analyzes the content for credibility and risk factors.
      </p>
    </div>

    {/* Step 4 */}
    <div className="flex flex-col items-center text-center p-8 rounded-2xl shadow-xl hover:scale-105 hover:shadow-2xl transition-transform bg-white">
      <div className="h-24 w-24 flex items-center justify-center mb-6">
        <CheckCircle className="h-16 w-16 text-green-600" />
      </div>
      <h3 className="text-xl font-semibold mb-3 text-gray-900">4. View Results</h3>
      <p className="text-gray-700 text-base">
        See detailed insights, confidence score, and potential risks.
      </p>
    </div>
  </div>

  
</div>


      </div>

      <Footer />
    </div>


  );
  
};

export default Main;
