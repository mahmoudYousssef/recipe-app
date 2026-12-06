import React, { useEffect, useState } from 'react'
import axios from 'axios'
import { API_URL } from '../api';
import { HiHeart } from 'react-icons/hi';
import { HiMiniPencilSquare } from "react-icons/hi2";
import { MdDeleteOutline } from "react-icons/md";


function MyRecipes() {
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    const fetchMyRecipes = async () => {
      const user = JSON.parse(localStorage.getItem('user'));
      if (!user) return;
      
      const { data } = await axios.get(`${API_URL}/recipe`)
        const myRecipes = data.filter(recipe => recipe.createdBy === user.id);
        setRecipes(myRecipes);
      
    };
    fetchMyRecipes();
    
  
  }, []);


  const onDeleteRecipe = async (id) => {
  await axios.delete(`${API_URL}/recipe/${id}`)
  .then((response) =>
    console.log(response.data));
    setRecipes(prev => prev.filter(recipe => recipe._id !== id));

    }
  return (
    <div className="recipes-container">
      <h2>My Recipes</h2>
      {recipes.length === 0 ? (
        <p>No recipes found.</p>
      ) : (
        <div className="cards-wrapper">
          {recipes.map((recipe) => (
            <div className="recipe-card" key={recipe._id}>
              <img 
                className='w-100' 
                src={recipe.coverImage?.startsWith("http") ? recipe.coverImage : `${API_URL}/public/images/${recipe.coverImage}`} 
                alt={recipe.title} 
              />
              <h4 className='mt-4'>{recipe.title}</h4>
              <p>{Array.isArray(recipe.ingredients) ? recipe.ingredients.join(", ") : recipe.ingredients}</p>
              <HiHeart className='icons' />
              <div className="mt-2 icons-down ">
                <a href={`/EditRecipe/${recipe._id}`}>
                <HiMiniPencilSquare className='icon' />
                </a>
                <MdDeleteOutline 
                onClick={() => onDeleteRecipe(recipe._id)}
                className='icon' />
            </div>
            </div>
                
          ))}
        </div>
      )}
    </div>
  );
}

export default MyRecipes;