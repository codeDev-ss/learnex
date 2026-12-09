// Mathematics topics
// L = 4 stages of concepts, Q = quiz [question, options, correctIndex, explanation]
// E = exercises [problem, hint, answer, isCode?], P = hands-on project

T({
  id: 'arithmetic', s: 'math', t: 'Arithmetic', i: '➕',
  d: 'Numbers, fractions, percentages and mental math: the foundation of everything.',
  L: [
    ['Place value and the number line', 'Addition and subtraction with carrying', 'Multiplication tables up to 12'],
    ['Long division and remainders', 'Fractions: add, subtract and simplify', 'Decimals and rounding'],
    ['Percentages and discounts', 'Ratios and proportions', 'Order of operations (BODMAS/PEMDAS)', 'Exponents and square roots'],
    ['Primes, factors, GCD and LCM', 'Mental math shortcuts', 'Multi-step word problems']
  ],
  Q: [
    ['What is 3/4 + 1/8?', ['4/12', '5/8', '7/8', '1/2'], 2, '3/4 = 6/8, so 6/8 + 1/8 = 7/8.'],
    ['Evaluate 6 + 4 × 3 − 2', ['16', '28', '10', '30'], 0, 'Multiply first: 4 × 3 = 12. Then 6 + 12 − 2 = 16.'],
    ['What is 15% of 240?', ['24', '30', '32', '36'], 3, '10% of 240 is 24 and 5% is 12, so 15% is 36.'],
    ['What is the greatest common divisor (GCD) of 18 and 24?', ['3', '6', '9', '12'], 1, '18 = 2·3² and 24 = 2³·3, so the GCD is 2·3 = 6.']
  ],
  E: [
    ['A shirt costs ₹800 and is 25% off. What is the sale price?', 'Find 25% of 800, then subtract it.', '₹600'],
    ['Simplify 18/24.', 'Divide top and bottom by their GCD.', '3/4'],
    ['Find the LCM of 4, 6 and 10.', 'List multiples or use prime factors.', '60']
  ],
  P: {
    t: 'Shopping Bill and Discount Tracker (Spreadsheet)',
    d: 'Use Google Sheets or Excel to build a bill calculator that applies discounts and tax, just like a real shop.',
    steps: [
      'Open a new Google Sheet and list 10 items with columns: Item, Price, Quantity.',
      'Add a Total column with a formula such as =B2*C2 and fill it down.',
      'Add a Discount % column and a Discounted Total column: =D2*(1-E2/100).',
      'Sum everything at the bottom with =SUM(F2:F11).',
      'Add 18% tax on the final total and show the final bill.',
      'Check three rows by hand to make sure your formulas are right.'
    ],
    more: ['Add a dropdown for payment method.', 'Make a chart showing which item costs the most.']
  }
});

T({
  id: 'algebra', s: 'math', t: 'Algebra', i: '𝑥',
  d: 'Variables, equations, functions, quadratics and logarithms.',
  L: [
    ['Variables, expressions and evaluating', 'Solving one-step and two-step equations', 'Negative numbers and the distributive property'],
    ['Graphing lines (slope-intercept form)', 'Systems of equations (substitution and elimination)', 'Inequalities and number lines'],
    ['Polynomials and factoring', 'Quadratic equations: factoring, formula, completing the square', 'Exponent rules and radicals'],
    ['Functions, domain and range', 'Exponential and logarithmic functions', 'Rational expressions and equations', 'Sequences and series']
  ],
  Q: [
    ['Solve 3x + 5 = 20.', ['x = 3', 'x = 5', 'x = 25/3', 'x = 15'], 1, 'Subtract 5: 3x = 15. Divide by 3: x = 5.'],
    ['Factor x² − 9.', ['(x − 3)²', '(x + 3)(x + 3)', '(x − 3)(x + 3)', '(x − 9)(x + 1)'], 2, 'Difference of squares: a² − b² = (a − b)(a + b).'],
    ['What are the roots of x² − 5x + 6 = 0?', ['2 and 3', '−2 and −3', '1 and 6', '−1 and 6'], 0, '(x − 2)(x − 3) = x² − 5x + 6, so x = 2 or 3.'],
    ['What is log₂(8)?', ['2', '3', '4', '8'], 1, '2³ = 8, so log₂(8) = 3.']
  ],
  E: [
    ['Solve the system: x + y = 10 and x − y = 4.', 'Add the two equations to eliminate y.', 'x = 7, y = 3'],
    ['Solve 2x² − 8 = 0.', 'Isolate x² first.', 'x = ±2'],
    ['Find the slope and y-intercept of 4x − 2y = 6.', 'Rewrite as y = mx + b.', 'Slope 2, y-intercept −3']
  ],
  P: {
    t: 'Compound Growth Model',
    d: 'Model how savings grow with the exponential formula A = P(1 + r)ᵗ and graph it.',
    steps: [
      'Pick a starting amount P (for example ₹10,000) and an interest rate r (for example 8% = 0.08).',
      'In a spreadsheet, put years 0 to 30 in column A.',
      'In column B use the formula =10000*(1+0.08)^A2 and fill it down.',
      'Make a line chart of column B against column A.',
      'Open desmos.com/calculator and type y = 10000(1.08)^x to see the same curve.',
      'Use logarithms to find when your money doubles: solve 2 = 1.08^t.'
    ],
    more: ['Compare 6%, 8% and 10% on one chart.', 'Add a yearly deposit and see how the curve changes.']
  }
});

