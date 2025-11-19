function ObjectTricks() {
  // Demonstrating property shorthand, destructuring, and the object spread operator
  // Property shorthand: { userName } instead of { userName: userName }
  // Destructuring: extract properties into variables
  // Spread operator: merge or copy object properties

  const topic = "Object Tricks — Shorthand, Destructuring, Spread";
  const userName = "Casie";
  const user = { userName };
  const userDetails = { firstName: "Casie", lastName: "Stevens" };
  const { firstName, ...restDetails } = userDetails;
  const isEnglishSpeaker = { firstName, ...restDetails };

  return (
    <div className="card">
      <h1>{topic}</h1>
      <p>For maintainability I prefer property shorthand when the variable name matches the key — it reduces boilerplate and clarifies intent.</p>
      <p className="muted">Example name: {user.userName}</p>
      <p>Destructuring is a convenient pattern to extract only the values you need, which keeps subsequent code focused and reduces repeated property access.</p>
      <p className="muted">Merged object via spread gives an immutable-friendly way to compose objects: {isEnglishSpeaker.firstName} {isEnglishSpeaker.lastName}</p>
      <p className="muted">Trade-offs: be mindful of shallow copies with spread and prefer explicit merges for nested structures.</p>
    </div>
  );
}

export default ObjectTricks;