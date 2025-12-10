import Homepage from './pages/Homepage';
import './css/App.css';
import {Routes, Route} from "react-router-dom";
import CalculatorHTML from './pages/CalculatorHtml';
import ToDoListHTML from './pages/ToDoListHtml';

function App() {
  return (
      <div> 
        <main className='main-content'>
          <Routes>
            <Route path="/" element= {<Homepage/>}/>
            <Route path="/Calculator" element= {<CalculatorHTML/>}/>
            <Route path="/ToDoList" element= {<ToDoListHTML/>}/>
          </Routes>
        </main>  
      </div>
  );
}

export default App;
