// Physics, Chemistry and Biology topics

/* ============================ PHYSICS ============================ */

T({
  id: 'mechanics', s: 'phy', t: 'Classical Mechanics', i: '🎯',
  d: 'Motion, forces, energy, momentum and gravity.',
  L: [
    ['Units, scalars and vectors', 'Speed, velocity and acceleration', 'Equations of motion (kinematics)'],
    ['Newton\'s three laws', 'Free-body diagrams and friction', 'Projectile motion'],
    ['Work, energy and power', 'Conservation of energy and momentum', 'Circular motion and gravitation'],
    ['Rotational dynamics and torque', 'Simple harmonic motion', 'Lagrangian mechanics (intro)']
  ],
  Q: [
    ['Newton\'s second law is...', ['F = mv', 'F = ma', 'F = m/a', 'F = a/m'], 1, 'Force equals mass times acceleration.'],
    ['The kinetic energy of mass m moving at speed v is...', ['mv', '½mv²', 'mv²', '½mv'], 1, 'KE = ½mv².'],
    ['The acceleration due to gravity near Earth\'s surface is about...', ['9.8 m/s²', '98 m/s²', '0.98 m/s²', '6.67 m/s²'], 0, 'g ≈ 9.8 m/s² (6.67 is related to the gravitational constant G).'],
    ['In an isolated system, which quantity is conserved in every collision?', ['Kinetic energy', 'Momentum', 'Velocity', 'Force'], 1, 'Momentum is always conserved; kinetic energy only in elastic collisions.']
  ],
  E: [
    ['A car accelerates from rest at 3 m/s² for 8 s. How far does it travel?', 's = ½at².', '96 m'],
    ['A 2 kg ball is thrown straight up at 20 m/s. What is its maximum height? (g = 10 m/s²)', 'Use v² = u² − 2gh with v = 0 at the top.', '20 m'],
    ['A 1000 kg car moving at 20 m/s collides and sticks to a stationary 1000 kg car. Find the final speed.', 'Conserve momentum.', '10 m/s']
  ],
  P: {
    t: 'Projectile Range Simulator',
    d: 'Find which launch angle throws the farthest, then check it against real experiments.',
    lang: 'python',
    code: String.raw`import math

def projectile(speed, angle_deg, g=9.8):
    a = math.radians(angle_deg)
    vx, vy = speed * math.cos(a), speed * math.sin(a)
    flight_time = 2 * vy / g
    max_height = vy ** 2 / (2 * g)
    distance = vx * flight_time
    return flight_time, max_height, distance

for angle in (15, 30, 45, 60, 75):
    t, h, d = projectile(25, angle)
    print(f"angle={angle:>2} deg  time={t:.2f}s  height={h:.2f}m  range={d:.2f}m")
`,
    steps: [
      'Run the starter code and find which angle gives the longest range.',
      'Check the result with the formula range = v² sin(2θ) / g.',
      'Change the speed to 40 m/s. Does the best angle change?',
      'Add air resistance: update the velocity in small time steps (like Euler\'s method).',
      'Do a real experiment: throw a ball at different angles and record where it lands.',
      'Compare your real results with the simulation and explain any differences.'
    ],
    more: ['Launch from a 10 m cliff and find the best angle.', 'Plot the trajectory with matplotlib.']
  }
});

T({
  id: 'em', s: 'phy', t: 'Electricity and Magnetism', i: '⚡',
  d: 'Charges, circuits, magnetic fields and Maxwell\'s equations.',
  L: [
    ['Electric charge and Coulomb\'s law', 'Electric field and potential', 'Current, voltage and resistance (Ohm\'s law)'],
    ['Series and parallel circuits', 'Capacitors and RC circuits', 'Magnetic fields and forces'],
    ['Electromagnetic induction (Faraday\'s law)', 'Inductors and AC circuits', 'Gauss\'s law'],
    ['Maxwell\'s equations', 'Electromagnetic waves', 'Special relativity and electromagnetism']
  ],
  Q: [
    ['Ohm\'s law is...', ['V = IR', 'V = I/R', 'I = VR', 'R = VI'], 0, 'Voltage equals current times resistance.'],
    ['Two 10 Ω resistors in parallel give...', ['20 Ω', '10 Ω', '5 Ω', '2 Ω'], 2, '1/R = 1/10 + 1/10 = 1/5, so R = 5 Ω.'],
    ['What is the unit of capacitance?', ['Henry', 'Farad', 'Tesla', 'Weber'], 1, 'Capacitance is measured in farads.'],
    ['A changing magnetic flux through a loop induces...', ['a charge', 'an EMF (voltage)', 'a mass', 'a gravitational field'], 1, 'This is Faraday\'s law of induction.']
  ],
  E: [
    ['A 12 V battery drives current through 4 Ω and 2 Ω resistors in series. Find the current.', 'Add the resistances first.', '2 A'],
    ['Find the force between two 1 μC charges 1 m apart. (k = 9 × 10⁹ N·m²/C²)', 'Coulomb\'s law: F = kq₁q₂/r².', '9 × 10⁻³ N'],
    ['A 100 W bulb runs on 220 V. Find its current and resistance.', 'P = VI and R = V/I.', 'I ≈ 0.45 A and R ≈ 484 Ω']
  ],
  P: {
    t: 'Design and Simulate an LED Circuit',
    d: 'Work out the correct resistor and build the circuit in a free online simulator.',
    steps: [
      'Open the free simulator at tinkercad.com/circuits (or PhET Circuit Construction Kit).',
      'Place a 9 V battery, an LED (about 2 V drop, 20 mA) and a resistor in series.',
      'Calculate the resistor: R = (9 − 2) / 0.02 = 350 Ω. Choose the nearest standard value, 330 Ω.',
      'Run the simulation and measure the current with a virtual multimeter.',
      'Change the resistor to 100 Ω. What happens, and why is that dangerous for a real LED?',
      'Add a second LED in series, then in parallel. Compare brightness and explain.'
    ],
    more: ['Build an RC circuit and measure the charging time.', 'Add a switch and a buzzer.']
  }
});