T({
  id: 'geometry', s: 'math', t: 'Geometry', i: '📐',
  d: 'Shapes, angles, proofs, circles and 3D solids.',
  L: [
    ['Points, lines and angles', 'Triangles and the angle sum', 'Perimeter and area of basic shapes'],
    ['Congruence and similarity', 'The Pythagorean theorem', 'Circles: circumference, area and arcs'],
    ['Volume and surface area of 3D shapes', 'Coordinate geometry: distance and midpoint', 'Transformations: reflection, rotation, translation'],
    ['Formal proofs and theorems', 'Circle theorems', 'Constructions with compass and straightedge', 'Intro to non-Euclidean geometry']
  ],
  Q: [
    ['What is the sum of the interior angles of a triangle?', ['90°', '180°', '270°', '360°'], 1, 'The angles of any triangle always add up to 180°.'],
    ['A right triangle has legs 6 and 8. How long is the hypotenuse?', ['10', '12', '14', '9'], 0, '6² + 8² = 100 and √100 = 10.'],
    ['What is the area of a circle with radius r?', ['2πr', 'πr²', 'πd²', '2πr²'], 1, 'Area = πr².'],
    ['What is the volume of a sphere with radius r?', ['4πr²', '(4/3)πr³', '(2/3)πr³', 'πr³'], 1, 'Sphere volume = (4/3)πr³ (4πr² is its surface area).']
  ],
  E: [
    ['A 13 ft ladder leans on a wall with its base 5 ft from the wall. How high does it reach?', 'Use a² + b² = c².', '12 ft'],
    ['Find the distance between (1, 2) and (7, 10).', 'Distance formula: √((x₂−x₁)² + (y₂−y₁)²).', '10'],
    ['Find the volume of a cylinder with radius 3 and height 10.', 'V = πr²h.', '90π ≈ 282.7']
  ],
  P: {
    t: 'Design a Floor Plan to Scale',
    d: 'Measure a real room and draw an accurate scaled floor plan, then calculate areas and materials.',
    steps: [
      'Measure the length and width of your room with a tape measure.',
      'Choose a scale such as 1 cm on paper = 50 cm in real life.',
      'Draw the room and add doors and furniture as rectangles at scale.',
      'Calculate the floor area and the perimeter.',
      'Work out how many 60 cm × 60 cm tiles would cover the floor.',
      'Recreate the plan digitally in GeoGebra (geogebra.org) and compare.'
    ],
    more: ['Add a diagonal and verify it with the Pythagorean theorem.', 'Calculate the volume of air in the room.']
  }
});

