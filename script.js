let chart;

function calculate() {
  let b = Number(document.getElementById("bathing").value);
  let w = Number(document.getElementById("washing").value);
  let d = Number(document.getElementById("drinking").value);
  let c = Number(document.getElementById("cooking").value);

  let total = b + w + d + c;

  document.getElementById("resultBox").innerHTML =
    "Total Daily Water Usage: <br><span style='font-size:28px;'>" + total + " litres 💧</span>";


  let ctx = document.getElementById("myChart").getContext("2d");

  if (chart) chart.destroy();

  chart = new Chart(ctx, {
    type: "bar",
    data: {
      labels: ["Bathing", "Washing", "Drinking", "Cooking"],
      datasets: [{
        label: "Water Usage (litres)",
        data: [b, w, d, c],
        backgroundColor: ["#f8c291", "#6a89cc", "#78e08f", "#e55039"]
      }]
    }
  });


  localStorage.setItem("waterUsage", total);
}