T({
  id: 'thermo', s: 'phy', t: 'Thermodynamics', i: '🔥',
  d: 'Heat, temperature, gases, engines and entropy.',
  L: [
    ['Temperature and heat', 'Specific heat and calorimetry', 'Heat transfer: conduction, convection, radiation'],
    ['The ideal gas law', 'The first law of thermodynamics', 'Thermodynamic processes (isothermal, adiabatic)'],
    ['Heat engines and efficiency', 'The second law and entropy', 'The Carnot cycle'],
    ['Statistical mechanics intro', 'Phase transitions', 'Free energy and chemical thermodynamics']
  ],
  Q: [
    ['The ideal gas law is...', ['PV = nRT', 'P = nRTV', 'PT = nRV', 'V = nRTP'], 0, 'Pressure times volume equals moles times R times temperature.'],
    ['The first law of thermodynamics expresses conservation of...', ['momentum', 'energy', 'charge', 'mass only'], 1, 'ΔU = Q − W: energy is conserved.'],
    ['The entropy of an isolated system...', ['always decreases', 'never decreases', 'stays zero', 'oscillates'], 1, 'The second law: entropy tends to increase or stay constant.'],
    ['The maximum efficiency of a heat engine between Tₕ and T꜀ (in kelvin) is...', ['1 − T꜀/Tₕ', 'T꜀/Tₕ', 'Tₕ/T꜀', '1 + T꜀/Tₕ'], 0, 'This is the Carnot efficiency.']
  ],
  E: [
    ['How much heat warms 2 kg of water from 20°C to 70°C? (c = 4186 J/kg·K)', 'Q = mcΔT.', '418,600 J'],
    ['A Carnot engine runs between 500 K and 300 K. What is its maximum efficiency?', '1 − T꜀/Tₕ.', '40%'],
    ['A gas at 1 atm and 300 K is heated to 600 K at constant volume. What is the new pressure?', 'P/T stays constant.', '2 atm']
  ],
  P: {
    t: 'Cooling Curve Experiment',
    d: 'Measure how a cup of hot water cools and test Newton\'s law of cooling with real data.',
    steps: [
      'Heat water to about 80°C (careful!) and pour it into a mug. Place a thermometer in it.',
      'Record the temperature every 2 minutes for 30 minutes. Also note the room temperature.',
      'Put your data in a spreadsheet and plot temperature vs time.',
      'Plot ln(T − T_room) vs time. If the graph is a straight line, Newton\'s law holds.',
      'The slope of that line is −k. Calculate k.',
      'Repeat with a lid on the mug. How does k change, and why?'
    ],
    more: ['Compare a metal mug and a ceramic mug.', 'Predict the temperature at 45 minutes and test it.']
  }
});

T({
  id: 'waves', s: 'phy', t: 'Waves and Optics', i: '🌈',
  d: 'Sound, light, lenses, interference and diffraction.',
  L: [
    ['Wave properties: wavelength, frequency, amplitude', 'Wave speed v = fλ', 'Sound waves and the Doppler effect'],
    ['Reflection and refraction (Snell\'s law)', 'Mirrors and lenses', 'Superposition and interference'],
    ['Diffraction and the double-slit experiment', 'Polarization', 'Optical instruments'],
    ['Wave optics and Fourier analysis', 'Lasers and fibre optics', 'The quantum nature of light']
  ],
  Q: [
    ['The speed of a wave equals...', ['f / λ', 'f × λ', 'λ / f', 'f + λ'], 1, 'v = fλ.'],
    ['Snell\'s law relates...', ['angles and refractive indices', 'mass and energy', 'charge and field', 'pressure and volume'], 0, 'n₁ sin θ₁ = n₂ sin θ₂.'],
    ['Constructive interference occurs when waves are...', ['out of phase', 'in phase', 'perpendicular', 'at different speeds only'], 1, 'Crests line up with crests, so amplitudes add.'],
    ['Light bending as it enters glass is called...', ['reflection', 'refraction', 'diffraction', 'polarization'], 1, 'Refraction is bending caused by a change in speed.']
  ],
  E: [
    ['A wave has frequency 5 Hz and wavelength 2 m. Find its speed.', 'v = fλ.', '10 m/s'],
    ['Light goes from air (n = 1) into glass (n = 1.5) at 30° incidence. Find the refracted angle.', 'n₁ sin θ₁ = n₂ sin θ₂.', 'About 19.5°'],
    ['Sound travels at 340 m/s with frequency 680 Hz. What is its wavelength?', 'λ = v / f.', '0.5 m']
  ],
  P: {
    t: 'Measure the Speed of Sound',
    d: 'Use a free phone app and a clap to measure the speed of sound yourself.',
    steps: [
      'Install a free audio recorder or Audacity on your computer and phone.',
      'Find an open space and a large wall at least 50 m away.',
      'Clap loudly and record the original sound and the echo.',
      'Measure the time gap between the clap and the echo in the recording.',
      'Speed = 2 × distance ÷ time gap. Compare with 343 m/s.',
      'Repeat 5 times, compute the average and the percentage error.'
    ],
    more: ['Use a resonance tube (a tall glass of water and a tuning fork app) to find the wavelength.', 'Measure how temperature changes the result.']
  }
});

