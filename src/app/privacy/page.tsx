import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Privacy Policy</h1>
          <p className="text-lg text-gray-600">
            How we collect, use, and protect your information
          </p>
        </div>

        <div className="bg-white rounded-lg shadow p-8">
          <div className="prose prose-lg max-w-none">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Information We Collect</h2>
            <p className="mb-4">
              We collect information you provide directly to us, such as when you create an account, place an order, 
              or contact us for support. This may include your name, email address, phone number, and delivery address.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-6">How We Use Your Information</h2>
            <p className="mb-4">
              We use your information to provide and improve our services, process orders, communicate with you, 
              and personalize your experience. We may also use it for marketing purposes with your consent.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-6">Information Sharing</h2>
            <p className="mb-4">
              We share your information with restaurants to fulfill orders, with delivery drivers to enable delivery, 
              and with payment processors to handle transactions. We do not sell your personal information to third parties.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-6">Data Security</h2>
            <p className="mb-4">
              We implement appropriate security measures to protect your personal information from unauthorized access, 
              alteration, disclosure, or destruction.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-6">Cookies and Tracking</h2>
            <p className="mb-4">
              We use cookies and similar technologies to enhance your experience, analyze usage, and provide personalized content. 
              You can control cookies through your browser settings.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-6">Your Rights</h2>
            <p className="mb-4">
              You have the right to access, update, or delete your personal information. You can also opt out of marketing communications 
              and request a copy of your data.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-6">Children's Privacy</h2>
            <p className="mb-4">
              Our service is not intended for children under 13. We do not knowingly collect personal information from children.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-6">International Transfers</h2>
            <p className="mb-4">
              Your information may be transferred to and processed in countries other than your own. We ensure appropriate safeguards 
              are in place for such transfers.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-6">Changes to This Policy</h2>
            <p className="mb-4">
              We may update this privacy policy from time to time. We will notify you of any changes by posting the new policy on this page.
            </p>

            <h2 className="text-2xl font-bold text-gray-900 mb-6">Contact Us</h2>
            <p className="mb-4">
              If you have questions about this Privacy Policy, please contact us at:
            </p>
            <div className="bg-gray-100 p-4 rounded-md">
              <p className="font-medium">Email: privacy@fooddelivery.com</p>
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