T({
  id: 'trig', s: 'math', t: 'Trigonometry', i: '📈',
  d: 'Sine, cosine, tangent, the unit circle, identities and waves.',
  L: [
    ['Right-triangle ratios: sin, cos, tan', 'SOH-CAH-TOA', 'Degrees and radians'],
    ['The unit circle', 'Graphs of sine and cosine', 'Special angles (30°, 45°, 60°)'],
    ['Trig identities (Pythagorean, double angle)', 'Law of sines and law of cosines', 'Solving trig equations'],
    ['Inverse trig functions', 'Polar coordinates and complex numbers', 'Applications: waves and navigation']
  ],
  Q: [
    ['What is sin(30°)?', ['√3/2', '1/2', '1', '√2/2'], 1, 'In a 30-60-90 triangle, the side opposite 30° is half the hypotenuse.'],
    ['How many degrees is π radians?', ['90°', '180°', '270°', '360°'], 1, 'A half circle is π radians = 180°.'],
    ['sin²θ + cos²θ equals what?', ['0', 'tan²θ', '1', '2'], 2, 'This is the Pythagorean identity.'],
    ['In a right triangle, tan θ equals what?', ['adjacent / hypotenuse', 'opposite / hypotenuse', 'hypotenuse / opposite', 'opposite / adjacent'], 3, 'TOA: Tangent = Opposite / Adjacent.']
  ],
  E: [
    ['A 20 m tree casts a 20 m shadow. What is the sun\'s angle of elevation?', 'tan θ = opposite / adjacent.', '45°'],
    ['Convert 150° to radians.', 'Multiply by π/180.', '5π/6'],
    ['Prove sin(2θ) = 2 sin θ cos θ.', 'Start with sin(θ + θ) and use the sum formula.', 'sin(θ + θ) = sin θ cos θ + cos θ sin θ = 2 sin θ cos θ']
  ],
  P: {
    t: 'Measure the Height of a Building',
    d: 'Use a homemade clinometer and trigonometry to measure something too tall to measure directly.',
    steps: [
      'Make a clinometer: tape a straw along the flat edge of a protractor and hang a weighted string from its centre.',
      'Stand 20 m from the base of a building or tree and measure that distance.',
      'Sight the top through the straw and read the angle from the string.',
      'Use height = distance × tan(angle) and add your eye height.',
      'Repeat from 30 m and 40 m and compare your three answers.',
      'Compute the average and the percentage error between measurements.'
    ],
    more: ['Check your result against a known height (for example a lamp post).', 'Do the same using the law of sines from two positions.']
  }
});

T({
  id: 'calc1', s: 'math', t: 'Calculus I (Differential Calculus)', i: '∂',
  d: 'Limits, derivatives, related rates and optimization.',
  L: [
    ['Limits: intuition and notation', 'One-sided limits and continuity', 'Average vs instantaneous rate of change'],
    ['The definition of the derivative', 'Power, product and quotient rules', 'The chain rule'],
    ['Derivatives of trig, exponential and log functions', 'Implicit differentiation', 'Related rates', 'Optimization problems'],
    ['The Mean Value Theorem', 'L\'Hôpital\'s rule', 'Curve sketching with first and second derivatives', 'Linear approximation']
  ],
  Q: [
    ['What is d/dx of x³?', ['x²', '3x²', '3x³', 'x⁴/4'], 1, 'Power rule: d/dx xⁿ = n·xⁿ⁻¹.'],
    ['What is d/dx of sin x?', ['−cos x', 'cos x', '−sin x', 'tan x'], 1, 'The derivative of sine is cosine.'],
    ['What is the limit of sin(x)/x as x → 0?', ['0', '∞', '1', 'does not exist'], 2, 'This classic limit equals 1.'],
    ['If f\'(x) = 0 and f\'\'(x) > 0 at a point, that point is a...', ['local maximum', 'local minimum', 'inflection point', 'discontinuity'], 1, 'Zero slope with upward curvature (f\'\' > 0) is a local minimum.']
  ],
  E: [
    ['Differentiate f(x) = x² · eˣ.', 'Use the product rule.', 'eˣ(x² + 2x)'],
    ['A rectangle has perimeter 40. Which dimensions give the maximum area?', 'Write the area as a function of one side and set A\' = 0.', '10 × 10 (a square), area 100'],
    ['Find the limit as x → 2 of (x² − 4)/(x − 2).', 'Factor the numerator.', '4']
  ],
  P: {
    t: 'Design the Cheapest Soda Can',
    d: 'Use derivatives to find the can shape that uses the least metal for a 330 ml volume.',
    steps: [
      'Write the volume: V = πr²h = 330 cm³, so h = 330 / (πr²).',
      'Write the surface area: S = 2πr² + 2πrh, then substitute h to get S in terms of r only.',
      'Differentiate S with respect to r and set the derivative to 0.',
      'Solve for r (you should get about 3.74 cm) and find h.',
      'Check with the second derivative that this is a minimum.',
      'Compare with a real can: measure its radius and height and see how close it is.'
    ],
    more: ['Why do real cans differ from the optimum? Research manufacturing costs.', 'Try the same problem for a 1 litre box with a square base.']
  }
});

