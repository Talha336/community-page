import React from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ConversationList from './components/ConversationList';
import Sidebar from './components/Sidebar';

function App() {
  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col font-sans selection:bg-brand-purple/20 selection:text-brand-purple-dark">
      <Navbar />

      <main className="flex-grow pt-24 pb-16 px-4 md:px-6">
        <div className="container mx-auto max-w-7xl">

          {/* Breadcrumb pseudo */}
          <div className="flex items-center gap-2 text-sm text-gray-500 mb-8 overflow-hidden">
            <a href="#" className="hover:text-brand-purple transition-colors">Home</a>
            <span className="text-gray-300">/</span>
            <span className="text-gray-900 font-medium">Community Forum</span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Main Feed */}
            <div className="lg:col-span-8 order-2 lg:order-1 animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <ConversationList />
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-4 order-1 lg:order-2 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <div className="sticky top-24">
                <Sidebar />
              </div>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}

export default App;