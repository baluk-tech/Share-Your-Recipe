import React from 'react'

function Addrecipe() {
  return (
    <>
      <section>
        <div className='bg-color d-flex align-items-center mt-1 py-5'>
          <div className='card d-flex align-items-center shadow col-xxl-4 m-auto rounded-4'>
          <div className='card-body pt-5'>
            <div className='text-center '>
              <i className="bi bi-patch-plus fs-4 icon-size color-orange rounded-circle w-min h-min px-2 py-2 "></i>
              <h4 className='fw-bolder mt-3'>Share Your Culinary Masterpiece!</h4>
              <small>Fill out the form below to add your amazing recipe to RecipeShare</small>
            </div>

            <form className='my-4'>
              <div className='mb-3'>
                <label className='mb-1'><small>Recipe Title</small></label>
                <input type="text" className="form-control" placeholder="e.g., Grandma's Secret Lasagna" />
              </div>

              <div className='mb-3'>
                <label className='mb-1'><small>Short Description</small></label>
                <textarea name="description" id="description" className="form-control "></textarea>
              </div>

              <div className='mb-3'>
                <label className='mb-1'><small>Ingredients (one per line)</small></label>
                <textarea name="ingredients" id="ingredients" rows={5} className="form-control "></textarea>
              </div>

              <div className='mb-3'>
                <label className='mb-1'><small>Instructions</small></label>
                <textarea name="instructions" id="instructions" rows={8} className="form-control "></textarea>
              </div>

              <div className='mb-3'>
                <label className='mb-1'><small>Recipe Image</small></label>
                <input type="file" className='form-control' />
              </div>

              <div className='mb-4'>
                <label className='mb-1'><small>Category/Cuisine</small></label>
                <input type="text" className="form-control bg-dark bg-opacity-10" />
              </div>

              <div>
                <button type="submit" className="btn btn-warning text-white w-100">Submit Recipe</button>
              </div>
            </form>
          </div>
        </div>
        </div>
      </section>
    </>
  )
}

export default Addrecipe