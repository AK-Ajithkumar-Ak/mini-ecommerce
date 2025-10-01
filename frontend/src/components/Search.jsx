import { useState } from "react"
import { useNavigate } from "react-router-dom"


function Search() {
  const [keyword, setkeyword]= useState("")
  let navigate= useNavigate()

  const searchHandler= ()=>{
    navigate("/search?keyword="+keyword)
  }
  return (
        <div className="input-group">
          <input
            type="text"
            id="search_field"
            className="form-control"
            placeholder="Enter Product Name ..."
            onChange={(e)=> setkeyword(e.target.value)}
            onKeyUp={searchHandler}
            onBlur={searchHandler}
          />
          <div className="input-group-append">
            <button onClick={searchHandler} id="search_btn" className="btn">
              <i className="fa fa-search" aria-hidden="true"></i>
            </button>
          </div>
        </div>
  )
}

export default Search