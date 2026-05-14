import { CDN_URL } from "../utils/constants"; 

const RestaurantCard = (props) => {
  const { resData } = props;
  const{ cloudinaryImageId,name,cuisines,avgRating,sla = {} } = resData?.card.info || {};
  const {slaString} = sla; 
  return(
    <div className="res-card">
      <img className="res-logo" 
      src={CDN_URL + cloudinaryImageId}/>
      <div className="res-details">
      <h3>{name}</h3>
      <h4>{cuisines.join(", ")}</h4>
      <p>{avgRating}</p>
      <p>{slaString}</p>
      </div>
    </div>
  )
}

export default RestaurantCard;

