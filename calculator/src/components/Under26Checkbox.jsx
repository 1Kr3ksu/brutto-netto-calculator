function Under26Checkbox({ checked, onChange }) {
  return (
    <label>
      <input
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
      />
      Poniżej 26 lat (0% podatku)
    </label>
  );
}

export default Under26Checkbox;