import './App.css'
import ControlledForm from './ControlledForm'
import UncontrolledForm from './UncontrolledForm'
import DataFetcher from './DataFetcher'

function App() {
  return (
    <div className="App">
      <h1>React Forms: Controlled vs Uncontrolled</h1>
      <div className="forms-container">
        <ControlledForm />
        <UncontrolledForm />
      </div>

      <div className="divider"></div>

      <DataFetcher />
    </div>
  )
}

export default App
