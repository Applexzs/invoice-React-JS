import { getInvoice } from "../services/getInvoice";

export const InvoiceApp = () => {
  const { id, name, client, company, items } = getInvoice();
  const { name: nameClient, lastname, address } = client;
  const { country, city, street, number } = address;
  return (
    <>
      <div className="container ">
        <div className="card m-3">
            <div className="card-header">
                Ejemplo Factura
            </div>
          <div className="card-body">

          <ul className="list-group">
            <li className="list-group-item">Id: {id}</li>
            <li className="list-group-item">Name: {name}</li>
          </ul>
          <div className="row py-3">
            <div className="col">
              <h3>Datos del cliente</h3>
              <ul className="list-group">
                <li className="list-group-item active">
                  {nameClient} {lastname}
                </li>
                <li className="list-group-item">{country}</li>
                <li className="list-group-item">{city}</li>
                <li className="list-group-item">
                  {street} {number}
                </li>
              </ul>
            </div>
            <div className="col">
              <h3>Datos de la empresa</h3>
              <ul className="list-group">
                <li className="list-group-item active">{company.name}</li>
                <li className="list-group-item">{company.fiscalNumber}</li>
              </ul>
            </div>
          </div>
          <h4 className="my-3">Productos de la Factura</h4>
          <table className="table table-striped table-hover">
            <thead>
              <tr>
                <th>ID</th>
                <th>Product</th>
                <th>Precio</th>
                <th>Cantidad</th>
              </tr>
            </thead>
            <tbody>
              {items.map(({ id, product, quatity, price }) => {
                  return (
                      <tr key={id}>
                    <td>{id}</td>
                    <td>{product}</td>
                    <td>{quatity}</td>
                    <td>{price}</td>
                  </tr>
                );
            })}
            </tbody>
          </table>
            </div>
        </div>
      </div>
    </>
  );
};
