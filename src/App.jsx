import './App.css'
import ButtonComponent from './components/Button'
import ParagraphComponent from './components/Paragraph'

function App() {
 
  let paragraph = 'Lorem, ipsum dolor sit amet consectetur adipisicing elit. Ipsa sapiente perferendis dicta, recusandae quibusdam provident nulla ut cumque similique facilis.'

  return (
    <div className="flex flex-col items-center justify-center min-h-screen ">
      <ButtonComponent buttonText={'My Button 1'}> </ButtonComponent>
      <ButtonComponent buttonText={'Login'} />
      <ButtonComponent buttonText={'Logout'} />
      <ParagraphComponent paragraphText={paragraph} />
      <ParagraphComponent paragraphText={'This is my paragraph'} />
      <ParagraphComponent title={'My title'} paragraphText={'This is my paragraph 4d'} />
    </div>
  )
}

export default App
