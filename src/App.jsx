import './App.css'
import SimpleCard from './components/SimpleCard'

function App() {

  const Brothers = ["Sakib", "Rakib", "Nakib"];

  const Person = {
    age: 10,
    name: "Sakib",
    phone: "0192732736"
  }
  const Persons = [
    {
      age: 10,
      name: "Sakib",
      phone: "0192732736"
    },
    {
      age: 11,
      name: "Rakib",
      phone: "0192732736"
    },
    {
      age: 13,
      name: "Nakib",
      phone: "0192732736"
    }
  ]

  const card1 = {
    cardTitle: 'Nike Shoes',
    cardDescription: 'Best shoes in the universer',
    imageUrl: 'https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp'
  }
    const card2 = {
    cardTitle: 'Azad Shoes',
    cardDescription: 'Best shoes in the universer',
    imageUrl: 'https://img.daisyui.com/images/stock/photo-1606107557195-0e29a4b5b4aa.webp'
  }
    const card3 = {
    cardTitle: 'Bata Shoes',
    cardDescription: 'Best shoes in the universer',
    imageUrl: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8c2hvZXN8ZW58MHx8MHx8fDA%3D'
  }

  return (
    <div className="flex flex-row items-center justify-center min-h-screen gap-x-2 ">
      <SimpleCard cardData={card1} />
      <SimpleCard cardData={card2} />
      <SimpleCard cardData={card3} />
    </div>
  )
}

export default App