T({
  id: 'modern', s: 'phy', t: 'Modern Physics (Relativity and Quantum)', i: '🌌',
  d: 'Photons, atoms, quantum mechanics and Einstein\'s relativity.',
  L: [
    ['Limits of classical physics', 'The photoelectric effect and photons', 'Atomic models: the Bohr model'],
    ['Wave-particle duality (de Broglie)', 'Special relativity: time dilation and length contraction', 'Mass-energy equivalence E = mc²'],
    ['The Schrödinger equation (concept)', 'Quantum numbers and electron orbitals', 'The uncertainty principle'],
    ['Quantum tunnelling and spin', 'Nuclear physics: decay and fission', 'The Standard Model of particles', 'General relativity (intro)']
  ],
  Q: [
    ['The energy of a photon is...', ['E = hf', 'E = mc', 'E = ½mv²', 'E = hλ'], 0, 'Planck\'s relation: energy equals Planck\'s constant times frequency.'],
    ['Heisenberg\'s uncertainty principle limits...', ['how precisely position and momentum can be known together', 'the speed of light', 'the mass of electrons', 'temperature'], 0, 'The more precisely you know one, the less precisely you can know the other.'],
    ['Time dilation means that moving clocks...', ['run faster', 'run slower (as seen by a stationary observer)', 'stop', 'are unaffected'], 1, 'A moving clock ticks more slowly relative to a stationary observer.'],
    ['Einstein received his Nobel Prize for explaining...', ['relativity', 'the photoelectric effect', 'gravitational waves', 'black holes'], 1, 'The 1921 Nobel Prize was for the photoelectric effect.']
  ],
  E: [
    ['Find the energy of a photon with frequency 5 × 10¹⁴ Hz. (h = 6.63 × 10⁻³⁴ J·s)', 'E = hf.', '≈ 3.3 × 10⁻¹⁹ J'],
    ['A spaceship moves at 0.6c. Find the Lorentz factor γ.', 'γ = 1 / √(1 − v²/c²).', '1.25'],
    ['How much energy is equivalent to 1 g of mass? (c = 3 × 10⁸ m/s)', 'E = mc², with m in kilograms.', '9 × 10¹³ J']
  ],
  P: {
    t: 'Photoelectric Effect Calculator',
    d: 'Compute which colours of light can knock electrons out of a metal.',
    lang: 'python',
    code: String.raw`h = 6.626e-34   # Planck constant (J s)
c = 3.0e8       # speed of light (m/s)
eV = 1.602e-19  # joules per electron-volt
work_function = 2.3  # eV (roughly sodium)

for wavelength_nm in (700, 500, 400, 300):
    energy_eV = h * c / (wavelength_nm * 1e-9) / eV
    ke = energy_eV - work_function
    if ke > 0:
        status = f"ejects electrons, KE = {ke:.2f} eV"
    else:
        status = "no electrons ejected"
    print(f"{wavelength_nm} nm -> photon {energy_eV:.2f} eV: {status}")
`,
    steps: [
      'Run the starter code and see which wavelengths work for sodium.',
      'Find the threshold wavelength where kinetic energy becomes zero.',
      'Change the work function to 4.7 eV (zinc). Which colours still work?',
      'Explain why brighter red light still does not eject electrons.',
      'Try the PhET "Photoelectric Effect" simulation and compare with your numbers.'
    ],
    more: ['Plot kinetic energy against frequency. The slope should be Planck\'s constant.', 'Calculate how fast the ejected electrons move.']
  }
});

/* =========================== CHEMISTRY =========================== */

