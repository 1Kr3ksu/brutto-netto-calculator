function StudentCheckbox({ checked, onChange }) {
  return (
    <div>
      <label>
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) =>
            onChange(e.target.checked)
          }
        />

        Status studenta
      </label>
    </div>
  );
}

export default StudentCheckbox;