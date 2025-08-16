const Filter = ({ filterPriority, onFilterChange }) => {
  return (
    <div className="filter-section">
      <label>Filtrar por prioridad:</label>
      <div>
        <input type="radio" id="todas" name="filter" value="todas" checked={filterPriority === 'todas'} onChange={(e) => onFilterChange(e.target.value)}
        />
        <label htmlFor="todas">Todas</label>
        <input type="radio" id="baja" name="filter" value="baja" checked={filterPriority === 'baja'} onChange={(e) => onFilterChange(e.target.value)}
        />
        <label htmlFor="baja">Baja</label>
        <input 
          type="radio" id="media" name="filter" value="media" checked={filterPriority === 'media'} onChange={(e) => onFilterChange(e.target.value)}
        />
        <label htmlFor="media">Media</label>
        <input 
          type="radio" id="alta" name="filter" value="alta" checked={filterPriority === 'alta'} onChange={(e) => onFilterChange(e.target.value)}
        />
        <label htmlFor="alta">Alta</label>
      </div>
    </div>
  )
}

export default Filter
