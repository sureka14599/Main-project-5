function calculateEMI() {
    const principal = parseFloat(document.getElementById("loanAmount").value);
    const annualRate = parseFloat(document.getElementById("interestRate").value);
    const years = parseFloat(document.getElementById("loanYears").value);

    const monthlyRate = annualRate / 12 / 100;
    const months = years * 12;

    const emi = (principal * monthlyRate * Math.pow(1 + monthlyRate, months)) /
        (Math.pow(1 + monthlyRate, months) - 1);

    const totalPayable = emi * months;

    document.getElementById("result").innerHTML = `
        Monthly EMI: ₹${emi.toFixed(2)}<br>
        Total Payable Amount: ₹${totalPayable.toFixed(2)}
      `;
}
