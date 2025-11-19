function Functions() {
  // Short explanation intended for mentor review:
  // 1) Plain JavaScript functions (camelCase) for general logic.
  // 2) React function components (PascalCase) for returning UI (JSX).
  // 3) Arrow functions for concise callbacks and lexical `this` where appropriate.

  const topic = "Functions";
  function javascriptFunction() {
    return "This is a simple JavaScript function.";
  }

  const ReactComponentExample = () => (
    <p>This is a simple React function component (JSX returned).</p>
  );

  const arrowFunction = () => {
    return "This is an arrow function.";
  };

  return (
    <div className="card">
      <h1>{topic}</h1>
      <p>I use distinct function styles depending on purpose: standalone logic functions, components for UI, and arrows for short callbacks.</p>
      <p className="muted">Quick examples (for review):</p>
      <p><strong>Utility:</strong> {javascriptFunction()}</p>
      <div>
        <strong>Component:</strong>
        <ReactComponentExample />
      </div>
      <p><strong>Callback:</strong> {arrowFunction()}</p>
      <p className="muted">Note: prefer clear naming and avoid using arrow functions as methods on prototypes to preserve predictable behavior.</p>
    </div>
  );
}

export default Functions;