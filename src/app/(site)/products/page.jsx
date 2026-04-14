// import ShopCardComponent from '../../../components/shop/ShopCardComponent'
// import React from 'react'

// export default function Page() {
//   return (
//     <div>
//         <ShopCardComponent />
//     </div>
//   )
// }


import { products } from "@/data/mockData";
import ShopCardComponent from "@/components/shop/ShopCardComponent";

export default function Page() {
  return (
    <main className="mx-auto max-w-7xl px-4 py-10">
      <div className="grid gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
        <aside className="rounded-3xl border border-gray-200 bg-white p-6">
          {/* Filters go here */}
          <h2 className="text-lg font-semibold">Filters</h2>
        </aside>

        <section className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {products.map((product) => (
            <ShopCardComponent key={product.productId} product={product} />
          ))}
        </section>
      </div>
    </main>
  );
}