import './App.css'
import Header from './header.jsx'
import Card from './Card'
import Footer from './Footer.jsx'
import recipeData from '../data.json'

function App() {
  return (
    <div>
      <Header />
      <div className="recipes-container">
        {recipeData.recipes.map((recipe) => (
          <Card key={recipe.id} recipe={recipe} />
        ))}
      </div>
      <Footer />
    </div>
  )
}

export default App
