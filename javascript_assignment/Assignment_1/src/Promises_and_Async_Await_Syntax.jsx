import React from "react";

function PromisesAndAsyncAwaitSyntax() {
  // Promises are used to resolve asynchronous code to make it resolve like normal, synchronous code, which we can read from top to bottom.
  // It traditionally use callbacks to resolve our asynchronous code.
  // We use the .then() callback to resolve successfully resolved promises,
  // while we use the .catch() callback to resolve promises that respond with an error.
  // But that can make our code harder to read and maintain. And lead to "callback hell".
  // Async/Await syntax provides a cleaner and more readable way to work with promises.
  // With Async/Await, we can write asynchronous code that looks and behaves like synchronous code.
  // This makes it easier to understand and maintain our code.

  const topic = "Promises + Async/Await Syntax";
  const [avatar, setAvatar] = React.useState("");
  const [loading, setLoading] = React.useState(true);
  React.useEffect(() => {
    async function fetchAvatar() {
      try {
        const response = await fetch("https://api.github.com/users/octocat");
        if (!response.ok) {
          console.warn('GitHub API response not ok', response.status);
          setLoading(false);
          return;
        }
        const data = await response.json();
        setAvatar(data.avatar_url);
      } catch (err) {
        console.error('Failed to fetch avatar', err);
      } finally {
        setLoading(false);
      }
    }
    fetchAvatar();
  }, []);

  return (
    <div className="card">
      <h1>{topic}</h1>
      <p>Summary for review: Promises provide composable asynchronous control flow; <code>.then</code>/<code>.catch</code> can be adequate but may become nested and harder to follow.</p>
      <p>I prefer <strong>async/await</strong> for linear, top-to-bottom async code. It reads more like synchronous code and improves clarity, especially when combined with try/catch for error paths.</p>
      <p className="muted">Implementation note: I use a small loading state and handle non-OK responses explicitly to avoid uncaught exceptions from <code>response.json()</code>.</p>

      <h2>Example: GitHub Avatar</h2>
      {loading ? (
        <p className="muted">Loading avatar...</p>
      ) : avatar ? (
        <img className="avatar" src={avatar} alt="Octocat avatar" />
      ) : (
        <p className="muted">Avatar not available.</p>
      )}
      <p className="muted">Rationale: demonstrate a minimal real-world fetch using async/await with error handling.</p>
    </div>
  );
}

export default PromisesAndAsyncAwaitSyntax;