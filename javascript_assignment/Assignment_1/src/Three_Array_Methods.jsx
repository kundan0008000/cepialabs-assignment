function ThreeArrayMethods() {
  // Three Array Methods: map, filter, and reduce are commonly used in React for rendering lists and transforming data.
  //  Map is used to create a new array by applying a function to each element of an existing array.
  // Filter is used to create a new array containing only the elements that meet a certain condition.
  // Reduce is used to accumulate values from an array into a single value based on a provided function.

  const topic = "Three Array Methods";
  const student = {
    name: "Alice",
    age: 20,
    isEnrolled: true
  };
  const students = ["Alice", "Bob", "Charlie"];

  return (
    <div className="card">
      <h1>{topic}</h1>
      <h2>Map</h2>
      <p className="muted">Use <code>.map()</code> to transform arrays into renderable lists. Always supply a stable <code>key</code> when possible.</p>
      <p className="muted">Example student object: {`Name: ${student.name}, Age: ${student.age}, Enrolled: ${student.isEnrolled}`}</p>
      <ul>
        {students.map((s, idx) => (
          <li key={`student-${idx}`}>{s}</li>
        ))}
      </ul>

      <h2>Filter</h2>
      <p className="muted">Use <code>.filter()</code> to derive a subset of items. This keeps rendering logic simple and declarative.</p>
      <ul>
        {students.filter((s) => s !== "Bob").map((s, idx) => (
          <li key={`filter-${idx}`}>{s}</li>
        ))}
      </ul>

      <h2>Reduce</h2>
      <p className="muted"><code>.reduce()</code> is useful for accumulating values or reshaping arrays into objects. Prefer clear reducer functions and avoid side effects.</p>
      <ul>
        {students.reduce((accumulator, s) => {
          if (!s.startsWith("C")) {
            return accumulator.concat(s);
          }
          return accumulator;
        }, []).map((s, idx) => (
          <li key={`reduce-${idx}`}>{s}</li>
        ))}
      </ul>
    </div>
  );
}

export default ThreeArrayMethods;