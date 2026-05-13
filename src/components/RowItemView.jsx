export const RowItemView = ({id, product, quatity, price}) => {
    return(
        <>
            <tr>
                <td>{id}</td>
                <td>{product}</td>
                <td>{quatity}</td>
                <td>{price}</td>
              </tr>
        </>
    )
}