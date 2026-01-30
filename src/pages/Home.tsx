import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-100 text-blue-600 text-sm font-medium mb-8">
          <span>Logistics Platform</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-slate-900 mb-6 tracking-tight">
          Smart <span className="text-blue-600">Logistics</span> <br />
          for Modern Business
        </h1>

        <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
          Manage your deliveries with precision using our tracking and automation systems.
          The simple way to bridge the gap between senders and receivers.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/auth/register"
            className="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white rounded-xl font-semibold hover:bg-blue-700 transition-colors"
          >
            Get Started
          </Link>
          <Link
            to="/colis"
            className="w-full sm:w-auto px-8 py-4 bg-white text-slate-900 border border-slate-200 rounded-xl font-semibold hover:bg-slate-50 transition-colors"
          >
            Go to Dashboard
          </Link>
        </div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-slate-100 pt-12">
          <div>
            <div className="text-2xl font-bold text-slate-900 mb-1">10k+</div>
            <div className="text-sm text-slate-500 uppercase tracking-wider">Packages</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-900 mb-1">99.9%</div>
            <div className="text-sm text-slate-500 uppercase tracking-wider">Reliability</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-900 mb-1">50+</div>
            <div className="text-sm text-slate-500 uppercase tracking-wider">Cities</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-slate-900 mb-1">24/7</div>
            <div className="text-sm text-slate-500 uppercase tracking-wider">Support</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;