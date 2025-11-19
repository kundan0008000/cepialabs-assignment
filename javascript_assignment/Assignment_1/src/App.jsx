import './App.css';
import ESModulesImportExportSyntax from "./ES_Modules_Import_Export_Syntax";
import Functions from "./Functions";
import ObjectTricks from "./Object_Tricks";
import PromisesAndAsyncAwaitSyntax from "./Promises_and_Async_Await_Syntax";
import Short_Conditionals_and_Ternary_Operator from "./Short_Conditionals_and_Ternary_Operator";
import ThreeArrayMethods from "./Three_Array_Methods";
import TemplateLiterals from "./Template_Literals";
function App(){
  return(
    <div>
      <h1>JavaScript / React Assignment</h1>
      <main className="app-container">
        <Functions />
        <TemplateLiterals />
        <Short_Conditionals_and_Ternary_Operator />
        <ObjectTricks />
        <ThreeArrayMethods />
        <PromisesAndAsyncAwaitSyntax />
        <ESModulesImportExportSyntax />
      </main>
    </div>
  )
}
export default App;