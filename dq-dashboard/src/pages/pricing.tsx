import React from 'react';

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: 'per month',
    features: [
      '1 Website',
      'Basic Templates',
      'Community Support',
      'Limited AI Credits',
    ],
    cta: 'Get Started',
    highlight: false,
  },
  {
    name: 'Pro',
    price: '$19',
    period: 'per month',
    features: [
      '10 Websites',
      'Premium Templates',
      'Priority Support',
      'Unlimited AI Credits',
      'Custom Domains',
    ],
    cta: 'Upgrade Now',
    highlight: true,
  },
  {
    name: 'Business',
    price: '$49',
    period: 'per month',
    features: [
      'Unlimited Websites',
      'All Templates',
      'Dedicated Support',
      'Unlimited AI Credits',
      'Team Collaboration',
      'White-label',
    ],
    cta: 'Contact Sales',
    highlight: false,
  },
];

const Pricing = () => (
  <div className="min-h-screen bg-gradient-to-br from-blue-50 to-violet-100 py-16 px-4 flex flex-col items-center">
    <h1 className="text-4xl font-extrabold text-gray-800 mb-4 text-center">Simple, Transparent Pricing</h1>
    <p className="text-lg text-gray-500 mb-12 text-center max-w-2xl">
      Choose the plan that fits your needs. Upgrade, downgrade, or cancel anytime. No hidden fees.
    </p>
    <div className="w-full max-w-5xl flex flex-col md:flex-row gap-8 justify-center items-stretch">
      {plans.map((plan) => (
        <div
          key={plan.name}
          className={`flex-1 bg-white rounded-3xl shadow-xl border border-gray-200 flex flex-col items-center px-8 py-10 transition-transform duration-300 hover:scale-105 ${
            plan.highlight ? 'border-violet-500 ring-2 ring-violet-200 z-10' : ''
          }`}
        >
          <h2 className={`text-2xl font-bold mb-2 ${plan.highlight ? 'text-violet-600' : 'text-gray-800'}`}>{plan.name}</h2>
          <div className="flex items-end mb-6">
            <span className="text-4xl font-extrabold mr-2">{plan.price}</span>
            <span className="text-gray-500 mb-1">{plan.period}</span>
          </div>
          <ul className="mb-8 space-y-3 w-full">
            {plan.features.map((feature) => (
              <li key={feature} className="flex items-center text-gray-700">
                <svg className="w-5 h-5 text-violet-500 mr-2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                {feature}
              </li>
            ))}
          </ul>
          <button
            className={`mt-auto px-6 py-3 rounded-xl font-semibold text-white shadow-md transition-colors duration-200 w-full ${
              plan.highlight ? 'bg-violet-600 hover:bg-violet-700' : 'bg-gray-400 hover:bg-gray-500'
            }`}
          >
            {plan.cta}
          </button>
        </div>
      ))}
    </div>
    <p className="mt-12 text-sm text-gray-400 text-center">* All prices in USD. Taxes may apply. Contact us for enterprise solutions.</p>
  </div>
);

export default Pricing; 