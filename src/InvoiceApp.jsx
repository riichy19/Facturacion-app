import { useEffect, useState } from "react";
import { getInvoice, calculateTotal } from "./services/getInvoice";
import { ClientView } from "./components/clientView";
import { CompanyView } from "./components/CompanyView";
import { InvoiceView } from "./components/InvoiceView";
import { LisItemsView } from "./components/ListItemsView";
import { TotalView } from "./components/TotalView";
import { FormItemsView } from "./components/FormItemsView";

const invoiceInitial = {
  id: 10,
  name: "",
  client: {
    name: "",
    lastname: "",
    address: {
      country: "",
      city: "",
      street: "",
      number: 0,
    },
  },
  company: {
    name: "",
    fiscalNumber: 0,
  },
  items: [],
};

export const InvoiceApp = () => {
  const [activeForm, setAtviceForm] = useState(false);

  const [total, setTotal] = useState(0);

  const [counter, setCounter] = useState(4);

  const [invoice, setInvoice] = useState(invoiceInitial);

  const [items, setItems] = useState([]);

  const { id, name, client, company } = invoice;

  useEffect(() => {
    const data = getInvoice();
    console.log(data);
    setInvoice(data);
    setItems(data.items);
  }, []);

  useEffect(() => {
    setTotal(calculateTotal(items));
  }, [items]);

  const handlerAddItems = ({ product, price, quantity }) => {
    setItems([
      ...items,
      {
        id: counter,
        product: product,
        price: +price,
        quantity: parseInt(quantity, 10),
      },
    ]);
    setCounter(counter + 1);
  };

  const handlerDeleteItem = (id) =>{
    setItems(items.filter(item => item.id !== id))
  }
  const onActiveForm = () => {
    setAtviceForm(!activeForm);
  };

  return (
    <>
      <div className="container">
        <div className="card my-3">
          <div className="card-header">
            Ejemplo de factura
            <div />
            <div className="card-body">
              <InvoiceView id={id} name={name} />

              <div className="row my-3">
                <div className="col">
                  <ClientView title="Datos del cliente" client={client} />
                </div>
                <div className="col">
                  <CompanyView title="Datos de la empresa" company={company} />
                </div>
              </div>

              <LisItemsView title="Productos de la factura" items={items} handlerDeleteItem={id => handlerDeleteItem(id)}/>
              <TotalView total={total} />

              <button className="btn btn-secondary" onClick={onActiveForm}>
                {!activeForm ? "Agregar Item" : "Ocultar"}
              </button>
              {!activeForm || <FormItemsView handler={handlerAddItems} />}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
