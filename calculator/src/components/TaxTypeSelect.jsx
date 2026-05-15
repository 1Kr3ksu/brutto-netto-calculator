function TaxTypeSelect({ value, onChange }) {
  return (
    <div>
      <label>Rodzaj podatku</label>

      <select
        value={value}
        onChange={(e) =>
          onChange(e.target.value)
        }
      >
        <option value="scale">
          Skala podatkowa
        </option>

        <option value="flat">
          Podatek liniowy
        </option>
      </select>
    </div>
  );
}

export default TaxTypeSelect;