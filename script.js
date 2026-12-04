function run() {
  let a = Number(document.getElementById("a").value);
  let b = Number(document.getElementById("b").value);

  // 1. Arithmetic
  let x = a;
  x++;

  // 2. Assignment
  let n = a;
  n += b;
  n *= 2;

  // 3. Conditional
  let age = a >= 18 ? "Adult" : "Minor";

  // 4. Code Challenge (a = marks, b = bonus)
  let marks = a;
  marks += b;                                // Assignment
  let percentage = (marks / 100) * 100;      // Arithmetic
  let isPass = percentage >= 40;             // Comparison
  let status = isPass ? "Pass" : "Fail";     // Conditional

  document.getElementById("out").textContent =
`--- ARITHMETIC ---
${a} + ${b} = ${a + b}
${a} - ${b} = ${a - b}
${a} * ${b} = ${a * b}
${a} / ${b} = ${a / b}
${a} % ${b} = ${a % b}
${a} ** ${b} = ${a ** b}
x = ${a}; x++  =>  ${x}

--- ASSIGNMENT ---
n = ${a}; n += ${b}; n *= 2  =>  ${n}

--- COMPARISONS ---
a == b   : ${a == b}
a === b  : ${a === b}
a != b   : ${a != b}
a !== b  : ${a !== b}
a > b    : ${a > b}
a < b    : ${a < b}
a >= b   : ${a >= b}
a <= b   : ${a <= b}
a == "${a}"  : ${a == String(a)}
a === "${a}" : ${a === String(a)}

--- CONDITIONAL ---
Age ${a} => ${age}

--- CODE CHALLENGE ---
Marks: ${marks} | Percentage: ${percentage}% | ${status}`;
}