T({
  id: 'calc2', s: 'math', t: 'Calculus II (Integral Calculus and Series)', i: '∫',
  d: 'Integration techniques, volumes, sequences, series and Taylor series.',
  L: [
    ['Antiderivatives', 'Riemann sums: area under a curve', 'The Fundamental Theorem of Calculus'],
    ['Definite and indefinite integrals', 'Substitution (u-sub)', 'Area between curves'],
    ['Integration by parts', 'Trig integrals and trig substitution', 'Partial fractions', 'Volumes of revolution'],
    ['Improper integrals', 'Sequences and series, convergence tests', 'Taylor and Maclaurin series', 'Parametric and polar integrals']
  ],
  Q: [
    ['What is ∫ 2x dx?', ['x² + C', '2x² + C', 'x + C', '2 + C'], 0, 'The antiderivative of 2x is x².'],
    ['What is ∫ eˣ dx?', ['eˣ⁺¹', 'x·eˣ + C', 'eˣ + C', 'ln x + C'], 2, 'eˣ is its own derivative and antiderivative.'],
    ['The series 1 + 1/2 + 1/4 + 1/8 + … converges to what?', ['1', '3/2', '2', '∞'], 2, 'Geometric series: a/(1 − r) = 1/(1 − 1/2) = 2.'],
    ['How does the Maclaurin series of eˣ begin?', ['1 + x + x²/2! + …', '1 + x + x² + …', 'x + x²/2 + …', '1 − x + x²/2 − …'], 0, 'eˣ = Σ xⁿ/n! = 1 + x + x²/2! + x³/3! + …']
  ],
  E: [
    ['Evaluate ∫₀¹ x·eˣ dx.', 'Integration by parts with u = x.', '1'],
    ['Find the area between y = x and y = x² from x = 0 to x = 1.', 'Subtract the lower curve from the upper curve and integrate.', '1/6'],
    ['Does Σ 1/n² (n from 1 to ∞) converge?', 'Compare with a p-series.', 'Yes (p = 2 > 1). It equals π²/6.']
  ],
  P: {
    t: 'Numerical Integration in Python',
    d: 'Write the trapezoid rule yourself and watch it approach the exact answer as you add more slices.',
    lang: 'python',
    code: String.raw`import math

def trapezoid(f, a, b, n):
    h = (b - a) / n
    total = 0.5 * (f(a) + f(b))
    for i in range(1, n):
        total += f(a + i * h)
    return total * h

# Exact value of the integral of sin(x) from 0 to pi is 2
for n in (4, 16, 64, 256):
    approx = trapezoid(math.sin, 0, math.pi, n)
    print(f"n={n:>3}  approx={approx:.6f}  error={abs(2 - approx):.2e}")
`,
    steps: [
      'Install Python from python.org (or use an online editor, links below).',
      'Copy the starter code into a file called integrate.py and run it.',
      'Read the output: the error should shrink as n grows. Why?',
      'Change the function to x**2 and the interval to 0 to 3. The exact answer is 9.',
      'Write a second function that uses the midpoint rule and compare errors.',
      'Compare both methods with the exact integral for e^x from 0 to 1.'
    ],
    more: ['Plot the error against n using matplotlib on a log-log graph.', 'Implement Simpson\'s rule and compare.']
  }
});

