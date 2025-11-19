function TemplateLiterals() {
  // Template literals allow for easier string interpolation and multi-line strings.
  // They use backticks (`) instead of single and double quotes and support embedding expressions with ${}.
  // This makes it easier to create complex strings without cumbersome concatenation.
  // For example, you can embed variables and even expressions directly within the string.

  const topic = "Template Literals";
  const x = "Template literals allow embedding expressions inside string literals using backticks (`) and ${}."
  let num = 5;

  function checkEvenOdd(num) {
    return num % 2 === 0;
  }

  return (
    <div className="card">
      <h1>{topic}</h1>
      <p>Mentor summary: template literals improve readability for concatenation and allow direct expression interpolation using <code>{'${...}'}</code>.</p>
      <p className="muted">{x}</p>
      <p>{`Example: ${num} is ${checkEvenOdd(num) ? 'even' : 'odd'}.`}</p>
      <pre className="muted" style={{ whiteSpace: 'pre-wrap', marginTop: 8 }}>
{`Multi-line strings are as simple as:
Line 1
Line 2
Line 3`}
      </pre>
    </div>
  );
}

export default TemplateLiterals;