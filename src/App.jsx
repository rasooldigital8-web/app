import { useState } from "react";
import pizzas from "./Data/pizzas";
import Header from "./components/Header";
import Footer from "./components/footer";

import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';

function App() {
    const [selectedSizes, setSelectedSizes] = useState({});
    const [quantities, setQuantities] = useState({});

    const [show, setShow] = useState(false);
    const [selectedPizza, setSelectedPizza] = useState(null);
    const handleClose = () => {
      setShow(false);
      setSelectedPizza(null);
    };
    const handleShow = (pizza) => {
      setSelectedPizza(pizza);
      setShow(true);
    };

    return (
      <div id="top" className="min-h-screen bg-gradient-to-br from-orange-50 via-yellow-50 to-red-50">
        <Header />
        <main id="menu" className="mx-auto max-w-7xl p-6">
          <div className="mb-10 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.35rem] text-orange-500">
              Pizza Paradise
            </p>
            <h1 className="mt-3 text-4xl font-bold text-slate-800 md:text-5xl">
              Fresh & Delicious Pizzas
            </h1>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {pizzas.map((pizza, index) => {
              const selectedSize = selectedSizes[pizza.name] || pizza.varients[0];
              const quantity = quantities[pizza.name] || 1;
              const selectedPrice = pizza.prices[0][selectedSize];

              return (
                <div
                  key={index}
                  className="overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-slate-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <button
                    type="button"
                    onClick={() => handleShow(pizza)}
                    className="block w-full cursor-pointer border-0 bg-transparent p-0"
                    aria-label={`View details for ${pizza.name}`}
                  >
                    <img
                      src={pizza.image}
                      alt={pizza.name}
                      className="h-56 w-full rounded-circle object-cover"
                    />
                  </button>

                  <div className="p-5">
                    <div className="mb-3 flex items-center justify-between gap-3">
                      <h2 className="text-xl font-bold text-slate-800">{pizza.name}</h2>
                      <span className="rounded-full bg-orange-100 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-orange-600">
                        {pizza.category}
                      </span>
                    </div>

                    <p className="mb-4 text-sm leading-6 text-slate-600">{pizza.description}</p>

                    <div className="mb-4">
                      <label htmlFor={`size-${index}`} className="mb-2 block text-xs font-semibold uppercase tracking-[0.2rem] text-slate-500">
                        Select size
                      </label>
                      <select
                        id={`size-${index}`}
                        value={selectedSize}
                        onChange={(event) => setSelectedSizes((prev) => ({ ...prev, [pizza.name]: event.target.value }))}
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm capitalize text-slate-700 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
                      >
                        {pizza.varients.map((size) => (
                          <option key={size} value={size}>{size}</option>
                        ))}
                      </select>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-3 border-t border-slate-200 pt-4">
                      <div>
                        <label htmlFor={`quantity-${index}`} className="mb-2 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                          Quantity
                        </label>
                        <select
                          id={`quantity-${index}`}
                          value={quantity}
                          onChange={(event) => setQuantities((prev) => ({ ...prev, [pizza.name]: Number(event.target.value) }))}
                          className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200"
                        >
                          {[1, 2, 3, 4, 5].map((number) => <option key={number} value={number}>{number}</option>)}
                        </select>
                      </div>

                      <div className="text-right">
                        <p className="text-xs text-slate-500">PK{selectedPrice} x {quantity}</p>
                        <p className="text-lg font-bold text-slate-900">PK{selectedPrice * quantity}</p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </main>
        <Footer />


        <Modal show={show} onHide={handleClose} centered>
          {selectedPizza && (
            <>
              <Modal.Header closeButton>
                <Modal.Title>{selectedPizza.name}</Modal.Title>
              </Modal.Header>
              <Modal.Body>
                <img
                  src={selectedPizza.image}
                  alt={selectedPizza.name}
                  className="mb-4 h-56 w-full rounded object-cover"
                />
                <p className="mb-2 text-sm font-semibold uppercase text-orange-600">
                  {selectedPizza.category}
                </p>
                <p className="mb-4 text-slate-600">{selectedPizza.description}</p>
                <p className="mb-0 font-semibold text-slate-800">
                  Small: PK{selectedPizza.prices[0].small} | Medium: PK{selectedPizza.prices[0].medium} | Large: PK{selectedPizza.prices[0].large}
                </p>
              </Modal.Body>
              <Modal.Footer>
                <Button variant="secondary" onClick={handleClose}>
                  Close
                </Button>
              </Modal.Footer>
            </>
          )}
        </Modal>
      </div>
    );
  }

export default App;