T({
  id: 'general', s: 'chem', t: 'General Chemistry', i: '⚗️',
  d: 'Atoms, bonds, the mole, reactions, acids and equilibrium.',
  L: [
    ['Matter, atoms, elements and the periodic table', 'Atomic structure and electron configuration', 'Chemical formulas and naming'],
    ['Chemical bonding: ionic, covalent, metallic', 'Balancing equations and the mole', 'Stoichiometry'],
    ['Gas laws', 'Solutions and molarity', 'Acids, bases and pH', 'Thermochemistry'],
    ['Chemical equilibrium and Le Chatelier\'s principle', 'Kinetics and rate laws', 'Electrochemistry', 'The quantum model of the atom']
  ],
  Q: [
    ['What is the pH of a neutral solution at 25°C?', ['0', '7', '14', '1'], 1, 'Neutral water has [H⁺] = 10⁻⁷, so pH = 7.'],
    ['How many particles are in one mole?', ['6.02 × 10²³', '3.14 × 10²³', '9.8 × 10²³', '1.6 × 10⁻¹⁹'], 0, 'Avogadro\'s number is about 6.02 × 10²³.'],
    ['Which type of bond involves sharing electron pairs?', ['Ionic', 'Covalent', 'Hydrogen bond only', 'Metallic only'], 1, 'Covalent bonds share electrons.'],
    ['Which is the balanced equation for forming water?', ['H₂ + O₂ → H₂O', '2H₂ + O₂ → 2H₂O', 'H + O → H₂O', 'H₂ + 2O₂ → 2H₂O'], 1, 'Four H atoms and two O atoms on each side.']
  ],
  E: [
    ['How many moles are in 36 g of water? (H = 1, O = 16)', 'The molar mass of H₂O is 18 g/mol.', '2 mol'],
    ['What is the molarity of 10 g NaOH (M = 40 g/mol) dissolved to make 500 mL of solution?', 'Find moles, then divide by litres.', '0.5 M'],
    ['Find the pH of 0.01 M HCl.', 'pH = −log[H⁺].', '2']
  ],
  P: {
    t: 'Kitchen Chemistry: Red Cabbage pH Indicator',
    d: 'Make your own pH indicator from red cabbage and test household liquids safely.',
    steps: [
      'Chop red cabbage, soak it in hot water for 10 minutes and strain the purple liquid.',
      'Pour a little into several clear glasses.',
      'Add small amounts of lemon juice, vinegar, baking-soda solution, soap water and plain water (one per glass).',
      'Record each colour and rank the liquids from most acidic to most basic.',
      'Compare with a real pH scale to assign approximate pH values.',
      'Write what is happening chemically: anthocyanin pigments change shape with pH.'
    ],
    more: ['Make pH test strips by soaking coffee filters in the juice.', 'Neutralise vinegar with baking soda and track the colour change.']
  }
});

T({
  id: 'organic', s: 'chem', t: 'Organic Chemistry', i: '🧫',
  d: 'The chemistry of carbon: structures, reactions and mechanisms.',
  L: [
    ['Carbon and hybridization (sp³, sp², sp)', 'Functional groups', 'IUPAC naming of alkanes'],
    ['Isomerism and stereochemistry (R/S, chirality)', 'Alkanes, alkenes and alkynes', 'Substitution and elimination (SN1, SN2, E1, E2)'],
    ['Alcohols, ethers and carbonyl compounds', 'Aldehydes, ketones and carboxylic acids', 'Aromaticity and benzene reactions'],
    ['Reaction mechanisms with curved arrows', 'Spectroscopy: IR, NMR and mass spec', 'Multi-step synthesis planning', 'Polymers and biomolecules']
  ],
  Q: [
    ['The functional group of an alcohol is...', ['–COOH', '–OH', '–CHO', '–NH₂'], 1, 'Alcohols contain a hydroxyl (–OH) group.'],
    ['What is the hybridization of carbon in methane?', ['sp', 'sp²', 'sp³', 'sp³d'], 2, 'Four single bonds means sp³.'],
    ['Which mechanism is a one-step reaction with backside attack?', ['SN1', 'SN2', 'E1', 'Free radical'], 1, 'SN2 happens in a single concerted step.'],
    ['Benzene is aromatic because it...', ['smells', 'is a cyclic, planar, conjugated ring with 4n + 2 π electrons', 'has only single bonds', 'contains oxygen'], 1, 'Hückel\'s rule: 6 π electrons (n = 1).']
  ],
  E: [
    ['Name CH₃CH₂CH₂CH₃.', 'Four carbons and all single bonds.', 'Butane'],
    ['What is the product of ethene + HBr?', 'Electrophilic addition across the double bond.', 'Bromoethane (CH₃CH₂Br)'],
    ['Which is the better SN2 substrate: methyl bromide or tert-butyl bromide? Why?', 'Think about steric hindrance.', 'Methyl bromide. Its carbon is easy to reach, while tert-butyl\'s bulky groups block the backside attack.']
  ],
  P: {
    t: 'Molecule Modeller: Isomers of Butane and Pentane',
    d: 'Build 3D models and discover how many different structures one formula can make.',
    steps: [
      'Open molview.org (free, in your browser) or use a physical molecular model kit.',
      'Build all isomers of C₄H₁₀. You should find exactly 2.',
      'Build all isomers of C₅H₁₂. You should find exactly 3.',
      'For each, write the IUPAC name and note the boiling point (look it up).',
      'Explain why branched isomers boil at lower temperatures than straight chains.',
      'Challenge: try C₆H₁₄ (5 isomers).'
    ],
    more: ['Build a chiral molecule and its mirror image.', 'Build ethanol and dimethyl ether (same formula, different groups).']
  }
});

