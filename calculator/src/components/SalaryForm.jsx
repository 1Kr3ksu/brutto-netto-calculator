import AmountInput from './AmountInput'
import TaxTypeSelect from './TaxTypeSelect' 
import Under26Checkbox from './Under26Checkbox';

 function SalaryForm({
  brutto,
  onBruttoChange,
  taxType,
  onTaxTypeChange,
  isUnder26,
  onIsUnder26Change,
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

      <Under26Checkbox
        checked={isUnder26}
        onChange={onIsUnder26Change}
      />
    </form>
  );
}
export default SalaryForm