T({
  id: 'advcalc', s: 'math', t: 'Advanced Calculus (Multivariable and Vector)', i: '∇',
  d: 'Vectors, partial derivatives, multiple integrals and the big integral theorems.',
  L: [
    ['Vectors in 2D and 3D: dot and cross product', 'Lines and planes in space', 'Functions of several variables'],
    ['Partial derivatives', 'Gradient and directional derivatives', 'Tangent planes and linear approximation'],
    ['Multiple integrals (double and triple)', 'Change of variables: polar, cylindrical, spherical', 'Optimization and Lagrange multipliers'],
    ['Line and surface integrals', 'Green\'s, Stokes\' and Divergence theorems', 'Real analysis basics: epsilon-delta proofs', 'Uniform convergence']
  ],
  Q: [
    ['What is the gradient of f(x, y) = x² + y² at the point (1, 2)?', ['(1, 2)', '(2, 4)', '(2, 2)', '(4, 2)'], 1, '∇f = (2x, 2y), which is (2, 4) at (1, 2).'],
    ['The cross product of two parallel vectors is...', ['their dot product', 'the zero vector', 'a unit vector', 'undefined'], 1, 'The magnitude is |a||b| sin θ, which is 0 when θ = 0.'],
    ['Which theorem relates a line integral around a closed curve to a double integral?', ['Green\'s theorem', 'Rolle\'s theorem', 'Bayes\' theorem', 'Fermat\'s theorem'], 0, 'Green\'s theorem links circulation around a boundary to a double integral of curl.'],
    ['In polar coordinates, the area element dA equals...', ['dr dθ', 'r dr dθ', 'r² dr dθ', 'dr / dθ'], 1, 'The extra factor r is the Jacobian of the polar change of variables.']
  ],
  E: [
    ['Find ∂f/∂x and ∂f/∂y for f = x²y + sin(xy).', 'Treat the other variable as a constant.', 'fₓ = 2xy + y·cos(xy), f_y = x² + x·cos(xy)'],
    ['Compute the double integral of (x² + y²) over the unit disk.', 'Switch to polar coordinates.', 'π/2'],
    ['Maximize xy subject to x + y = 10 using Lagrange multipliers.', '∇f = λ∇g.', 'x = y = 5, maximum value 25']
  ],
  P: {
    t: 'Visualise Gradients with Python',
    d: 'Draw a contour map and gradient arrows for a surface so you can see what the gradient really means.',
    lang: 'python',
    code: String.raw`# pip install numpy matplotlib
import numpy as np
import matplotlib.pyplot as plt

x = np.linspace(-3, 3, 25)
y = np.linspace(-3, 3, 25)
X, Y = np.meshgrid(x, y)
Z = X**2 + 2 * Y**2          # a bowl-shaped surface

# gradient of Z: (dZ/dx, dZ/dy) = (2x, 4y)
U, V = 2 * X, 4 * Y

plt.contour(X, Y, Z, levels=15)
plt.quiver(X, Y, U, V, color="red")
plt.title("Contours and gradient arrows of f(x, y) = x^2 + 2y^2")
plt.axis("equal")
plt.show()
`,
    steps: [
      'Install the libraries with: pip install numpy matplotlib',
      'Run the starter code and look at how the arrows relate to the contour lines.',
      'Observe: the arrows point uphill and are perpendicular to the contours. Why?',
      'Change Z to X**2 - Y**2 (a saddle). Update U and V to match its gradient.',
      'Add a point and draw a tiny walk that follows the negative gradient (gradient descent).',
      'Write 3 sentences explaining what you learned.'
    ],
    more: ['Animate gradient descent on the bowl.', 'Use a Lagrange multiplier problem and plot the constraint.']
  }
});

