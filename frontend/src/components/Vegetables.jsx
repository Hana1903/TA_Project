import '../styles/Vegetables.css'

function Vegetables({ vegetablesList }) {
  return (
    <div className="vegetables-table">
      <table>
        <thead>
          <tr>
            <th>No</th>
            <th>Sayuran</th>
            <th>Manfaat</th>
            <th>Nutrisi Utama</th>
          </tr>
        </thead>
        <tbody>
          {vegetablesList.map((item, index) => (
            <tr key={index}>
              <td>{item.no}</td>
              <td className="sayuran-cell">
                <img src={item.image} alt={item.name} className="sayuran-img" />
                <span>{item.name}</span>
              </td>
              <td>{item.manfaat}</td>
              <td>
                <span className={`nutrisi-badge ${item.nutrisiColor}`}>
                  {item.nutrisi}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default Vegetables
