# Quantum Computing Demo Website - Design Guidelines

## Design Approach

**Selected Framework:** Material Design (simplified) + Tech-forward aesthetic
**Rationale:** Clean, modern interface that balances scientific credibility with accessibility. Material's emphasis on clear hierarchy and responsive components suits educational interactive demonstrations.

**Key Design Principles:**
- Scientific precision meets approachable design
- Clear information hierarchy for complex concepts
- Interactive elements feel responsive and educational
- Modern tech aesthetic without overwhelming beginners

---

## Typography System

**Font Stack:**
- Primary: 'Inter' (Google Fonts) - UI, body text, labels
- Accent: 'JetBrains Mono' (Google Fonts) - code snippets, quantum states

**Hierarchy:**
- H1: text-5xl md:text-6xl font-bold tracking-tight (Hero headlines)
- H2: text-3xl md:text-4xl font-bold (Section headers)
- H3: text-xl md:text-2xl font-semibold (Demo titles, subsections)
- Body: text-base md:text-lg leading-relaxed (Explanatory content)
- Caption: text-sm font-medium (Labels, quantum state notation)
- Code: font-mono text-sm (Circuit notation, measurement results)

---

## Layout System

**Spacing Primitives:** Use Tailwind units of 4, 6, 8, 12, 16, 20, 24
- Micro spacing: gap-4, p-4 (within components)
- Standard spacing: p-8, gap-8 (component padding, between elements)
- Section spacing: py-16 md:py-24 (vertical section rhythm)
- Container spacing: px-6 md:px-12 lg:px-16

**Grid System:**
- Max container width: max-w-7xl mx-auto
- Content sections: max-w-4xl for text-heavy areas
- Demo areas: max-w-6xl for interactive visualizations
- Use grid-cols-1 md:grid-cols-2 lg:grid-cols-3 for feature cards

---

## Page Structure & Sections

### Hero Section (80vh minimum)
- Bold headline introducing quantum computing accessibility
- Subheadline explaining Qiskit demonstrations
- Primary CTA: "Explore Quantum Demos"
- Secondary CTA: "Learn the Basics"
- Animated quantum circuit visualization in background (subtle, not distracting)
- Trust indicator: "Built with Qiskit • IBM Quantum SDK"

### Introduction Section
- Two-column layout (md:grid-cols-2)
- Left: "What is Quantum Computing?" with clear, jargon-free explanation
- Right: Animated comparison visual (classical bit vs quantum qubit)
- Include 3-4 key concept cards below (Superposition, Entanglement, Interference, Measurement)

### Interactive Demos Section (Primary Content)

**Circuit Visualizer Demo:**
- Full-width container with dark panel background
- Interactive canvas showing quantum circuit builder
- Gate palette on left (Hadamard, CNOT, Pauli-X/Y/Z, Measurement)
- Circuit diagram center (drag-and-drop gates onto qubits)
- Results panel on right (measurement histogram, state vector visualization)
- "Run Circuit" prominent action button
- Educational tooltips explaining each gate

**Superposition Demonstration:**
- Side-by-side comparison layout
- Classical coin flip simulation (left) with simple animation
- Quantum coin flip (right) with superposition state visualization
- Interactive controls to run multiple trials
- Real-time probability distribution chart
- Explanation text below showing quantum advantage

**Entanglement Explorer:**
- Bell state circuit visualization
- Interactive qubit pair showing correlation
- Measurement controls for each qubit
- Correlation results table
- "Spooky action" animation when measurements show entanglement
- Educational callout explaining the phenomenon

**Quantum Teleportation:**
- Step-by-step protocol walkthrough (5-6 stages)
- Each step shows circuit evolution
- Alice/Bob labeled sections with clear data flow
- Progressive reveal on scroll or click-through
- State transformation visualization at each step

### How It Works Section
- Three-column grid (lg:grid-cols-3)
- Each column: Icon (from Heroicons) + Title + Description
- Topics: "Quantum States", "Gate Operations", "Measurement & Collapse"
- Clean card-based presentation

### Educational Resources
- Two-column layout with curated content
- Left: "Learn More About Quantum Computing" with external resources
- Right: "Qiskit Documentation" with getting started links
- Each link as a card with title, description, and arrow icon

### Footer
- Three-column grid (lg:grid-cols-3)
- Column 1: Project info, GitHub repository link
- Column 2: Quick links to each demo section
- Column 3: Credits (Qiskit, IBM Quantum), tech stack
- Bottom bar: "Built with Qiskit • React • Tailwind CSS"

---

## Component Library

### Demo Panels
- Rounded containers (rounded-xl)
- Elevated appearance with subtle border
- Internal padding: p-8
- Responsive stacking on mobile

### Interactive Buttons
- Primary: Large, prominent with icon (e.g., "Run Circuit" with play icon)
- Secondary: Outlined style for auxiliary actions
- Use Heroicons for consistent iconography
- Disabled states for when circuits are executing

### Circuit Visualization Canvas
- Grid background (subtle)
- Quantum gates as rounded squares with gate symbols
- Connecting lines between gates showing circuit flow
- Qubit wires as horizontal lines
- Measurement symbols as traditional meter icons

### Results Display
- Histogram bars for measurement outcomes (vertical bar chart)
- State vector display using mathematical notation (font-mono)
- Probability percentages with clear labels
- Animated transitions when results update

### Educational Cards
- Icon at top (Heroicons: cube, sparkles, bolt, beaker)
- Title in H3 style
- Concise description (2-3 sentences)
- Hover state with subtle elevation increase
- Grid layout: grid-cols-1 md:grid-cols-2 lg:grid-cols-4

### Code Snippets
- JetBrains Mono font
- Syntax highlighting for Python/Qiskit code
- Copy button in top-right corner
- Rounded container with internal padding (p-6)

---

## Images

**Hero Background Visualization:**
- Abstract quantum circuit diagram (blurred/low opacity)
- Flowing qubit state vectors or Bloch sphere representations
- Serves as atmospheric background, not focal point
- Placement: Full hero section background with overlay

**Conceptual Illustrations:**
- Qubit visualization (sphere with state vector)
- Classical vs Quantum comparison diagram
- Entangled particle pairs illustration
- Placement: Scattered throughout educational sections to support explanations

**No large photographic hero image** - this is a technical demo site where abstract visualizations are more appropriate than photography

---

## Animations

Use sparingly and purposefully:
- Circuit gate placement: Smooth 200ms ease transition
- Measurement collapse: 300ms state transition animation
- Results histogram: Animated bar chart fill (400ms)
- Scroll-triggered fade-ins for educational cards (subtle)
- NO continuous background animations that distract from content
- Interactive hover states: Simple scale(1.02) transforms

---

## Accessibility

- All interactive demos keyboard navigable
- Circuit builder supports tab navigation and spacebar for gate placement
- High contrast text on all visualizations
- ARIA labels for quantum states and measurement results
- Focus indicators on all interactive elements
- Screen reader descriptions for complex visualizations

---

## Technical Integration Notes

- Use Qiskit via CDN or npm package for circuit execution
- Visualization library: Consider D3.js or custom Canvas rendering for circuits
- State management for interactive demos
- WebSocket or API integration if using IBM Quantum cloud backend
- Loading states while circuits execute on simulator