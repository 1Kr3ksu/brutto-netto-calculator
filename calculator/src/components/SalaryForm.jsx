import AmountInput from './AmountInput'
import TaxTypeSelect from './TaxTypeSelect' 
import StudentCheckbox from './StudentCheckbox'

function SalaryForm({
  brutto,
  onBruttoChange,
  taxType,
  onTaxTypeChange,
  isStudent,
  onIsStudentChange,
}) {
  return (
    <form>
      <AmountInput
        label="Brutto"
        value={brutto}
        onChange={onBruttoChange}
      />

      <TaxTypeSelect
        value={taxType}
        onChange={onTaxTypeChange}
      />

      <StudentCheckbox
        checked={isStudent}
        onChange={onIsStudentChange}
      />
    </form>
  );
}