T({
  id: 'linalg', s: 'math', t: 'Linear Algebra', i: '▦',
  d: 'Vectors, matrices, eigenvalues and the math behind machine learning.',
  L: [
    ['Vectors and linear combinations', 'Matrices and matrix multiplication', 'Solving systems with Gaussian elimination'],
    ['Matrix inverse and determinant', 'Vector spaces, span and linear independence', 'Rank and null space'],
    ['Eigenvalues and eigenvectors', 'Diagonalization', 'Orthogonality and projections'],
    ['Singular value decomposition (SVD)', 'Least squares', 'Linear transformations in machine learning and graphics']
  ],
  Q: [
    ['What is the determinant of [[1, 2], [3, 4]]?', ['−2', '2', '10', '−10'], 0, 'ad − bc = 1·4 − 2·3 = −2.'],
    ['A matrix A with eigenvalue λ and eigenvector v satisfies...', ['Av = v/λ', 'Av = λv', 'A + v = λ', 'vA = 0'], 1, 'By definition, A v = λ v.'],
    ['What size is the product of a 2×3 matrix and a 3×4 matrix?', ['2×4', '3×3', '4×2', '2×3'], 0, 'The inner sizes (3) match and the outer sizes (2 and 4) remain.'],
    ['Vectors are linearly dependent if...', ['they are perpendicular', 'one is a combination of the others', 'they have equal length', 'their dot product is 1'], 1, 'Dependence means at least one vector is redundant.']
  ],
  E: [
    ['Find the eigenvalues of [[2, 0], [0, 3]].', 'It is a diagonal matrix.', '2 and 3'],
    ['Solve x + 2y = 5 and 3x − y = 1.', 'Use elimination.', 'x = 1, y = 2'],
    ['Compute A·B for A = [[1, 2], [3, 4]] and B = [[0, 1], [1, 0]].', 'Row times column.', '[[2, 1], [4, 3]]']
  ],
  P: {
    t: 'Compress an Image with SVD',
    d: 'Use singular value decomposition to keep only the most important parts of a matrix, the idea behind many compression and recommendation systems.',
    lang: 'python',
    code: String.raw`# pip install numpy
import numpy as np

# make a pretend 200x200 "image" with a pattern plus some noise
x = np.linspace(0, 4 * np.pi, 200)
img = np.outer(np.sin(x), np.cos(x)) + 0.1 * np.random.randn(200, 200)

U, S, Vt = np.linalg.svd(img)

for k in (1, 5, 20, 50):
    approx = (U[:, :k] * S[:k]) @ Vt[:k, :]
    err = np.linalg.norm(img - approx) / np.linalg.norm(img)
    print(f"k={k:>2}  relative error = {err:.3f}")
`,
    steps: [
      'Install numpy with: pip install numpy',
      'Run the starter code. Watch the error drop as k grows.',
      'Explain why k = 1 already captures most of the pattern.',
      'Replace the fake image with a real grayscale image using matplotlib.image.imread.',
      'Display the original and the k = 10 reconstruction side by side.',
      'Compute how much storage you save: k·(200 + 200 + 1) numbers instead of 200·200.'
    ],
    more: ['Try a colour image by compressing each colour channel.', 'Build a tiny movie recommender with a user-by-movie matrix.']
  }
});