T({
  id: 'inorganic', s: 'chem', t: 'Inorganic Chemistry', i: '💎',
  d: 'Periodic trends, transition metals, coordination compounds and bonding theories.',
  L: [
    ['Periodic trends: size, ionization energy, electronegativity', 'Ionic and covalent compounds', 'Oxidation states'],
    ['s-block and p-block elements', 'Acid-base concepts in inorganic chemistry', 'Redox reactions'],
    ['d-block and transition metals', 'Coordination compounds and ligands', 'Crystal field theory'],
    ['Molecular orbital theory', 'Organometallic chemistry', 'Bioinorganic and solid-state chemistry', 'Group theory and symmetry']
  ],
  Q: [
    ['Electronegativity generally ... across a period from left to right.', ['decreases', 'increases', 'stays constant', 'becomes zero'], 1, 'Nuclear charge increases, so atoms attract bonding electrons more strongly.'],
    ['What is the oxidation state of Mn in KMnO₄?', ['+2', '+4', '+6', '+7'], 3, 'K is +1 and four O are −8, so Mn must be +7.'],
    ['Which of these is a ligand?', ['Na⁺', 'NH₃', 'K⁺', 'Mg²⁺'], 1, 'Ligands donate lone pairs to a metal centre. NH₃ is a classic example.'],
    ['The noble gases are in group...', ['1', '17', '18', '2'], 2, 'Group 18 has full outer shells.']
  ],
  E: [
    ['Find the oxidation state of Cr in K₂Cr₂O₇.', 'K is +1 and O is −2.', '+6'],
    ['Explain why atomic radius decreases across a period.', 'Think about nuclear charge.', 'Nuclear charge increases while electrons enter the same shell, so the outer electrons are pulled closer.'],
    ['How many unpaired electrons does high-spin Fe³⁺ have?', 'Fe³⁺ is d⁵.', '5']
  ],
  P: {
    t: 'Periodic Trends Data Project',
    d: 'Gather real data for the elements and graph the trends yourself.',
    steps: [
      'Download a periodic table dataset (CSV) from a public source such as the Wikipedia "Periodic table" data tables.',
      'In a spreadsheet keep columns: atomic number, symbol, atomic radius, ionization energy, electronegativity.',
      'Plot ionization energy against atomic number for the first 36 elements.',
      'Mark where noble gases and alkali metals appear. What pattern do you see?',
      'Plot electronegativity down Group 17. Describe the trend.',
      'Write a one-page report that explains each trend using nuclear charge and shielding.'
    ],
    more: ['Watch flame-test videos and match colours to metals.', 'Predict the properties of an element that is not yet well known.']
  }
});

T({
  id: 'physical', s: 'chem', t: 'Physical Chemistry', i: '📉',
  d: 'Thermodynamics, kinetics, equilibrium and quantum chemistry.',
  L: [
    ['Thermodynamics review: enthalpy and heat', 'Gas laws and kinetic theory', 'Reaction rates'],
    ['Entropy, Gibbs free energy and spontaneity', 'Equilibrium constants (K)', 'Rate laws and the Arrhenius equation'],
    ['Electrochemistry: the Nernst equation', 'Phase diagrams and colligative properties', 'Introductory quantum chemistry'],
    ['Statistical thermodynamics', 'Spectroscopy (UV-Vis, IR) and molecular energy levels', 'Computational chemistry']
  ],
  Q: [
    ['Gibbs free energy is given by ΔG =', ['ΔH − TΔS', 'ΔH + TΔS', 'ΔS − TΔH', 'TΔH − ΔS'], 0, 'ΔG = ΔH − TΔS.'],
    ['A reaction is spontaneous when ΔG is...', ['positive', 'negative', 'always zero', 'infinite'], 1, 'A negative ΔG means the process can proceed on its own.'],
    ['Raising the temperature usually ... the reaction rate.', ['decreases', 'increases', 'does not change', 'stops'], 1, 'More molecules have enough energy to overcome the activation barrier.'],
    ['Adding a catalyst changes...', ['the equilibrium constant', 'the activation energy', 'ΔG of the reaction', 'the products formed'], 1, 'Catalysts lower the activation energy and speed up both directions.']
  ],
  E: [
    ['ΔH = −50 kJ/mol and ΔS = −100 J/mol·K at 298 K. Is the reaction spontaneous?', 'Convert ΔS to kJ first.', 'ΔG = −50 − 298(−0.1) = −20.2 kJ/mol, so yes it is spontaneous.'],
    ['A reaction has rate = k[A]². If [A] doubles, how does the rate change?', 'Square the factor.', '4 times faster'],
    ['The half-life of a first-order reaction is 10 min. What fraction remains after 30 min?', 'That is three half-lives.', '1/8']
  ],
  P: {
    t: 'Arrhenius Rate Calculator',
    d: 'Compute how reaction rates grow with temperature using the Arrhenius equation.',
    lang: 'python',
    code: String.raw`import math

R = 8.314       # J/(mol K)
A = 1e13        # pre-exponential factor (1/s)
Ea = 75000      # activation energy (J/mol)

for T in (280, 300, 320, 340, 360):
    k = A * math.exp(-Ea / (R * T))
    print(f"T={T} K  k={k:.3e} 1/s")
`,
    steps: [
      'Run the starter code. Notice how fast k grows with temperature.',
      'Compute the ratio k(310 K) / k(300 K). This is the famous "rate doubles every 10°C" idea.',
      'Change Ea to 50000 J/mol and compare. What does a lower barrier do?',
      'Calculate Ea from two measured rate constants using the two-point Arrhenius equation.',
      'Plot ln(k) against 1/T and confirm that it is a straight line.'
    ],
    more: ['Add a catalyst by lowering Ea and compute the speed-up at 300 K.', 'Fit Ea from real experimental data.']
  }
});

