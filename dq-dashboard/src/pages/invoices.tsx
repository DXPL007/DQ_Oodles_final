import AccountTabs from '@/components/account-tabs'

import { useRenderLogger } from '@/utils'

import { DeleteOutline, Info } from '@/svg'

const Invoices = () => {
  useRenderLogger('Invoices')

  return (
    <>
      <section className="p-8">
        <div className="account-banner flex h-[180px] items-center justify-center rounded-2xl bg-blue-100 p-8 md:h-[205px] 2xl:h-[250px]">
          <h3 className="text-2xl font-bold">My Account</h3>
        </div>

        <AccountTabs />

        <div className="rounded-3xl bg-white p-5 py-6 md:p-7 md:py-10">
          <div className="mx-auto mb-8 flex w-fit items-center justify-between gap-8">
            <h2 className="text-xl font-semibold">My Invoices</h2>

            <div className="relative">
              <select className="bg-gray-20 focus:ring-none rounded-xl border border-gray-300 px-5 py-2 text-sm font-semibold focus:outline-none">
                <option value="all">All</option>
                <option value="unpaid">Unpaid</option>
                <option value="paid">Paid</option>
              </select>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full table-auto">
              <thead>
                <tr className="bg-blue-100 text-left text-sm font-medium text-black">
                  <th className="min-w-[16rem] border border-gray-300 px-4 py-4 md:px-6 md:py-6 lg:min-w-full">
                    Invoice Number
                  </th>
                  <th className="min-w-[16rem] border border-gray-300 px-4 py-4 md:px-6 md:py-6 lg:min-w-full">
                    Item
                  </th>
                  <th className="min-w-[16rem] border border-gray-300 px-4 py-4 md:px-6 md:py-6 lg:min-w-full">
                    Issue Date
                  </th>
                  <th className="min-w-[16rem] border border-gray-300 px-4 py-4 md:px-6 md:py-6 lg:min-w-full">
                    Expire Date
                  </th>
                  <th className="min-w-[16rem] border border-gray-300 px-4 py-4 md:px-6 md:py-6 lg:min-w-full">
                    Promos and Discounts
                  </th>
                  <th className="min-w-[16rem] border border-gray-300 px-4 py-4 md:px-6 md:py-6 lg:min-w-full">
                    Amount Due
                  </th>
                  <th className="min-w-[16rem] border border-gray-300 px-4 py-4 md:px-6 md:py-6 lg:min-w-full">
                    Status
                  </th>
                  <th className="min-w-[16rem] border border-gray-300 px-4 py-4 md:px-6 md:py-6 lg:min-w-full">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="bg-white">
                <tr className="text-sm font-semibold text-gray-500">
                  <td className="border border-gray-300 px-4 py-4 md:px-6 md:py-6">3110607</td>
                  <td className="border border-gray-300 px-4 py-4 md:px-6 md:py-6">
                    Subscription Plan: Premium Website, (monthly)
                  </td>
                  <td className="border border-gray-300 px-4 py-4 md:px-6 md:py-6">
                    28 Feb, 2025 <br />
                    <span className="text-blue-900">17:52</span>
                  </td>
                  <td className="border border-gray-300 px-4 py-4 md:px-6 md:py-6">
                    28 Mar, 2025 <br />
                    <span className="text-blue-900">17:52</span>
                  </td>
                  <td className="border border-gray-300 px-4 py-4 md:px-6 md:py-6">₹ 0</td>
                  <td className="border border-gray-300 px-4 py-4 md:px-6 md:py-6">₹ 699</td>
                  <td className="border border-gray-300 px-4 py-4 md:px-6 md:py-6">
                    <div className="flex items-center space-x-5">
                      <span className="rounded-full bg-yellow-400 px-8 py-3 text-sm font-medium text-black">
                        Unpaid
                      </span>

                      <div className="text-gray-500 hover:text-gray-700">
                        <Info className="w-5" />
                      </div>
                    </div>
                  </td>
                  <td className="border border-gray-300 px-4 py-4 md:px-6 md:py-6">
                    <div className="flex items-center space-x-5">
                      <button className="rounded-full bg-blue-900 px-8 py-3 text-sm text-white hover:bg-blue-600">
                        Unpaid
                      </button>

                      <div className="text-gray-500 hover:text-gray-700">
                        <button className="flex">
                          <DeleteOutline className="h-5 w-5" />
                        </button>
                      </div>
                    </div>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  )
}
export default Invoices
