import PropTypes from "prop-types";

export const RowItemView = ({id, product, quantity, price, handlerDeleteItem}) => {
    return(
        <>
            <tr>
                <td>{id}</td>
                <td>{product}</td>
                <td>{price}$</td>
                <td>{quantity}</td>
                <td><button className="btn btn-danger" onClick={() => handlerDeleteItem(id)}>Eliminar</button></td>
              </tr>
        </>
    )
}

RowItemView.propTypes = {
    id: PropTypes.number.isRequired,
    product: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    quantity: PropTypes.number.isRequired,
}