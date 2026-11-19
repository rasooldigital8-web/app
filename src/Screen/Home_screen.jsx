import pizzas from "./Data/pizzas";

function Home_screen() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-red-50 p-6">
      <div className="mx-auto max-w-7xl">
        <header className="mb-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35rem] text-orange-500">
            Pizza Paradise
          </p>
          <h1 className="mt-3 text-4xl font-bold text-slate-800 md:text-5xl">
            Fresh & Delicious Pizzas
          </h1>
        </header>

        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {pizzas.map((pizza, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-slate-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <img
                src={pizza.image}
                alt={pizza.name}
                className="h-56 w-full object-cover"
              />

              <div className="p-5">
                <div className="mb-3 flex items-center justify-between gap-3">
                  <h2 className="text-xl font-bold text-slate-800">
                    {pizza.name}
                  </h2>
                  <span className="rounded-full bg-orange-100 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-orange-600">
                    {pizza.category}
                  </span>
                </div>

                <p className="mb-4 text-sm leading-6 text-slate-600">
                  {pizza.description}
                </p>

                <div className="mb-4">
                  <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2rem] text-slate-500">
                    Sizes
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {pizza.varients.map((size) => (
                      <span
                        key={size}
                        className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
                      >
                        {size}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-2 border-t border-slate-200 pt-4">
                  {Object.entries(pizza.prices[0]).map(([size, price]) => (
                    <div
                      key={size}
                      className="flex items-center justify-between text-sm text-slate-700"
                    >
                      <span className="capitalize">{size}</span>
                      <span className="font-semibold text-slate-900">
                        ₹{price}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home_screen;