import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Terms of Service</h1>
          <p className="text-lg text-gray-600">
            Please read our terms and conditions carefully
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-8">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">1. Acceptance of Terms</h2>
            <p className="mb-4">
              By accessing and using our Food Delivery platform, you accept and agree to be bound by these Terms of Service. 
              If you do not agree to these terms, please do not use our service.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-6">2. Account Registration</h2>
            <p className="mb-4">
              You must provide accurate, current, and complete information when registering for an account. 
              You are responsible for maintaining the confidentiality of your account credentials.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-6">3. Use of Service</h2>
            <p className="mb-4">
              Our platform connects customers with restaurants and delivery drivers. You agree to use the service only for lawful purposes 
              and in accordance with these Terms.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-6">4. Orders and Payments</h2>
            <p className="mb-4">
              When you place an order, you agree to pay the specified amount for the food and delivery services. 
              All payments are processed securely through our payment partners.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-6">5. User Content</h2>
            <p className="mb-4">
              You are responsible for all content you post, share, or otherwise make available through our service. 
              We reserve the right to remove content that violates these terms.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-6">6. Privacy</h2>
            <p className="mb-4">
              We respect your privacy and are committed to protecting your personal information. 
              Please review our Privacy Policy for details on how we collect, use, and protect your data.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-6">7. Cancellation</h2>
            <p className="mb-4">
              Restaurants may cancel orders, and customers may cancel orders, subject to the cancellation policy of each restaurant.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-6">8. Limitation of Liability</h2>
            <p className="mb-4">
              Our platform is not liable for any indirect, incidental, or consequential damages arising from your use of the service.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-6">9. Changes to Terms</h2>
            <p className="mb-4">
              We reserve the right to modify these terms at any time. Changes will be effective immediately upon posting.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-6">10. Contact Information</h2>
            <p className="mb-4">
              If you have questions about these Terms, please contact us at:
            </p>
            <div className="bg-gray-100 p-4 rounded-md">
              <p className="font-medium">Email: support@fooddelivery.com</p>
              <p className="font-medium">Phone: 1-800-FOOD-DELIVERY</p>
            </div>

            <div className="mt-8 text-center">
              <p className="text-sm text-gray-500">
                Last updated: {new Date().toLocaleDateString()}
              </p>
            </div>
          </div>
        </div>
      </div>
      
      <Footer />
    </div>
  )
}
