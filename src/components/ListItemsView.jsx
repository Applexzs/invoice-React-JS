import PropTypes from "prop-types";

import { RowItemView } from "./RowItemView";

export const ListItemsView = ({ title, items, handlerDeleteItem }) => {
  return (
    <>
      <h4 className="my-3">{title}</h4>
      <table className="table table-striped table-hover">
        <thead>
          <tr>
            <th>ID</th>
            <th>Product</th>
            <th>Precio</th>
            <th>Cantidad</th>
            <th>Eliminar</th>
          </tr>
        </thead>
        <tbody>
          {items.map(({ id, product, quantity, price }) => {
            return (
              <RowItemView key={id} product={product} price={price} quantity={quantity} id={id} handlerDeleteItem={ id => handlerDeleteItem(id)}/>
            );
          })}
        </tbody>
      </table>
    </>
  );
};


ListItemsView.propTypes = {
    title: PropTypes.string.isRequired,
    items: PropTypes.array.isRequired
}