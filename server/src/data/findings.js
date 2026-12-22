const findings = [
  {
    id: "A11Y-001",
    title: "Buttons lack accessible names",
    component: "Carousel navigation buttons",
    evidence: "button.carousel-control-prev and button.carousel-control-next",
    severity: "High",
    wcag: "4.1.2",
    status: "Needs fixing"
  },
  {
    id: "A11Y-002",
    title: "Insufficient colour contrast",
    component: "Text and background elements",
    evidence: "Lighthouse identified multiple failing selectors.",
    severity: "Medium",
    wcag: "1.4.3",
    status: "Needs investigation"
  },
  {
    id: "A11Y-003",
    title: "Touch targets are too small",
    component: "Swiper pagination indicators",
    evidence: "Multiple span.swiper-pagination-bullet elements.",
    severity: "Medium",
    wcag: "2.5.8",
    status: "Needs fixing"
  },
  {
    id: "A11Y-004",
    title: "Heading order warning",
    component: "Footer heading",
    evidence: "Lighthouse flagged h5.footer-title.",
    severity: "Low",
    wcag: "1.3.1",
    status: "Needs investigation"
  },
  {
    id: "A11Y-005",
    title: "Confusing keyboard focus order",
    component: "Homepage keyboard navigation",
    evidence: "Focus starts at an apparently empty space, visits the footer, then jumps to the header.",
    severity: "Medium",
    wcag: "2.4.3",
    status: "Needs investigation"
  }
];

module.exports = findings;