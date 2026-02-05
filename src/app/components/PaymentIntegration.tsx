import { useState } from "react";
import { CreditCard, Smartphone, Wifi, Check, Star, Gift } from "lucide-react";
import { useApp } from "../context/AppContext";
import { PAYMENT_PACKAGES } from "../constants";

interface Package {
  id: string;
  name: string;
  duration: string;
  price: number;
  features: string[];
  popular?: boolean;
  trialDays?: number;
}

export function PaymentIntegration() {
  const { createUser, showNotification } = useApp();
  const [selectedPackage, setSelectedPackage] = useState<Package | null>(null);
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'mobile' | 'crypto'>('card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [showTrial, setShowTrial] = useState(false);

  // Map PAYMENT_PACKAGES to include trialDays
  const packages: Package[] = PAYMENT_PACKAGES.map((pkg) => ({
    ...pkg,
    trialDays: 7, // 7-day trial for all packages
  }));

  const handlePackageSelect = (pkg: Package) => {
    setSelectedPackage(pkg);
    setShowTrial(true);
  };

  const handlePayment = async () => {
    if (!selectedPackage) return;

    setIsProcessing(true);
    
    try {
      // Simulate payment processing
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Generate username based on package
      const username = `sk-user-${Date.now()}`;
      const password = Math.random().toString(36).substring(2, 12);

      // Create user with trial period
      await createUser({
        name: username,
        password: password,
        profile: selectedPackage.id === 'basic' ? '15d' : 
                selectedPackage.id === 'standard' ? '30d' : '60d',
        comment: `Auto-generated - ${selectedPackage.name} Package - ${selectedPackage.trialDays} days trial`
      });

      showNotification(
        `User created successfully! Username: ${username}, Password: ${password}. ${selectedPackage.trialDays}-day trial activated.`,
        'success'
      );

      // Reset form
      setSelectedPackage(null);
      setShowTrial(false);
      
    } catch (error) {
      showNotification('Payment failed. Please try again.', 'error');
    } finally {
      setIsProcessing(false);
    }
  };

  const handleTrialActivation = () => {
    if (!selectedPackage) return;

    setIsProcessing(true);
    
    setTimeout(() => {
      const username = `trial-${Date.now()}`;
      const password = Math.random().toString(36).substring(2, 12);

      createUser({
        name: username,
        password: password,
        profile: '7d', // 7-day trial profile
        comment: `Free Trial User - ${selectedPackage.name} Package`
      });

      showNotification(
        `Free trial activated! Username: ${username}, Password: ${password}. Valid for 7 days.`,
        'success'
      );

      setShowTrial(false);
      setIsProcessing(false);
    }, 1500);
  };

  return (
    <div className="max-w-6xl mx-auto p-6">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Wifi className="w-8 h-8 text-emerald-500" />
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            Choose Your Internet Package
          </h1>
        </div>
        <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Get instant access to high-speed internet. All packages include a 7-day free trial for new users.
        </p>
      </div>

      {/* Trial Banner */}
      <div className="bg-gradient-to-r from-emerald-500 to-blue-500 text-white rounded-lg p-6 mb-8">
        <div className="flex items-center gap-4">
          <Gift className="w-12 h-12" />
          <div>
            <h3 className="text-xl font-bold">🎉 7-Day Free Trial for New Users!</h3>
            <p className="text-emerald-100">
              Try any package risk-free. No credit card required for trial activation.
            </p>
          </div>
        </div>
      </div>

      {/* Package Cards */}
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {packages.map((pkg) => (
          <div
            key={pkg.id}
            className={`relative bg-white dark:bg-gray-800 rounded-lg border-2 ${
              pkg.popular 
                ? 'border-emerald-500 shadow-lg' 
                : 'border-gray-200 dark:border-gray-700'
            } p-6 hover:shadow-lg transition-shadow`}
          >
            {pkg.popular && (
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <span className="bg-emerald-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                  Most Popular
                </span>
              </div>
            )}

            <div className="text-center mb-6">
              <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                {pkg.name}
              </h3>
              <div className="text-3xl font-bold text-emerald-600 dark:text-emerald-400 mb-1">
                ${pkg.price}
              </div>
              <p className="text-gray-600 dark:text-gray-400">{pkg.duration}</p>
            </div>

            <ul className="space-y-3 mb-6">
              {pkg.features.map((feature, index) => (
                <li key={index} className="flex items-center gap-2">
                  <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                  <span className="text-sm text-gray-700 dark:text-gray-300">{feature}</span>
                </li>
              ))}
            </ul>

            <button
              onClick={() => handlePackageSelect(pkg)}
              className={`w-full py-3 rounded-lg font-medium transition-colors ${
                pkg.popular
                  ? 'bg-emerald-500 text-white hover:bg-emerald-600'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 hover:bg-gray-200 dark:hover:bg-gray-600'
              }`}
            >
              Select Package
            </button>
          </div>
        ))}
      </div>

      {/* Trial Modal */}
      {showTrial && selectedPackage && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-md w-full">
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Start Your Free Trial
            </h3>
            
            <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-lg p-4 mb-6">
              <div className="flex items-center gap-3">
                <Gift className="w-8 h-8 text-emerald-500" />
                <div>
                  <h4 className="font-semibold text-emerald-900 dark:text-emerald-100">
                    {selectedPackage.name} Package
                  </h4>
                  <p className="text-sm text-emerald-700 dark:text-emerald-300">
                    {selectedPackage.trialDays} days free trial, then ${selectedPackage.price}/{selectedPackage.duration}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <button
                onClick={handleTrialActivation}
                disabled={isProcessing}
                className="w-full py-3 bg-emerald-500 text-white rounded-lg font-medium hover:bg-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isProcessing ? 'Activating...' : 'Start Free Trial'}
              </button>
              
              <button
                onClick={() => setShowTrial(false)}
                className="w-full py-3 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              >
                Maybe Later
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Payment Modal */}
      {selectedPackage && !showTrial && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-lg p-6 max-w-md w-full">
            <h3 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Complete Your Purchase
            </h3>

            <div className="mb-6">
              <div className="flex items-center justify-between mb-4">
                <span className="text-gray-600 dark:text-gray-400">Package:</span>
                <span className="font-medium">{selectedPackage.name}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600 dark:text-gray-400">Total:</span>
                <span className="text-2xl font-bold text-emerald-600">${selectedPackage.price}</span>
              </div>
            </div>

            {/* Payment Methods */}
            <div className="space-y-3 mb-6">
              <button
                onClick={() => setPaymentMethod('card')}
                className={`w-full p-3 rounded-lg border-2 flex items-center gap-3 transition-colors ${
                  paymentMethod === 'card'
                    ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20'
                    : 'border-gray-200 dark:border-gray-700'
                }`}
              >
                <CreditCard className="w-5 h-5" />
                <span>Credit/Debit Card</span>
              </button>
              
              <button
                onClick={() => setPaymentMethod('mobile')}
                className={`w-full p-3 rounded-lg border-2 flex items-center gap-3 transition-colors ${
                  paymentMethod === 'mobile'
                    ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-900/20'
                    : 'border-gray-200 dark:border-gray-700'
                }`}
              >
                <Smartphone className="w-5 h-5" />
                <span>Mobile Banking (bKash, Nagad)</span>
              </button>
            </div>

            <div className="space-y-3">
              <button
                onClick={handlePayment}
                disabled={isProcessing}
                className="w-full py-3 bg-emerald-500 text-white rounded-lg font-medium hover:bg-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                {isProcessing ? 'Processing...' : `Pay $${selectedPackage.price}`}
              </button>
              
              <button
                onClick={() => setSelectedPackage(null)}
                className="w-full py-3 bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-gray-100 rounded-lg font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
