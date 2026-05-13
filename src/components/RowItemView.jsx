import PropTypes from "prop-types";

export const RowItemView = ({id, product, quatity, price}) => {
    return(
        <>
            <tr>
                <td>{id}</td>
                <td>{product}</td>
                <td>{price}</td>
                <td>{quatity}</td>
              </tr>
        </>
    )
}

RowItemView.propTypes = {
    id: PropTypes.number.isRequired,
    product: PropTypes.string.isRequired,
    price: PropTypes.number.isRequired,
    quatity: PropTypes.number.isRequired,
}