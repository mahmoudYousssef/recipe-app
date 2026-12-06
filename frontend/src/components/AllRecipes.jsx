import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { API_URL } from '../api';
import { HiHeart } from 'react-icons/hi';

function AllRecipes() {
  const [recipes, setRecipes] = useState([]); 
  
  useEffect(() => {
    axios.get(`${API_URL}/recipe`)
      .then(response => {
        setRecipes(response.data);
      })
      .catch(error => {
        console.error('Error fetching recipes:', error);
      });
  }, []);
  
  return (  
    <div className="recipes-container">
      <h2>All Recipes</h2>
      <div className="cards-wrapper">
        {recipes?.map((recipe) => (
          <div key={recipe._id} className="recipe-card">
            <img className='w-100' src={recipe.coverImage?.startsWith("http") ? recipe.coverImage : `${API_URL}/public/images/${recipe.coverImage}`} alt={recipe.title} />
            <h4>{recipe?.title}</h4>
            <p>{Array.isArray(recipe?.ingredients) ? recipe.ingredients.join(", ") : recipe?.ingredients}</p>
            <small>{recipe?.instructions}</small>
            <div className="icons">
              <HiHeart/>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
} 

export default AllRecipes;