/* ============================ BIOLOGY ============================ */

T({
  id: 'cell', s: 'bio', t: 'Cell Biology', i: '🔬',
  d: 'The structure, energy and life cycle of cells.',
  L: [
    ['Prokaryotic vs eukaryotic cells', 'Organelles and their functions', 'The cell membrane and transport'],
    ['Cellular respiration and ATP', 'Photosynthesis', 'Enzymes'],
    ['The cell cycle, mitosis and meiosis', 'Cell signalling', 'The cytoskeleton and cell movement'],
    ['Apoptosis and cancer biology', 'Stem cells', 'Microscopy and lab techniques']
  ],
  Q: [
    ['Which organelle is the "powerhouse" of the cell?', ['Nucleus', 'Mitochondrion', 'Ribosome', 'Golgi apparatus'], 1, 'Mitochondria produce most of the cell\'s ATP.'],
    ['Which type of cell has NO membrane-bound nucleus?', ['Plant cell', 'Animal cell', 'Bacterial cell', 'Fungal cell'], 2, 'Bacteria are prokaryotes.'],
    ['Photosynthesis takes place in the...', ['mitochondria', 'chloroplasts', 'lysosomes', 'nucleus'], 1, 'Chloroplasts contain chlorophyll.'],
    ['Meiosis produces...', ['2 identical diploid cells', '4 genetically different haploid cells', '1 cell', '2 identical haploid cells'], 1, 'Meiosis makes four unique gametes through crossing over and independent assortment.']
  ],
  E: [
    ['Write the overall equation for cellular respiration.', 'Glucose and oxygen go in.', 'C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ATP'],
    ['Explain what happens to a red blood cell in pure water.', 'Water moves toward the higher solute concentration.', 'Water enters by osmosis, so the cell swells and can burst (lysis).'],
    ['List the stages of mitosis in order.', 'PMAT.', 'Prophase, metaphase, anaphase, telophase']
  ],
  P: {
    t: 'Observe Onion Cells Under a Microscope',
    d: 'Prepare a slide, look at real plant cells and draw what you see. No microscope? Use a free virtual lab.',
    steps: [
      'Peel a very thin layer from the inside of an onion and place it flat on a glass slide.',
      'Add one drop of iodine or diluted food colouring, then gently lower a cover slip.',
      'Look at it under low power, then high power. Find the cell walls and nuclei.',
      'Draw three cells and label the cell wall, cytoplasm and nucleus.',
      'Estimate the cell length using the field of view and write your estimate.',
      'If you have no microscope, search for a virtual microscope lab and repeat the observations.'
    ],
    more: ['Compare with cheek cells (animal) and note the differences.', 'Find stages of mitosis in a prepared root-tip slide.']
  }
});

