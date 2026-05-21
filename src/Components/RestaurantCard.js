import { CDN_URL } from "../utils/constants";

const RestaurantCard = ({ resData }) => {
  const {
    cloudinaryImageId,
    name,
    cuisines,
    avgRating,
    sla = {},
  } = resData || {};

  return (
    <div className="res-card">
      <img
        className="res-logo"
        src={CDN_URL + cloudinaryImageId}
      />

      <div className="res-details">
        <h3>{name}</h3>
        <h4>{cuisines?.join(", ")}</h4>
        <p>{avgRating}</p>
        <p>{sla?.slaString}</p>
      </div>
    </div>
  );
};

export default RestaurantCard;