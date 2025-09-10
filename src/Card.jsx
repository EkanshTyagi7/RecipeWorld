import "./Card.css";

function Card({ recipe }) {
  return (
    <div className="recipe-card">
      <img src={recipe.image} alt={recipe.name} className="recipe-image" />
      <div className="recipe-info">
        <h2 className="recipe-name">{recipe.name}</h2>
        <div className="recipe-details">
           <span className="cuisine"><span className="headings">Cuisine:</span>{recipe.cuisine}</span>
           <span className="prep"><span className="headings">Prep:</span>{recipe.prepTimeMinutes}</span>
           <span className="cook"><span className="headings">Cook:</span>{recipe.cookTimeMinutes}</span>
          <span className="serving"><span className="headings">Servings:</span>{recipe.servings}</span>
          <span className="rating"><span className="headings">Rating:</span>⭐{recipe.rating}({recipe.reviewCount})</span>
        </div>
        <div className="recipe-tags">
          {recipe.tags && recipe.tags.map((tag, index) => (
            <span key={index} className="tag">{tag}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Card;