T({
  id: 'genetics', s: 'bio', t: 'Genetics', i: '🧬',
  d: 'Inheritance, DNA, gene expression and modern genetic tools.',
  L: [
    ['DNA, genes and chromosomes', 'Mendel\'s laws', 'Punnett squares'],
    ['Dominant, recessive and co-dominant inheritance', 'Sex-linked traits and pedigrees', 'DNA replication'],
    ['Transcription and translation', 'Mutations', 'Gene regulation (the lac operon)'],
    ['Population genetics and Hardy-Weinberg', 'Biotechnology: PCR and CRISPR', 'Genomics and bioinformatics']
  ],
  Q: [
    ['A cross of Aa × Aa gives what genotype ratio?', ['1:1', '1:2:1', '3:1', 'all Aa'], 1, '1 AA : 2 Aa : 1 aa.'],
    ['mRNA is made during...', ['translation', 'transcription', 'replication', 'mitosis'], 1, 'Transcription copies DNA into mRNA.'],
    ['Ribosomes read mRNA in codons of how many bases?', ['3', '2', '4', '1'], 0, 'Each codon is three bases and codes for one amino acid.'],
    ['CRISPR-Cas9 is mainly used for...', ['gene editing', 'digesting proteins', 'counting cells', 'photosynthesis'], 0, 'It cuts DNA at a chosen location so genes can be changed.']
  ],
  E: [
    ['In pea plants, tall (T) is dominant over short (t). Cross Tt × Tt. What fraction of offspring is short?', 'Draw a Punnett square.', '1/4 (genotype tt)'],
    ['DNA template strand: 3\'-TACGGT-5\'. Write the mRNA.', 'Complement each base and use U instead of T.', '5\'-AUGCCA-3\''],
    ['In a population, 16% show a recessive trait (q² = 0.16). Find q and p.', 'Hardy-Weinberg: q = √q².', 'q = 0.4 and p = 0.6']
  ],
  P: {
    t: 'Punnett Square Generator',
    d: 'Code a tool that predicts offspring genotypes for any single-gene cross.',
    lang: 'python',
    code: String.raw`from itertools import product

def punnett(parent1, parent2):
    results = {}
    for a, b in product(parent1, parent2):
        genotype = "".join(sorted(a + b))
        results[genotype] = results.get(genotype, 0) + 1
    return results

print(punnett("Aa", "Aa"))   # {'AA': 1, 'Aa': 2, 'aa': 1}
print(punnett("AA", "aa"))   # {'Aa': 4}
`,
    steps: [
      'Run the starter code and match the output to a hand-drawn Punnett square.',
      'Add a function that converts counts into percentages.',
      'Add a function that tells you the phenotype ratio if A is dominant.',
      'Extend it to two genes (dihybrid cross, for example AaBb × AaBb).',
      'Check that your dihybrid result gives the famous 9:3:3:1 ratio.'
    ],
    more: ['Simulate 1,000 random offspring and compare with the predicted ratios.', 'Model a sex-linked trait.']
  }
});

T({
  id: 'physio', s: 'bio', t: 'Human Anatomy and Physiology', i: '🫀',
  d: 'How the human body is built and how its systems work together.',
  L: [
    ['Body organisation: cells to organ systems', 'Homeostasis', 'The skeletal and muscular systems'],
    ['The circulatory system and the heart', 'The respiratory system', 'The digestive system'],
    ['The nervous system and neurons', 'The endocrine system and hormones', 'The immune system'],
    ['Renal physiology', 'Reproductive physiology', 'Clinical case reasoning']
  ],
  Q: [
    ['Which organ pumps blood around the body?', ['Lungs', 'Heart', 'Liver', 'Kidney'], 1, 'The heart is a muscular pump.'],
    ['Gas exchange in the lungs happens in the...', ['bronchi', 'alveoli', 'trachea', 'larynx'], 1, 'Alveoli are tiny air sacs surrounded by capillaries.'],
    ['Insulin is produced by the...', ['liver', 'pancreas', 'thyroid', 'adrenal gland'], 1, 'Beta cells of the pancreas make insulin.'],
    ['Neurons communicate across a synapse using...', ['neurotransmitters', 'red blood cells', 'bile', 'antibodies'], 0, 'Chemical messengers cross the synaptic gap.']
  ],
  E: [
    ['Trace the path of blood from the right atrium back to the right atrium.', 'Heart, lungs, heart, body.', 'Right atrium → right ventricle → pulmonary artery → lungs → pulmonary veins → left atrium → left ventricle → aorta → body → vena cava → right atrium'],
    ['Explain negative feedback using body temperature.', 'Sensor, control centre, effector.', 'When body temperature rises, sweating and vasodilation cool the body. When it returns to normal, those responses stop.'],
    ['What is the role of the kidneys in homeostasis?', 'Think water, salts and waste.', 'They filter blood, remove waste and regulate water, ion levels and pH.']
  ],
  P: {
    t: 'Heart Rate and Exercise Experiment',
    d: 'Measure how your heart responds to exercise and recovery. A real physiology experiment you can do with a clock.',
    steps: [
      'Sit quietly for 5 minutes, then count your pulse for 30 seconds and double it (resting heart rate).',
      'Do 1 minute of jumping jacks and immediately measure your pulse again.',
      'Measure every minute afterwards until you return to your resting rate. Record the recovery time.',
      'Put your data in a table and plot heart rate against time.',
      'Repeat on another day after a short walk instead of vigorous exercise. Compare the curves.',
      'Explain the results using oxygen demand, the nervous system and homeostasis.'
    ],
    more: ['Compare results between a few friends and look for patterns.', 'Research how fitness affects resting heart rate.']
  }
});

