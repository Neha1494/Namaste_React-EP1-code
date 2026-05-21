import RestaurantCard from "./RestaurantCard";
import { useEffect, useState } from "react";

const Body = () => {
  const [listOfReataurant, setListOfReataurant] = useState([]);
  const [filterRes, SetFilterRes] = useState([]);

  const [searchText, setSearchText] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await fetch(
      "https://www.swiggy.com/dapi/restaurants/list/v5?lat=18.6010921&lng=73.7641245&collection=83633&tags=layout_CCS_NorthIndian&sortBy=&filters=&type=rcv2&offset=0&page_type=null"
    );

    const json = await data.json();
    console.log("FULL API:", json);

    const restaurants =
      json?.data?.cards
        ?.map((item) => item?.card?.card)
        ?.filter((item) => item?.info);

    console.log("RESTAURANTS:", restaurants);

    setListOfReataurant(restaurants || []);
    SetFilterRes(restaurants || []);
  };

  return (
    <div className="wrapper">
      <div className="search-box">
        <input type="text" value={searchText} onChange={(e) => {setSearchText(e.target.value)}} />
        <button className="search-btn" onClick={() => {
          console.log(searchText)
          const filterData = listOfReataurant.filter((resData) => resData.info.name.toLowerCase().includes(searchText.toLowerCase()));
          SetFilterRes(filterData);
        }}>Search</button>
      </div>
      <button
        className="btn"
        onClick={() => {
          const filteredList = listOfReataurant.filter(
            (resData) => resData.info.avgRating > 4
          );
          SetFilterRes(filteredList);
        }}
      >
        Filter Restaurant
      </button>

      <div className="res-container">
        {filterRes.map((restaurant) => (
          <RestaurantCard
            key={restaurant.info.id}
            resData={restaurant.info}
          />
        ))}
      </div>
    </div>
  );
};

export default Body;