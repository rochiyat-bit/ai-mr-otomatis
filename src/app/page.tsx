import Link from 'next/link';
import { Mic, FileText, Clock, Shield } from 'lucide-react';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header */}
      <header className="border-b bg-white">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Mic className="h-6 w-6 text-blue-600" />
            <h1 className="text-xl font-bold text-gray-900">Medical Transcription</h1>
          </div>
          <div className="flex gap-4">
            <Link
              href="/login"
              className="px-4 py-2 text-gray-700 hover:text-gray-900"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Get Started
            </Link>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-5xl font-bold text-gray-900 mb-6">
          Transform Voice Recordings into
          <span className="text-blue-600"> Medical Records</span>
        </h2>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Save up to 70% of your time on documentation.
          Our AI-powered transcription converts your voice notes into structured medical records instantly.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/register"
            className="px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-semibold text-lg"
          >
            Start Free Trial
          </Link>
          <Link
            href="#features"
            className="px-8 py-4 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold text-lg"
          >
            Learn More
          </Link>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-4 py-20">
        <h3 className="text-3xl font-bold text-center mb-12">Key Features</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="h-12 w-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <Mic className="h-6 w-6 text-blue-600" />
            </div>
            <h4 className="text-xl font-semibold mb-2">Voice Recording</h4>
            <p className="text-gray-600">
              Record consultations directly in the app or upload audio files
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="h-12 w-12 bg-green-100 rounded-lg flex items-center justify-center mb-4">
              <FileText className="h-6 w-6 text-green-600" />
            </div>
            <h4 className="text-xl font-semibold mb-2">AI Transcription</h4>
            <p className="text-gray-600">
              Advanced AI converts speech to text with 95%+ accuracy
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="h-12 w-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4">
              <Clock className="h-6 w-6 text-purple-600" />
            </div>
            <h4 className="text-xl font-semibold mb-2">Save Time</h4>
            <p className="text-gray-600">
              Reduce documentation time by up to 70% per consultation
            </p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-sm border">
            <div className="h-12 w-12 bg-red-100 rounded-lg flex items-center justify-center mb-4">
              <Shield className="h-6 w-6 text-red-600" />
            </div>
            <h4 className="text-xl font-semibold mb-2">Secure & Compliant</h4>
            <p className="text-gray-600">
              HIPAA-compliant with end-to-end encryption
            </p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h3 className="text-3xl font-bold mb-4">
            Ready to streamline your medical documentation?
          </h3>
          <p className="text-xl mb-8 text-blue-100">
            Join hundreds of healthcare professionals saving time every day
          </p>
          <Link
            href="/register"
            className="px-8 py-4 bg-white text-blue-600 rounded-lg hover:bg-gray-100 font-semibold text-lg inline-block"
          >
            Get Started Now
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 py-8">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; 2024 Medical Transcription App. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
