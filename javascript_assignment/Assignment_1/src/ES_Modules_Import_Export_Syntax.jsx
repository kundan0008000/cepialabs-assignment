import logo from './assets/kundan.jpeg';
function ESModulesImportExportSyntax() {
  // ES6 gave us the ability to easily share code between our own JavaScript files as well as third-party libraries using ES modules.
  // Also, when we leverage tools like Webpack, we can import assets like images and svgs, as well as CSS files and use them as dynamic values in our code.
  // The idea behind ES modules is to be able to split up our JavaScript code into different files, to make it modular or reusable across our app.
  // This also helps us keep our code organized and easier to maintain.

  const topic = "ES Modules — Import & Export";

  return (
    <div className="card">
      <h1>{topic}</h1>
      <p>I use ES modules to keep code modular and to make explicit what each file exposes and consumes. This improves maintainability and enables better tree-shaking in build tools.</p>
      <p>In modern toolchains (Vite, Webpack) importing assets like images or CSS directly into JS is convenient for bundling and for colocating assets with components.</p>
      <p>Below is a small demonstrator: an image imported via ES module syntax so you can see the practical outcome.</p>
      <img className="profile-img" src={logo} alt="Imported profile" />
    </div>
  );
}

export default ESModulesImportExportSyntax;