T({
  id: 'eco', s: 'bio', t: 'Ecology and Evolution', i: '🌍',
  d: 'Ecosystems, populations, natural selection and biodiversity.',
  L: [
    ['Ecosystems, food chains and food webs', 'Biotic and abiotic factors', 'Energy flow and trophic levels'],
    ['Population growth models', 'Biogeochemical cycles (carbon and nitrogen)', 'Biodiversity and conservation'],
    ['Natural selection and adaptation', 'Speciation and phylogenetic trees', 'Evidence for evolution'],
    ['Population genetics and genetic drift', 'Behavioural ecology', 'Climate change and ecosystems', 'Evolutionary developmental biology']
  ],
  Q: [
    ['Primary producers in an ecosystem are...', ['herbivores', 'plants and algae', 'decomposers', 'carnivores'], 1, 'They make food from sunlight by photosynthesis.'],
    ['About what percentage of energy is passed between trophic levels?', ['90%', '50%', '10%', '1%'], 2, 'The 10% rule: most energy is lost as heat.'],
    ['Natural selection acts on...', ['acquired traits', 'heritable variation', 'needs', 'mutations that never occur'], 1, 'Individuals with helpful inherited traits leave more offspring.'],
    ['Logistic population growth levels off at the...', ['birth rate', 'carrying capacity', 'extinction point', 'doubling time'], 1, 'The environment can only support a limited population.']
  ],
  E: [
    ['If producers store 10,000 kJ, how much energy reaches secondary consumers (10% rule)?', 'There are two transfers.', '100 kJ'],
    ['Explain how antibiotic resistance evolves.', 'Variation, selection, inheritance.', 'Resistant bacteria survive treatment and reproduce, so resistance becomes common in the population.'],
    ['Name three human activities that reduce biodiversity.', 'Think habitat, pollution and climate.', 'Habitat destruction, overexploitation, pollution, invasive species and climate change']
  ],
  P: {
    t: 'Logistic Population Growth Model',
    d: 'Simulate a population growing toward its carrying capacity and see how the growth rate changes the curve.',
    lang: 'python',
    code: String.raw`r = 0.5      # growth rate
K = 1000     # carrying capacity
N = 10       # starting population

for year in range(0, 21):
    print(f"Year {year:>2}: population = {N:7.1f}")
    N = N + r * N * (1 - N / K)
`,
    steps: [
      'Run the starter code and watch the S-shaped curve.',
      'Change r to 0.2 and then 1.0. What happens to the speed and shape?',
      'Change K to 500. What is the final population?',
      'Add a "disaster" in year 10 that kills 60% of the population. Watch the recovery.',
      'Plot the result with matplotlib and describe the curve in two sentences.'
    ],
    more: ['Model two competing species.', 'Compare with real data for a species you choose.']
  }
});

T({
  id: 'molbio', s: 'bio', t: 'Molecular Biology and Biochemistry', i: '🧪',
  d: 'Proteins, enzymes, metabolism and the central dogma.',
  L: [
    ['Biomolecules: carbohydrates, lipids, proteins, nucleic acids', 'Water and pH in biology', 'Amino acids and protein structure'],
    ['Enzyme kinetics (Michaelis–Menten)', 'Metabolism: glycolysis and the Krebs cycle', 'Oxidative phosphorylation'],
    ['The central dogma: replication, transcription, translation', 'Control of gene expression', 'Recombinant DNA technology'],
    ['Signal transduction pathways', 'Protein folding and misfolding diseases', 'Genomics, proteomics and bioinformatics tools']
  ],
  Q: [
    ['Enzymes speed up reactions by...', ['raising the activation energy', 'lowering the activation energy', 'adding energy to the reaction', 'changing ΔG'], 1, 'They provide an easier path for the reaction.'],
    ['Glycolysis takes place in the...', ['mitochondrial matrix', 'cytoplasm', 'nucleus', 'chloroplast'], 1, 'It happens in the cytosol and does not need oxygen.'],
    ['Proteins are made of which monomers?', ['nucleotides', 'amino acids', 'fatty acids', 'monosaccharides'], 1, 'Amino acids join by peptide bonds.'],
    ['In Michaelis–Menten kinetics, Km is the substrate concentration at...', ['Vmax', 'half of Vmax', 'zero activity', 'twice Vmax'], 1, 'Km is the substrate level that gives half the maximum rate.']
  ],
  E: [
    ['How many ATP does glycolysis produce per glucose (net)?', 'Two are used and four are made.', '2 ATP (net)'],
    ['Why does a very high fever damage enzymes?', 'Think about protein structure.', 'Heat denatures proteins, changing the active-site shape so enzymes stop working.'],
    ['Name the three main steps of PCR.', 'Heat, cool, extend.', 'Denaturation, annealing and extension']
  ],
  P: {
    t: 'Michaelis–Menten Enzyme Calculator',
    d: 'Model how an enzyme\'s rate depends on how much substrate is present.',
    lang: 'python',
    code: String.raw`Vmax = 100   # maximum reaction rate
Km = 5       # substrate concentration at half Vmax

for S in (0.5, 1, 2, 5, 10, 20, 50, 100):
    v = Vmax * S / (Km + S)
    print(f"[S] = {S:>5}  rate = {v:6.2f}")
`,
    steps: [
      'Run the starter code and find the row where the rate is half of Vmax.',
      'Change Km to 20 (a weaker-binding enzyme) and compare the curve.',
      'Add a competitive inhibitor by replacing Km with Km * (1 + I / Ki) and test different I values.',
      'Plot rate against [S] with matplotlib and add a dashed line at Vmax.',
      'Make a Lineweaver–Burk plot (1/v against 1/[S]). It should be a straight line.'
    ],
    more: ['Fit the model to real data with scipy.optimize.curve_fit.', 'Model two enzymes in a pathway.']
  }
});
