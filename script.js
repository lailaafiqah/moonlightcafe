// 1. Simulated login (not real security)
const form = document.getElementById('loginForm');
if (form) {
  form.addEventListener('submit', function(event) {
    event.preventDefault();
    const user = document.getElementById('username').value;
    const pass = document.getElementById('password').value;

    if (user === 'admin' && pass === '12345') {
      window.location.href = 'dashboard.html';
    } else {
      document.getElementById('error').textContent = 'Invalid username or password.';
    }
  });
}

// 2. Filter table rows (Menu & Orders)
const search = document.getElementById('search');
if (search) {
  search.addEventListener('input', function() {
    const query = search.value.toLowerCase();
    document.querySelectorAll('tbody tr').forEach(row => {
      row.hidden = !row.textContent.toLowerCase().includes(query);
    });
  });
}

// 3. Draw dashboard chart
const canvas = document.getElementById('salesChart');
if (canvas && typeof Chart !== 'undefined') {
  new Chart(canvas, {
    type: 'bar',
    data: {
      labels: ['Jan', 'Feb', 'Mar'],
      datasets: [{
        label: 'Completed Sales (RM)',
        data: [38, 80, 120], // Jan: RM38 | Feb: RM50 + RM30 = RM 80 | Mar: RM68 + RM52 = RM120 (Total: RM238)
        backgroundColor: '#FDE68A',
        hoverBackgroundColor: '#EAB308',
        borderRadius: 6
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: { color: '#F8FAFC' }
        }
      },
      scales: {
        x: {
          ticks: { color: '#94A3B8' },
          grid: { color: 'rgba(148, 163, 184, 0.1)' }
        },
        y: {
          beginAtZero: true,
          ticks: { color: '#94A3B8' },
          grid: { color: 'rgba(148, 163, 184, 0.1)' }
        }
      }
    }
  });
}