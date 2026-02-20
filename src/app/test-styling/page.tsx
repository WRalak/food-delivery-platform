export default function TestStyling() {
  return (
    <div className="min-h-screen bg-gray-50 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Styling Test</h1>
        
        {/* Test Tailwind classes */}
        <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Tailwind CSS Test</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="bg-blue-500 text-white p-4 rounded-lg text-center">
              Blue Background
            </div>
            <div className="bg-green-500 text-white p-4 rounded-lg text-center">
              Green Background
            </div>
            <div className="bg-red-500 text-white p-4 rounded-lg text-center">
              Red Background
            </div>
          </div>
          
          <div className="space-y-4">
            <div className="bg-gray-100 p-4 rounded-lg">
              <p className="text-gray-800 font-medium">Gray Background</p>
            </div>
            <div className="bg-orange-100 p-4 rounded-lg">
              <p className="text-orange-800 font-medium">Orange Background</p>
            </div>
            <div className="bg-purple-100 p-4 rounded-lg">
              <p className="text-purple-800 font-medium">Purple Background</p>
            </div>
          </div>
          
          {/* Test animations */}
          <div className="animate-pulse bg-yellow-200 h-4 rounded-lg mb-4"></div>
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-500"></div>
        </div>
        
        {/* Test custom colors */}
        <div className="bg-white rounded-lg shadow-lg p-6 mt-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Custom Colors Test</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-primary text-primary-foreground p-4 rounded-lg text-center">
              Primary
            </div>
            <div className="bg-secondary text-secondary-foreground p-4 rounded-lg text-center">
              Secondary
            </div>
            <div className="bg-accent text-accent-foreground p-4 rounded-lg text-center">
              Accent
            </div>
            <div className="bg-muted text-muted-foreground p-4 rounded-lg text-center">
              Muted
            </div>
          </div>
        </div>
        
        {/* Test Button component */}
        <div className="bg-white rounded-lg shadow-lg p-6 mt-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">Button Component Test</h2>
          
          <div className="flex gap-4">
            <button className="bg-primary text-primary-foreground px-4 py-2 rounded-lg hover:bg-primary/90">
              Primary Button
            </button>
            <button className="bg-secondary text-secondary-foreground px-4 py-2 rounded-lg hover:bg-secondary/90">
              Secondary Button
            </button>
            <button className="bg-destructive text-destructive-foreground px-4 py-2 rounded-lg hover:bg-destructive/90">
              Destructive Button
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
