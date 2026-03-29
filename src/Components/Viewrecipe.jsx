import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router';

function Viewrecipe() {

  const [viewrecipe, setViewrecipe] = useState({});

  const [ingredient, setIngredient] = useState([]);
  const params = useParams()

  useEffect(() => {
    axios.get("http://www.themealdb.com/api/json/v1/1/lookup.php?i="+params.id).then((res) => {
      res.data
      setViewrecipe(res.data.meals[0])
      const ingredients = []
      for (let i = 0; ; i++) {
        if (res.data.meals[0] ["strIngredient" + (i + 1)]) {
          ingredients.push(res.data.meals[0] ["strIngredient" + (i + 1)])
        }
        else {
          break;
        }
        setIngredient(ingredients)
      }
    })
  }, [])

  return (
    <>
      <section className='card-padding bg-style py-5 mt-1'>
        <div className='card rounded-4 shadow p-3'>
          <div className='card-body'>
            <div  className='d-flex flex-column flex-lg-row justify-content-between align-items-center gap-4 border-bottom pb-4'>

              <div>
                <img src={viewrecipe.strMealThumb} alt={viewrecipe.strMeal} height="300px" width="425px" className='img-fluid rounded-3' />
              </div>
              <div>
                <h1 className='fw-bolder'>{viewrecipe.strMeal}</h1>
                <p>A classic Italian pasta dish with rice, slow-cooked meat sauce, perfect for a comfortable family dinner.</p>
                <p><small><i className="bi bi-clock"></i> Prep: 20 mins  <i className="bi bi-hourglass"></i> Cook: 1 hr 30 mins <i className="bi bi-people"></i>  Serves: 4</small></p>
                <p><small>Submitted by: <span className='text-danger'>ChefJohnDoe</span></small></p>
              </div>

            </div>
              <div className='mt-3'>
                <h3 className='fw-bolder'><i className="bi bi-list-ul color-orange"></i>  Ingredients</h3>
                <ul className='list-unstyled gap-2 d-flex flex-column'>
                  {ingredient.map((item) => 
                    <li><small>{item}</small></li>
                  )}
                </ul>
              </div>

              <div className='mt-2'>
                <h3 className='fw-bolder'><i className="bi bi-book color-orange"></i>  Instructions</h3>
                  <ul className='list-unstyled mx-4 gap-2 d-flex flex-column'>
                    {viewrecipe.strInstructions?.split("\r\n").map((step) => 
                      <li><small>{step}</small></li>
                    )}
                  </ul>
              </div>

              <div>
                <h3 className='fw-bolder'><i className="bi bi-chat color-orange"></i> Comments</h3>
                <div className='bg-secondary bg-opacity-25 rounded-3 p-3 d-flex flex-column gap-2'>
                    <label><p>No comments yet. Be the first to leave one!</p></label>
                    <textarea name="text" rows={4} className='rounded-3 mb-3'></textarea>
                    <button className='w-25 btn btn-warning text-white'>Post Comment</button>

                    <div className='mt-5'>
                      <h4>Comments</h4>
                      <div className='bg-white rounded-3 p-2 my-3'>
                        <p><span className='text-danger'>Name</span> - FoodieJane </p>
                        <p><span className='text-danger'>Comment</span><small> - Loved this recipe! The flavors were amazing and it was easy to follow.</small></p>
                      </div>

                      <div className='bg-white rounded-3 p-2'>
                        <p><span className='text-danger'>Name</span> - ChefMike</p>
                        <p><span className='text-danger'>Comment</span><small> - I added some extra spices and it turned out fantastic. Will make again!</small></p>
                      </div>
                    </div>
                    
                </div>
              </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Viewrecipe
