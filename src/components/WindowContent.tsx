import BlogComponent from './BlogComponent';
import AboutMeComponent from './AboutMeComponent';

interface WindowContentProps {
  appId: string;
  contentComponent: string;
}

export default function WindowContent({ appId, contentComponent }: WindowContentProps) {
  const renderContent = () => {
    switch (contentComponent) {
      case 'ProductAnalyticsApp':
        return (
          <div className="p-6 h-full bg-gray-50">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Product Analytics</h2>
              <p className="text-gray-600">Understand user behavior with powerful product analytics.</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-white p-4 rounded-lg border">
                <h3 className="font-semibold text-gray-900 mb-2">Total Events</h3>
                <div className="text-3xl font-bold text-orange-600">1.2M</div>
                <div className="text-sm text-orange-700">↗ +15% this month</div>
              </div>
              <div className="bg-white p-4 rounded-lg border">
                <h3 className="font-semibold text-gray-900 mb-2">Active Users</h3>
                <div className="text-3xl font-bold text-yellow-600">45K</div>
                <div className="text-sm text-orange-700">↗ +8% this month</div>
              </div>
            </div>

            <div className="bg-white p-4 rounded-lg border h-48">
              <h3 className="font-semibold text-gray-900 mb-4">Event Timeline</h3>
              <div className="h-32 bg-gradient-to-r from-orange-500 to-yellow-600 rounded-lg flex items-end justify-center text-white">
                📊 Chart visualization would go here
              </div>
            </div>
          </div>
        );

      case 'FeatureFlagsApp':
        return (
          <div className="p-6 h-full bg-gray-50">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Feature Flags</h2>
              <p className="text-gray-600">Deploy code safely with feature flags.</p>
            </div>
            
            <div className="space-y-4">
              {['New Dashboard', 'Beta API', 'Advanced Analytics'].map((flag, index) => (
                <div key={flag} className="bg-white p-4 rounded-lg border flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-gray-900">{flag}</h3>
                    <p className="text-sm text-gray-500">Feature flag description</p>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-sm text-gray-500">85% rollout</span>
                    <div className={`w-6 h-6 rounded-full ${index % 2 === 0 ? 'bg-green-500' : 'bg-red-500'}`} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'SessionRecordingApp':
        return (
          <div className="p-6 h-full bg-gray-50">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Session Recording</h2>
              <p className="text-gray-600">Watch exactly how users interact with your product.</p>
            </div>
            
            <div className="bg-black rounded-lg h-64 flex items-center justify-center text-white text-xl">
              🎬 Session playback interface
            </div>

            <div className="mt-4 flex space-x-2">
              <button className="px-3 py-1 bg-orange-500 text-white rounded hover:bg-orange-600 transition-colors">▶ Play</button>
              <button className="px-3 py-1 bg-gray-300 text-gray-700 rounded hover:bg-gray-400 transition-colors">⏸ Pause</button>
              <button className="px-3 py-1 bg-gray-300 text-gray-700 rounded hover:bg-gray-400 transition-colors">⏩ Skip</button>
            </div>
          </div>
        );

      case 'DashboardApp':
        return (
          <div className="p-6 h-full bg-gray-50">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Dashboard</h2>
              <p className="text-gray-600">Overview of your product metrics and insights.</p>
            </div>
            
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white p-4 rounded-lg border">
                <h3 className="font-semibold text-gray-900 mb-2">📊 Analytics</h3>
                <p className="text-sm text-gray-600">Track user behavior</p>
              </div>
              <div className="bg-white p-4 rounded-lg border">
                <h3 className="font-semibold text-gray-900 mb-2">🚩 Feature Flags</h3>
                <p className="text-sm text-gray-600">12 active flags</p>
              </div>
              <div className="bg-white p-4 rounded-lg border">
                <h3 className="font-semibold text-gray-900 mb-2">🎬 Recordings</h3>
                <p className="text-sm text-gray-600">1,234 sessions</p>
              </div>
            </div>
          </div>
        );

      case 'SettingsApp':
        return (
          <div className="p-6 h-full bg-gray-50">
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Settings</h2>
              <p className="text-gray-600">Configure your PostHog instance.</p>
            </div>
            
            <div className="space-y-4">
              {['General', 'Team', 'API Keys', 'Billing', 'Privacy'].map(section => (
                <div key={section} className="bg-white p-4 rounded-lg border hover:bg-gray-50 cursor-pointer">
                  <h3 className="font-medium text-gray-900">{section}</h3>
                </div>
              ))}
            </div>
          </div>
        );

      case 'BlogApp':
        return <BlogComponent />;

      case 'AboutMeApp':
        return <AboutMeComponent />;

      default:
        return (
          <div className="p-6 h-full bg-gray-50 flex items-center justify-center">
            <div className="text-center">
              <div className="text-6xl mb-4">🦔</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{appId}</h3>
              <p className="text-gray-600">This PostHog application is under development.</p>
            </div>
          </div>
        );
    }
  };

  return <div className="h-full">{renderContent()}</div>;
}