export function Categories() {
  const categories = [
    { name: 'Italian', icon: '🍕' },
    { name: 'Chinese', icon: '🥡' },
    { name: 'Mexican', icon: '🌮' },
    { name: 'Indian', icon: '🍛' },
    { name: 'Japanese', icon: '🍱' },
    { name: 'American', icon: '🍔' },
    { name: 'Thai', icon: '🍜' },
    { name: 'Mediterranean', icon: '🥙' },
  ]

  return (
    <div className="bg-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-extrabold text-gray-900">
            Browse by Category
          </h2>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-gray-500">
            Choose from a wide variety of cuisines and categories
          </p>
        </div>
        
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-8">
          {categories.map((category) => (
            <div
              key={category.name}
              className="text-center cursor-pointer group"
            >
              <div className="flex items-center justify-center w-16 h-16 mx-auto bg-gray-100 rounded-full group-hover:bg-orange-100 transition-colors duration-200">
                <span className="text-2xl">{category.icon}</span>
              </div>
              <p className="mt-2 text-sm font-medium text-gray-900 group-hover:text-orange-600">
                {category.name}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
