function calculateBill() {
  let units = parseInt(document.getElementById("units").value);
  let bill = 0;
  let breakdown = "";

  if (isNaN(units) || units < 0) {
    document.getElementById("result").innerHTML = "⚠ Please enter a valid number of units.";
    document.getElementById("breakdown").innerHTML = "";
    return;
  }

  if (units <= 100) {
    bill = units * 5;
    breakdown = `${units} units × ₹5 = ₹${bill}`;
  } else if (units <= 200) {
    bill = (100 * 5) + ((units - 100) * 7);
    breakdown = `100 units × ₹5 = ₹500<br>
                 ${units - 100} units × ₹7 = ₹${(units - 100) * 7}`;
  } else {
    bill = (100 * 5) + (100 * 7) + ((units - 200) * 10);
    breakdown = `100 units × ₹5 = ₹500<br>
                 100 units × ₹7 = ₹700<br>
                 ${units - 200} units × ₹10 = ₹${(units - 200) * 10}`;
  }

  document.getElementById("result").innerHTML = `💡 Your total bill is: <strong>₹${bill}</strong>`;
  document.getElementById("breakdown").innerHTML = `<h3>Breakdown:</h3>${breakdown}`;
}