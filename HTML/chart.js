
const ctx = document.getElementById('myChart');
const data = {
  labels: ["Jan", "Feb", "Mar", "Apr", "May" ,"Jun"],
  datasets: [
    {
      label: "Income",
      data: [1200, 900, 1500, 1800, 1100,800],
      backgroundColor: "#5FB88A",
      borderRadius: 8,
    },
    {
      label: "Expenses",
      data: [1200, 900, 1500, 1800, 1100,800],
      backgroundColor: "#0E3B2E",
      borderRadius: 8,
    },
  ],
};
  new Chart(ctx, {
    type: "bar",
    data: data,
    options: {
      responsive: true,
      plugins: {
        legend: {
          position: "top",
        },
        title: {
          display: true,
          text: "Chart.js Bar Chart",
        },
      },
    },
  });