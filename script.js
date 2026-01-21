function calculateFee() {
  let congestion = document.getElementById("congestion").value;
  let speed = document.getElementById("speed").value;

  let baseFee = 10;
  let gasFee = baseFee * congestion * speed;

  document.getElementById("result").innerText =
    "Estimated Gas Fee: " + gasFee + " Gwei";
}