function AmountInput({value ,onChange}){
    return(
        <div>
            <label>Kwota brutto</label>
            <input
            type="number"
            min="0"
            step="0.01"
            value="{value}"
            onChange={(e) =>
                 onChange(Number(e.target.value))
            }
/>

            
        </div>
    );
}
export default AmountInput;