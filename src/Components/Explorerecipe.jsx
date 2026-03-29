import React, { useEffect, useState,useRef } from 'react'
import axios from 'axios'
import { Link } from 'react-router'

function Explorerecipe() {

  const [searchItem, setSearchItem] = useState("");
  // const value = useRef()
      const handleSearch = (e) => {
      setSearchItem(e.target.value)
    }

    const [searchResult, setSearchResult] = useState(true);

    const [recipes, setRecipes] = useState([]);

    useEffect(() => {
       
      
       let debouncetimer = setTimeout(() => {

        axios.get("https://www.themealdb.com/api/json/v1/1/search.php?s="+searchItem).then((res)=>{
        res.data
        setRecipes(res.data.meals)

        if (!res.data?.meals) {
          setSearchResult(false)
        } else {
          setSearchResult(true)
        }
      })
       },500)

        return () => clearTimeout(debouncetimer)
      
    },[searchItem])



  return (
    <>
      <section>
        <div className='bg-style mt-1 pb-5'>
          <div className='d-flex justify-content-center align-items-center text-center pt-5'>
            <h1 className='col-8 ms-5 ps-5 fw-bolder'>Explore Our<span className='color-orange'>Delicious Recipes</span></h1>
            <Link to="/addrecipe"><button className='btn btn-warning text-white '>Add Your Recipe</button></Link>
          </div>

          <div className='d-flex text-center form-control rounded-pill search mt-3 m-auto shadow form-control'>
            <input type="text" value={searchItem} onChange={handleSearch} placeholder='Search for recipes, ingredients, or cuisines...' className='w-100 border-0'  />
            <i class="bi bi-search"></i>
          </div>

          <div className='mt-5 pb-3'>
            <div className='d-grid recipecard-grid-template'>
              { searchResult ? 
              recipes.map((card) => (
                <div className='d-flex justify-content-center '>
                  <div key={card.idMeal} className='card recipe-card rounded-4 shadow   '>
                    <img src={card.strMealThumb} alt={card.title} height="150px" width="100%" className='rounded-4 rounded-bottom-0' />
                      <div className='p-3'>
                        <h5>{card.strMeal}</h5>
                        <small>{card.strCategory}</small>
                      </div>
                    <Link to={`/viewrecipe/${card.idMeal}`} className="text-white text-decoration-none px-3"><button className='btn btn-warning text-white d-flex w-100 justify-content-center mb-3'>View Recipe</button></Link>
                  </div>
                </div>
              )) : <p className='text-danger no-result fw-bolder fs-4 d-flex align-items-center justify-content-center'>There is no recipe found.</p> 
              }
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Explorerecipe