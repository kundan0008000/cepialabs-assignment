function Short_Conditionals_and_Ternary_Operator() {
  // Short Conditionals and Ternary Operators are useful for rendering content conditionally in React.
  // The ternary operator has the syntax: condition ? expressionIfTrue : expressionIfFalse
  // Short conditionals use the logical AND (&&) operator to render content if a condition is true.

  const topic = "Short Conditionals and Ternary Operators";
  const isLoggedIn = true;
  return (
    <div className="card">
      <h1>{topic}</h1>
      <p>Mentor note: I use ternary expressions when I need both branches to return values. For single-branch rendering, <code>&&</code> keeps the JSX concise.</p>
      {isLoggedIn ? <p>This example shows content rendered when the user is logged in.</p> : <p>The user is not authenticated in this example.</p>}
      <p className="muted">Trade-off: avoid overly complex expressions inside JSX — extract to a named variable when logic grows.</p>
    </div>
  );
}

export default Short_Conditionals_and_Ternary_Operator;