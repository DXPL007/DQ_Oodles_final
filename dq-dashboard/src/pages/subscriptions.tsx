import AccountTabs from '@/components/account-tabs'
import { useRenderLogger } from '@/utils'

const Subscription = () => {
  useRenderLogger('Subscription')

  return (
    <section className="p-8">
      <div className="account-banner flex h-[180px] items-center justify-center rounded-2xl bg-blue-100 p-8 md:h-[205px] 2xl:h-[250px]">
        <h3 className="text-2xl font-bold">My Account</h3>
      </div>

      <AccountTabs />

      <div className="account-subscriptions relative mx-auto w-full rounded-2xl px-8 py-20 shadow-lg sm:px-12 lg:w-[54rem] lg:px-16 xl:w-[64rem]">
        <div className="absolute inset-0 block rounded-2xl bg-black/50 md:hidden"></div>

        <div className="relative z-10">
          <h2 className="text-5xl text-white md:text-black">Join today!</h2>
          <p className="font-semibold text-white md:text-black">
            Sign up today and unlock exclusive perks!
          </p>

          <button className="mt-5 rounded-full bg-blue-900 px-12 py-3 font-semibold text-white hover:bg-blue-600">
            Subscribe Now
          </button>
        </div>
      </div>
    </section>
  )
}

export default Subscription
