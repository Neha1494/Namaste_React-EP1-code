import RestaurantCard from "./RestaurantCard";
import { useState } from "react";
import resObj from "../utils/mockData";

const Body = () => {

const [listOfReataurant, setListOfReataurant] = useState(resObj);  

  return(
    <div className="wrapper">
      <button className="btn" onClick={() => {
        const filteredList = listOfReataurant.filter(
          (resData) => resData.card.info.avgRating > 4
        );
        setListOfReataurant(filteredList);
        }}>
          Filter Restaurant
        </button>
      <div className="res-container">
        {listOfReataurant.map((restaurant) =>
         (<RestaurantCard key={restaurant.card.info.id} resData={restaurant}/>))}
      </div>
    </div>
  )
}

export default Body;