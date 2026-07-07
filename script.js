// Lights up the trace-rail node matching the section currently in view.
(function () {
  const sections = document.querySelectorAll(".section");
  const nodes = document.querySelectorAll(".trace-node");

  if (!sections.length || !nodes.length) return;

  const nodeById = {};
  nodes.forEach((n) => (nodeById[n.dataset.node] = n));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const node = nodeById[entry.target.id];
        if (!node) return;
        if (entry.isIntersecting) {
          nodes.forEach((n) => n.classList.remove("active"));
          node.classList.add("active");
        }
      });
    },
    { rootMargin: "-40% 0px -50% 0px", threshold: 0 }
  );

  sections.forEach((s) => observer.observe(s));
})();
