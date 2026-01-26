import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] -mr-48 -mt-24"></div>
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[120px] -ml-48 -mb-24"></div>

      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-600/10 border border-blue-500/20 text-blue-500 text-sm font-medium mb-8">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          <span>Next Gen Logistics Platform</span>
        </div>

        <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-6 tracking-tight">
          Smart <span className="text-blue-500">Logistics</span> <br />
          for Modern Business
        </h1>

        <p className="text-lg md:text-xl text-slate-400 mb-10 max-w-2xl mx-auto leading-relaxed">
          Manage your deliveries with precision using our advanced tracking and automation systems.
          The smartest way to bridge the gap between senders and receivers.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/auth/register"
            className="w-full sm:w-auto px-8 py-4 bg-blue-600 text-white rounded-2xl font-bold hover:bg-blue-700 shadow-[0_0_20px_rgba(37,99,235,0.4)] transition-all transform hover:scale-105"
          >
            Start for Free
          </Link>
          <Link
            to="/colis"
            className="w-full sm:w-auto px-8 py-4 bg-slate-900 text-white border border-slate-800 rounded-2xl font-bold hover:bg-slate-800 transition-all"
          >
            View Dashboard
          </Link>
        </div>

        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 border-t border-slate-800/50 pt-12">
          <div>
            <div className="text-2xl font-bold text-white mb-1">10k+</div>
            <div className="text-sm text-slate-500 uppercase tracking-wider">Packages</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white mb-1">99.9%</div>
            <div className="text-sm text-slate-500 uppercase tracking-wider">Reliability</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white mb-1">50+</div>
            <div className="text-sm text-slate-500 uppercase tracking-wider">Cities</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-white mb-1">24/7</div>
            <div className="text-sm text-slate-500 uppercase tracking-wider">Support</div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;