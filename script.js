function calculateFee() {
  const gasUnits = Number(document.getElementById("txType").value);
  const baseFee = Number(document.getElementById("congestion").value);
  const priorityFee = Number(document.getElementById("priority").value);

  const gasPrice = baseFee + priorityFee;
  const totalFee = gasUnits * gasPrice;

  document.getElementById("result").innerText =
    "Estimated Fee: " + totalFee.toLocaleString() + " Gwei";

  let severityText = "";
  let color = "";

  if (totalFee < 1000000) {
    severityText = "Network calm — low competition for block space.";
    color = "green";
  } else if (totalFee < 4000000) {
    severityText = "Moderate congestion — fees rising.";
    color = "orange";
  } else {
    severityText = "High congestion — users competing aggressively.";
    color = "red";
  }

  const severity = document.getElementById("severity");
  severity.innerText = severityText;
  severity.style.color = color;
}