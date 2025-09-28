import logo from './logo.svg';
import './App.css';
import ShowHideButton from './Components/ShowHideButton';
import ProgressPage from './Pages/ProgressPage';
// import Form from './Pages/Form';
import TodoList from './Pages/TodoList';
import SearchComponent from './Components/SearchComponent/SearchComponent';
import Challenge1 from './Components/Challenge-1/Chanllenge1';

const items = ['Apple', 'Banana', 'Orange', 'Mango', 'Grapes', 'Pineapple', 'Watermelon', 'Strawberry']

function App() {
  return (
    <div className='App'>
     {/* <ShowHideButton/> */}
     {/* <ProgressPage/> */}
     {/* <Form/> */}
     {/* <TodoList/> */}
     {/* <SearchComponent items={items}/> */}
     <Challenge1/>
    </div>
  );
}

export default App;
