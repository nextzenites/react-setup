import './App.css'
import SimpleCard from './components/SimpleCard'

function App() {


  return (
    <div className="flex flex-row items-center justify-center min-h-screen gap-x-2 ">
      <SimpleCard cardTitle='Nike Shoes' cardDescription='Best shoes in the universer' imageUrl={"https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"} />
      <SimpleCard cardTitle='Adidas Shoes' cardDescription='Best shoes in the universer' imageUrl={"https://images.unsplash.com/photo-1542291026-7eec264c27ff?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2hvZXN8ZW58MHx8MHx8fDA%3D"} />
      <SimpleCard cardTitle='Bata Shoes' cardDescription='Best shoes in the universer' imageUrl={"https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp"} />
    </div>
  )
}

export default App
