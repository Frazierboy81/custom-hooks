// import useFetchData from './hooks/useFetchData'
// import useLocalStorage from './hooks/useLocalStorage'
import './App.css'
import DebounceSearchDemo from './components/DebounceSearchDemo'
import PaginationDemo from './components/PaginationDemo'
import usePagination from './hooks/usePagination'

function App() {
  // const [storedValue, setStoredValue] = useLocalStorage('username', 'Abe')
  // const [theme, setTheme] = useLocalStorage('theme', 'light')
  // const {data, loading, error} = useFetchData('https://jsonplaceholder.typicode.come/todos');

  
  return (
    <>

    
    <DebounceSearchDemo/>
    <PaginationDemo/>
    





      {/* <h1>Custom Hooks</h1>

      <button onClick={() => setStoredValue('Tim')}>Update Username: {storedValue}</button>

      <button onClick={() => setTheme('dark')}>Theme: {theme}</button>

      {loading && <div>Loading...</div>}

      {error && <div>{error.message}</div>}

      {data && data.map(todo => <div key={todo.id}>{todo.title}</div>)} */}
    </>
  )
}

export default App
