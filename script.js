
  const tabs = document.querySelectorAll('.solution-tabs .nav-link');
  const contents = document.querySelectorAll('.tab-content-item');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {

      // Remove active from tabs
      tabs.forEach(t => t.classList.remove('active'));

      // Hide content
      contents.forEach(c => c.classList.remove('active'));

      // Activate current
      tab.classList.add('active');
      document.getElementById(tab.dataset.tab).classList.add('active');
    });
  });
