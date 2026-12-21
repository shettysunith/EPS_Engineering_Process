(() => {
  const rows = [
  [
    "Sample / Phase",
    "Meaning of Phase",
    "Typical Maturity",
    "Hardware Maturity",
    "Software Maturity",
    "Manufacturing Maturity",
    "Main Purpose"
  ],
  [
    "PoC",
    "Proof of Concept or technology demonstrator",
    "10–20%",
    "Evaluation boards, development cameras/radars, prototype sensors, PC/FPGA or non-automotive compute and temporary harness",
    "Experimental algorithms; offline or partially real-time processing; limited integration",
    "Laboratory-built setup; no production tooling or defined production process",
    "Demonstrate technical feasibility and evaluate sensors, algorithms, compute needs and critical ADAS KPIs"
  ],
  [
    "P-Sample",
    "Engineering prototype preceding the formal A-sample",
    "20–30%",
    "Early custom PCB, selected sensor/SoC, prototype enclosure and preliminary vehicle interfaces",
    "Initial real-time perception pipeline, sensor drivers, basic communication, logging and calibration",
    "Manually assembled prototype; limited traceability; no production tooling",
    "Convert the PoC into an initial product-shaped prototype and validate basic integration"
  ],
  [
    "A-Sample",
    "First complete product-representative engineering sample",
    "30–50%",
    "First complete custom PCB; intended SoC, sensor, PMIC and memory; prototype optics/antenna and enclosure; manual rework may remain",
    "Basic end-to-end functionality; initial detection, tracking, fusion, diagnostics and vehicle communication",
    "Engineering build with prototype tooling, manual assembly and preliminary calibration",
    "Verify system architecture, interfaces, sensor configuration, packaging, compute performance and basic ADAS functions"
  ],
  [
    "B0-Sample",
    "First iteration of the production-intent B-sample design",
    "50–60%",
    "First production-intent PCB and major components; near-final optics/antenna, connector and enclosure; debug interfaces or rework may remain",
    "Major ADAS functions integrated; initial safety mechanisms, diagnostics, degradation and vehicle-control interfaces",
    "Prototype or soft-tooling build using an early representative process",
    "Identify design, performance, integration, EMC, thermal and calibration issues in the first production-intent implementation"
  ],
  [
    "B1-Sample",
    "Corrected and stabilized B-sample incorporating B0 findings",
    "60–75%",
    "Corrected production-intent PCB; improved thermal, EMC, mechanical and sensor design; minimal manual rework",
    "Feature-complete or nearly complete; improved perception, fusion, diagnostics, cybersecurity, fault handling and calibration",
    "More representative manufacturing process; preliminary EOL test and production calibration",
    "Confirm closure of B0 issues, perform detailed design validation and establish readiness for design freeze"
  ],
  [
    "B-Sample",
    "Overall production-intent design-validation phase, which may include B0, B1 and further iterations",
    "50–75%",
    "Production-intent electrical and mechanical design with representative automotive-grade components",
    "Major functionality complete and integrated; performance tuning and defect correction continue",
    "Representative process, preliminary tooling, EOL test and traceability",
    "Validate detailed design, vehicle integration, feature performance, functional safety, SOTIF and cybersecurity implementation"
  ],
  [
    "C-Sample",
    "Production-intent product-validation sample",
    "75–95%",
    "Final or nearly final PCB, automotive-grade components, final antenna/optics, enclosure, connectors and production tooling",
    "Feature-complete release candidate; production diagnostics, bootloader, OTA, calibration, safety and cybersecurity functions",
    "Production-intent line, tooling, EOL tester, calibration equipment and preliminary process-capability evidence",
    "Complete product and vehicle validation, environmental qualification, homologation preparation and manufacturing-process validation"
  ],
  [
    "D-Sample",
    "Final series-intent sample used for customer and production release",
    "95–100%",
    "Final released BOM and drawings; production components, tooling, mechanics, optics/antenna and product identification",
    "SOP-intent software, final configuration and calibration; only formally accepted residual defects remain",
    "Series-production line, final EOL test, traceability, process capability, PPAP and run-at-rate evidence",
    "Demonstrate full product and process readiness, obtain customer approval and release the ADAS product for SOP"
  ]
];
  const escape = value => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  const render = () => `<div class="workspace-page sample-maturity-page">
    <div class="breadcrumb"><a href="#/home">Home</a><span>/</span><span>Sample Maturity</span></div>
    <section class="detail-hero"><div class="hero-panel"><h1>Sample Maturity</h1><p>ADAS Sample Maturity Overview — PoC to D-Sample</p></div></section>
    <section class="info-block"><h2>Maturity Overview</h2><div class="sample-maturity-table-wrap" role="region" aria-label="Sample maturity overview table" tabindex="0">
      <table class="sample-maturity-table"><thead><tr>${rows[0].map(heading => `<th scope="col">${escape(heading)}</th>`).join("")}</tr></thead>
      <tbody>${rows.slice(1).map(row => `<tr class="${/^(B0-Sample|B1-Sample|B-Sample|C-Sample|D-Sample)$/.test(row[0]) ? "sample-focus" : ""}"><th scope="row">${escape(row[0])}</th>${row.slice(1).map(value => `<td>${escape(value)}</td>`).join("")}</tr>`).join("")}</tbody></table>
    </div></section>
  </div>`;
  window.SampleMaturity = { render };
})();
