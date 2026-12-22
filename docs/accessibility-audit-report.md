# A11yScope — JAMB Website Accessibility Audit

## 1. Audit Overview

**Website audited:** [JAMB Official Website](https://www.jamb.gov.ng/)  
**Audit tool:** Google Chrome Lighthouse  
**Lighthouse version:** 13.5.0  
**Browser engine:** Chromium 158.0.0.0  
**Audit date:** 18 December 2026  
**Test environment:** Emulated desktop, initial page load  
**Accessibility score:** 87/100

### Objective

The purpose of this audit was to identify accessibility barriers on the JAMB public-facing website through automated Lighthouse testing and manual keyboard navigation.

The audit focused on making website content and controls more accessible to users with different needs and methods of interaction.

## 2. Audit Findings

### A11Y-001: Buttons Lack Accessible Names

- **WCAG reference:** 4.1.2 — Name, Role, Value
- **Severity:** High (provisional)
- **Affected component:** Carousel navigation buttons
- **Evidence:** Lighthouse identified `button.carousel-control-prev` and `button.carousel-control-next` as buttons without accessible names.
- **User impact:** Screen-reader users may not understand the purpose of these controls.
- **Recommended fix:** Add descriptive accessible labels, such as `aria-label="Previous slide"` and `aria-label="Next slide"`.
- **Status:** Needs fixing.

### A11Y-002: Insufficient Colour Contrast

- **WCAG reference:** 1.4.3 — Contrast (Minimum)
- **Severity:** Medium (provisional)
- **Affected component:** Text and background elements across multiple sections.
- **Evidence:** Lighthouse flagged selectors including `.hx-eyebrow`, `.hx-section--tint`, `.hx-adv__badge`, `.footer-bottom` and `footer.footer-modern`.
- **User impact:** Users with low vision or colour-vision deficiencies may struggle to distinguish text from its background.
- **Recommended fix:** Measure the actual foreground/background colour combinations and adjust failing combinations to meet WCAG contrast requirements.
- **Status:** Needs investigation.

### A11Y-003: Touch Targets Too Small or Too Close

- **WCAG reference:** 2.5.8 — Target Size (Minimum)
- **Severity:** Medium
- **Affected component:** Swiper carousel pagination indicators.
- **Evidence:** Lighthouse flagged multiple `span.swiper-pagination-bullet` and `span.swiper-pagination-bullet-active` elements.
- **User impact:** Users with limited dexterity may struggle to activate small or closely spaced controls.
- **Recommended fix:** Increase the interactive target area and provide adequate spacing while preserving keyboard accessibility.
- **Status:** Needs fixing.

### A11Y-004: Heading Order Warning

- **WCAG reference:** 1.3.1 — Info and Relationships
- **Severity:** Low
- **Affected component:** Footer heading.
- **Evidence:** Lighthouse flagged the `h5.footer-title` element for a non-sequential heading order.
- **User impact:** An inconsistent heading hierarchy may make page structure harder to understand for users navigating with assistive technology.
- **Recommended fix:** Review the page heading hierarchy and use heading levels that reflect the actual content structure.
- **Status:** Needs investigation.

### A11Y-005: Unclear Keyboard Focus Order

- **WCAG reference:** 2.4.3 — Focus Order
- **Severity:** Medium (provisional)
- **Affected component:** Homepage keyboard navigation.
- **Evidence:** During manual keyboard testing, focus initially appeared in an empty area, then moved to the footer before returning to the header. The initial focus position did not activate an apparent control when Enter was pressed.
- **User impact:** Keyboard users may find it difficult to understand where they are on the page and navigate its interactive elements efficiently.
- **Recommended fix:** Inspect the DOM focus order, remove unintended focusable elements and ensure keyboard focus follows a logical sequence.
- **Status:** Needs investigation.

## 3. Testing Methodology

### Automated Testing

Google Lighthouse was used to evaluate the website's accessibility. The audit returned an accessibility score of 87/100 and identified several issues for further investigation.

### Manual Keyboard Testing

The homepage was tested using keyboard navigation, including:

- Tab
- Shift + Tab
- Enter

The test focused on visible focus indicators, navigation sequence and the behaviour of interactive elements.

## 4. Conclusion

The JAMB website achieved an accessibility score of 87/100 in the Lighthouse assessment. However, the audit identified areas requiring improvement, particularly accessible control names, colour contrast, target sizes and keyboard navigation.

Combining automated testing with manual inspection provides a more complete understanding of accessibility barriers.

A11yScope was developed to document these findings and demonstrate how accessibility issues can be organised, reviewed and managed through a full-stack application.

## 5. Limitations

Some findings require further manual verification. In particular, exact colour contrast ratios and the DOM elements responsible for the unusual keyboard focus sequence have not yet been established.

The findings should therefore be treated as audit observations rather than confirmation that every flagged element violates WCAG requirements.