T({
  id: 'diffeq', s: 'math', t: 'Differential Equations', i: '〰️',
  d: 'Model change: growth, cooling, springs and circuits.',
  L: [
    ['What is an ODE? Order and linearity', 'Direction fields', 'Separable equations'],
    ['First-order linear equations (integrating factor)', 'Exact equations', 'Modeling: growth, decay and mixing'],
    ['Second-order linear equations with constant coefficients', 'Undetermined coefficients', 'Springs, circuits and oscillations'],
    ['Laplace transforms', 'Systems of ODEs', 'Numerical methods (Euler, Runge-Kutta)']
  ],
  Q: [
    ['The solution of dy/dx = y with y(0) = 1 is...', ['y = x + 1', 'y = eˣ', 'y = e⁻ˣ', 'y = x²'], 1, 'The derivative of eˣ is eˣ, and e⁰ = 1.'],
    ['What is the order of y\'\' + 3y\' + 2y = 0?', ['1', '2', '3', '0'], 1, 'The highest derivative is y\'\', so it is second order.'],
    ['What is the characteristic equation of y\'\' − 5y\' + 6y = 0?', ['r² + 5r + 6 = 0', 'r² − 5r + 6 = 0', 'r − 5 = 0', 'r² − 6 = 0'], 1, 'Replace y\'\' with r², y\' with r and y with 1.'],
    ['Euler\'s method approximates a solution by...', ['exact integration', 'following tangent-line steps', 'Laplace transforms', 'matrix inverses'], 1, 'It repeatedly moves a small step along the current slope.']
  ],
  E: [
    ['Solve dy/dx = 3y with y(0) = 2.', 'Separate variables.', 'y = 2e^(3x)'],
    ['Solve y\'\' − 5y\' + 6y = 0.', 'Factor r² − 5r + 6.', 'y = C₁e^(2x) + C₂e^(3x)'],
    ['Coffee at 90°C sits in a 20°C room and cools with k = 0.1 per minute. Find its temperature after 10 minutes.', 'Newton\'s law: dT/dt = −k(T − 20).', 'T(t) = 20 + 70e^(−0.1t), so T(10) ≈ 45.8°C']
  ],
  P: {
    t: 'Solve an ODE with Euler\'s Method in Python',
    d: 'Code a numerical solver and compare it to the exact answer.',
    lang: 'python',
    code: String.raw`import math

def euler(f, x0, y0, h, steps):
    x, y = x0, y0
    for _ in range(steps):
        y += h * f(x, y)
        x += h
    return y

# dy/dx = y with y(0) = 1.  Exact answer at x = 1 is e.
f = lambda x, y: y
for h in (0.5, 0.1, 0.01):
    steps = int(1 / h)
    approx = euler(f, 0, 1, h, steps)
    print(f"h={h}: approx={approx:.5f}, exact={math.e:.5f}")
`,
    steps: [
      'Run the starter code and watch the approximation improve as h shrinks.',
      'Change f to model cooling: f = lambda t, T: -0.1 * (T - 20) with y0 = 90.',
      'Compare your result at t = 10 with the exact answer 20 + 70e^(−1).',
      'Store every (x, y) pair in a list and plot the curve with matplotlib.',
      'Implement the improved (midpoint) Euler method and compare errors.'
    ],
    more: ['Simulate a spring-mass system (second-order ODE as two first-order ODEs).', 'Model predator-prey (Lotka-Volterra).']
  }
});

T({
  id: 'stats', s: 'math', t: 'Probability and Statistics', i: '📊',
  d: 'Averages, probability, distributions, hypothesis tests and regression.',
  L: [
    ['Mean, median and mode', 'Range, variance and standard deviation', 'Reading charts and distributions'],
    ['Basic probability and counting', 'Conditional probability and Bayes\' theorem', 'Random variables and expected value'],
    ['The normal distribution and z-scores', 'Binomial and Poisson distributions', 'The Central Limit Theorem'],
    ['Confidence intervals', 'Hypothesis testing and p-values', 'Regression and correlation', 'Intro to Bayesian thinking']
  ],
  Q: [
    ['What is the probability of rolling a 6 on a fair die?', ['1/3', '1/6', '1/2', '6'], 1, 'One favourable outcome out of six equally likely outcomes.'],
    ['About what percentage of normally distributed data lies within 1 standard deviation of the mean?', ['50%', '68%', '95%', '99.7%'], 1, 'The 68-95-99.7 rule.'],
    ['What is the median of 3, 7, 9, 15, 21?', ['7', '9', '11', '15'], 1, 'The middle value of five sorted numbers is the third one: 9.'],
    ['A small p-value (for example below 0.05) suggests...', ['the null hypothesis is proven true', 'the data would be unlikely if the null hypothesis were true', 'the sample is too small', 'there is no effect'], 1, 'The p-value is the probability of data this extreme if the null is true.']
  ],
  E: [
    ['Two fair coins are tossed. What is P(at least one head)?', 'Use the complement: 1 − P(no heads).', '3/4'],
    ['Data: 4, 8, 6, 5, 3. Find the mean and sample standard deviation.', 'Mean first, then the squared deviations divided by (n − 1).', 'Mean 5.2, s ≈ 1.92'],
    ['A test is 95% accurate (sensitivity and specificity) for a disease that affects 1% of people. If you test positive, what is the chance you really have it?', 'Use Bayes\' theorem.', 'About 16%']
  ],
  P: {
    t: 'Simulate the Central Limit Theorem',
    d: 'Roll dice thousands of times by computer and watch sample averages form a bell curve.',
    lang: 'python',
    code: String.raw`import random
import statistics

def sample_mean(n):
    return statistics.mean(random.randint(1, 6) for _ in range(n))

for n in (1, 5, 30, 100):
    means = [sample_mean(n) for _ in range(2000)]
    print(f"n={n:>3}  mean of means={statistics.mean(means):.3f}  spread={statistics.stdev(means):.3f}")
`,
    steps: [
      'Run the starter code. The spread should shrink roughly like 1.71 / √n.',
      'Verify this: for n = 100, compute 1.71 / 10 and compare with the output.',
      'Install matplotlib and plot a histogram of means for n = 30.',
      'Replace the die with a very skewed distribution (for example random.expovariate(1)).',
      'Check that the sample means still look bell shaped.',
      'Write a short paragraph explaining the Central Limit Theorem in your own words.'
    ],
    more: ['Run a simple A/B test simulation and compute a p-value.', 'Fit a line to real data with numpy.polyfit.']
  }
});

