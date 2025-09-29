import { useState } from 'react'

import { ModalCloseIcon } from '@/svg'
import { upgradeBg } from '@/assets/images'
import { Button } from '@/components/form-inputs'

const Upgrade = () => {
  const [active, setActive] = useState('Yearly')
  const [activeIndex, setActiveIndex] = useState(1)

  const plans = [
    {
      title: 'Lite',
      price: '$8.99',
      features: [
        'Live your website on custom domain',
        'Server included',
        'SSL Security included',
        '1Hr free tech support',
        'Email Support',
        '5GB Storage Space'
      ]
    },
    {
      title: 'Pro',
      price: '$24.99',
      mostPopular: true,
      features: [
        'Live your website on custom domain',
        'Server included',
        'SSL Security included',
        '1Hr free tech support',
        'Email Support',
        'Chat Support',
        'Call Support',
        'Dedicated Manager',
        'Unlimited Storage Space'
      ]
    }
  ]
  return (
    <>
      <div className="modal-dialog modal-dialog-centered upgrade w-[60rem] bg-cover bg-center">
        <div
          className="modal-content p-12 text-center"
          style={{ backgroundImage: `url(${upgradeBg})` }}
        >
          <button className="absolute right-5 top-5" data-modal-hide="upgrade-modal">
            <ModalCloseIcon className="h-8 w-8" />
          </button>

          <h1 className="text-2xl font-semibold text-black">Unleash Boundless Imagination</h1>
          <p className="mt-2 font-medium text-gray-800">
            Subscribe now to unlock our exclusive library of premium templates and scenes.
          </p>

          <div className="mx-auto mt-6 flex w-fit rounded-full bg-white">
            <div className="flex gap-4">
              {['Monthly', 'Yearly'].map((label) => (
                <button
                  key={label}
                  onClick={() => setActive(label)}
                  className={`rounded-full px-8 py-2 font-medium transition ${
                    active === label
                      ? 'bg-blue-900 text-white hover:bg-blue-600'
                      : 'bg-transparent text-black hover:bg-gray-200'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-col items-center justify-center gap-6 md:flex-row">
            {plans.map((plan, index) => (
              <div
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`relative flex w-80 cursor-pointer flex-col rounded-2xl border-2 ${
                  activeIndex === index
                    ? 'border-blue-900'
                    : 'border-transparent hover:border-blue-300'
                } bg-white p-7 py-10 text-start shadow-lg transition duration-300`}
              >
                {plan.mostPopular && (
                  <div className="absolute -right-7 -top-7 flex h-20 w-20 items-center justify-center rounded-full bg-blue-900 px-3 py-1 text-center text-xs font-medium text-white">
                    Most Popular
                  </div>
                )}

                <h5 className="font-semibold">{plan.title}</h5>

                <h3 className="font-bold">
                  {plan.price}
                  <span className="text-base font-normal">/month</span>
                </h3>

                <ul className="mt-6 space-y-3 text-sm text-black">
                  {plan.features.map((feature, i) => (
                    <li key={i}>{feature}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <Button label="Upgrade" className="mx-auto mt-12 min-w-[240px]" />

          <p className="mt-4 text-sm font-medium">
            Want more? Check other &nbsp;
            <a href="/pricing" className="text-blue-900">
              Subscription plans
            </a>
          </p>
        </div>
      </div>
    </>
  )
}

export default Upgrade