T({
  id: 'discrete', s: 'math', t: 'Discrete Mathematics', i: '🔗',
  d: 'Logic, proofs, counting, graphs and number theory. The math of computer science.',
  L: [
    ['Sets and set operations', 'Logic: AND, OR, NOT, implication', 'Truth tables'],
    ['Proof techniques: direct, contradiction, induction', 'Functions and relations', 'Counting: permutations and combinations'],
    ['Graph theory basics', 'Trees and traversals', 'Recurrence relations', 'Modular arithmetic'],
    ['Number theory and cryptography (RSA basics)', 'Boolean algebra and circuits', 'Combinatorics: pigeonhole and inclusion-exclusion', 'Algorithms and complexity']
  ],
  Q: [
    ['In how many ways can 4 different books be arranged on a shelf?', ['12', '16', '24', '8'], 2, '4! = 4 × 3 × 2 × 1 = 24.'],
    ['What is C(5, 2)?', ['5', '10', '20', '25'], 1, '5! / (2! · 3!) = 10.'],
    ['The statement p → q is false only when...', ['p is false and q is true', 'p is true and q is false', 'both are true', 'both are false'], 1, 'An implication fails only when the premise is true and the conclusion false.'],
    ['A tree with n vertices has how many edges?', ['n', 'n + 1', 'n − 1', '2n'], 2, 'Every tree on n vertices has exactly n − 1 edges.']
  ],
  E: [
    ['How many 3-letter passwords can be made from the letters A–Z with no repeats?', '26 × 25 × 24.', '15,600'],
    ['Prove by induction: 1 + 2 + … + n = n(n + 1)/2.', 'Check n = 1, then assume it for k and show it for k + 1.', 'Base: 1 = 1·2/2. Step: k(k + 1)/2 + (k + 1) = (k + 1)(k + 2)/2.'],
    ['What is 3²⁰ mod 7?', 'By Fermat, 3⁶ ≡ 1 (mod 7).', '2']
  ],
  P: {
    t: 'Friend-Network Explorer (Graph Search)',
    d: 'Model a social network as a graph and find the shortest chain of friends between two people.',
    lang: 'python',
    code: String.raw`from collections import deque

friends = {
    "Asha":  ["Ravi", "Meena"],
    "Ravi":  ["Asha", "Kiran"],
    "Meena": ["Asha", "Kiran"],
    "Kiran": ["Ravi", "Meena", "Zoya"],
    "Zoya":  ["Kiran"],
}

def shortest_path(start, goal):
    queue = deque([[start]])
    seen = {start}
    while queue:
        path = queue.popleft()
        if path[-1] == goal:
            return path
        for nxt in friends[path[-1]]:
            if nxt not in seen:
                seen.add(nxt)
                queue.append(path + [nxt])
    return None

print(shortest_path("Asha", "Zoya"))
`,
    steps: [
      'Run the starter code. It should print the chain Asha → Ravi → Kiran → Zoya.',
      'Add 5 more people and friendships to the dictionary.',
      'Write a function that counts how many friends each person has (their degree).',
      'Write a function that checks whether the whole network is connected.',
      'Find the person with the most friends and print them.'
    ],
    more: ['Draw the graph with networkx.', 'Find all people within 2 steps of Asha ("friends of friends").']
  }
});
