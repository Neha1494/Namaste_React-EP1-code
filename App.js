import React from "react";
import { createRoot } from "react-dom/client";

// Food Ordering App

const Header = () => {
  return(
    <div className="header">
      <div className="logo">
        <img src="https://img.magnific.com/premium-vector/logo-food-company-that-says-sun-sun-sunflower_917213-253424.jpg" alt="logo"></img>
      </div>
      <nav className="nav-items">
        <ul>
          <li>Home</li>
          <li>About</li>
          <li>Contact Us</li>
          <li>cart</li>
        </ul>
      </nav>
    </div>
  )
}

const RestaurantCard = (props) => {
  const { resData } = props;
  const{ cloudinaryImageId,name,cuisines,avgRating,sla = {} } = resData?.card.info || {};
  const {slaString} = sla; 
  return(
    <div className="res-card">
      <img className="res-logo" 
      src={"https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto,w_660/" + cloudinaryImageId}/>
      <div className="res-details">
      <h3>{name}</h3>
      <h4>{cuisines.join(", ")}</h4>
      <p>{avgRating}</p>
      <p>{slaString}</p>
      </div>
    </div>
  )
}

const resObj = [
        {
          "card": {
            "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
            "info": {
              "id": "325036",
              "name": "Haldiram's Restaurant",
              "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2026/3/6/8e934de0-2cb4-4337-ab53-781dfc093d10_325036.JPG",
              "locality": "Chinchwad",
              "areaName": "Pimple Saudagar",
              "costForTwo": "₹400 for two",
              "cuisines": [
                "North Indian",
                "Chaat",
                "Chinese",
                "South Indian",
                "Fast Food",
                "Snacks",
                "sandwich",
                "Burger",
                "pizza",
                "Pasta"
              ],
              "avgRating": 4.2,
              "parentId": "351771",
              "avgRatingString": "4.2",
              "totalRatingsString": "30K+",
              "promoted": true,
              "adTrackingId": "cid=b6034a31-af1b-4e29-ab58-54d11bc382dd~p=0~adgrpid=b6034a31-af1b-4e29-ab58-54d11bc382dd#ag1~mp=SWIGGY_IN~bl=FOOD~aet=RESTAURANT~aeid=325036~plpr=COLLECTION~eid=64d6f271-d20d-45ba-9b8e-a0a022485e49~srvts=1778415598431~collid=83634",
              "sla": {
                "deliveryTime": 31,
                "lastMileTravel": 4.4,
                "serviceability": "SERVICEABLE",
                "slaString": "30-35 mins",
                "lastMileTravelString": "4.4 km",
                "iconType": "ICON_TYPE_EMPTY"
              },
              "availability": {
                "nextCloseTime": "2026-05-11 03:00:00",
                "opened": true
              },
              "badges": {
                "imageBadges": [
                  {
                    "imageId": "brand_cards/Badges%202026/77_Best%20in%20Snacks2026.png",
                    "description": "Best in Snacks"
                  },
                  {
                    "imageId": "v1690360529/Ratnesh_Badges/Only_on_swiggy_badge_4x.png",
                    "description": "OnlyOnSwiggy"
                  },
                  {
                    "imageId": "v1695133679/badges/Pure_Veg111.png",
                    "description": "pureveg"
                  }
                ]
              },
              "isOpen": true,
              "type": "F",
              "badgesV2": {
                "entityBadges": {
                  "imageBased": {
                    "badgeObject": [
                      {
                        "attributes": {
                          "imageId": "brand_cards/Badges%202026/77_Best%20in%20Snacks2026.png",
                          "description": "Best in Snacks",
                          "theme": ""
                        }
                      },
                      {
                        "attributes": {
                          "imageId": "v1690360529/Ratnesh_Badges/Only_on_swiggy_badge_4x.png",
                          "description": "OnlyOnSwiggy",
                          "theme": ""
                        }
                      },
                      {
                        "attributes": {
                          "description": "pureveg",
                          "theme": "",
                          "imageId": "v1695133679/badges/Pure_Veg111.png"
                        }
                      }
                    ]
                  },
                  "textExtendedBadges": {

                  },
                  "textBased": {

                  }
                }
              },
              "aggregatedDiscountInfoV3": {
                "header": "ITEMS",
                "subHeader": "AT ₹9",
                "logoCtx": {
                  "text": "BENEFITS"
                }
              },
              "orderabilityCommunication": {
                "title": {

                },
                "subTitle": {

                },
                "message": {

                },
                "customIcon": {

                },
                "commsStyling": {

                }
              },
              "differentiatedUi": {
                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                "differentiatedUiMediaDetails": {
                  "mediaType": "ADS_MEDIA_ENUM_IMAGE",
                  "lottie": {

                  },
                  "video": {

                  }
                }
              },
              "reviewsSummary": {

              },
              "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
              "restaurantOfferPresentationInfo": {

              },
              "externalRatings": {
                "aggregatedRating": {
                  "rating": "4.6",
                  "ratingCount": "7.3K+"
                },
                "source": "GOOGLE",
                "sourceIconImageId": "v1704440323/google_ratings/rating_google_tag"
              },
              "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
              "campaignId": "b6034a31-af1b-4e29-ab58-54d11bc382dd",
              "priceComparisonComms": {

              }
            },
            "analytics": {

            },
            "cta": {
              "link": "swiggy://menu?restaurant_id=325036&source=collection&query=South%20Indian",
              "text": "RESTAURANT_MENU",
              "type": "DEEPLINK"
            },
            "widgetId": "collectionV5RestaurantListWidget_SimRestoRelevance_food"
          },
          "relevance": {
            "type": "RELEVANCE_TYPE_ON_MENU_RETURN",
            "sectionId": "MENU_RETURN_FOOD"
          }
        },
        {
          "card": {
            "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
            "info": {
              "id": "211120",
              "name": "Taste Of Indore Fun Food Since 2016",
              "cloudinaryImageId": "t75cewfmn6nhtlureo8g",
              "locality": "Wakad",
              "areaName": "Wakad",
              "costForTwo": "₹200 for two",
              "cuisines": [
                "Street Food",
                "Chaat",
                "Sweets",
                "Snacks",
                "Fast Food",
                "Beverages",
                "Indian"
              ],
              "avgRating": 4.6,
              "veg": true,
              "parentId": "488156",
              "avgRatingString": "4.6",
              "totalRatingsString": "13K+",
              "sla": {
                "deliveryTime": 14,
                "lastMileTravel": 0.8,
                "serviceability": "SERVICEABLE",
                "slaString": "10-15 mins",
                "lastMileTravelString": "0.8 km",
                "iconType": "ICON_TYPE_EMPTY"
              },
              "availability": {
                "nextCloseTime": "2026-05-10 22:30:00",
                "opened": true
              },
              "badges": {
                "imageBadges": [
                  {
                    "imageId": "v1695133679/badges/Pure_Veg111.png",
                    "description": "pureveg"
                  }
                ]
              },
              "isOpen": true,
              "type": "F",
              "badgesV2": {
                "entityBadges": {
                  "textExtendedBadges": {

                  },
                  "textBased": {

                  },
                  "imageBased": {
                    "badgeObject": [
                      {
                        "attributes": {
                          "imageId": "v1695133679/badges/Pure_Veg111.png",
                          "description": "pureveg",
                          "theme": ""
                        }
                      }
                    ]
                  }
                }
              },
              "aggregatedDiscountInfoV3": {
                "header": "60% OFF",
                "subHeader": "UPTO ₹120"
              },
              "orderabilityCommunication": {
                "title": {

                },
                "subTitle": {

                },
                "message": {

                },
                "customIcon": {

                },
                "commsStyling": {

                }
              },
              "differentiatedUi": {
                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                "differentiatedUiMediaDetails": {
                  "mediaType": "ADS_MEDIA_ENUM_IMAGE",
                  "lottie": {

                  },
                  "video": {

                  }
                }
              },
              "reviewsSummary": {

              },
              "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
              "restaurantOfferPresentationInfo": {

              },
              "externalRatings": {
                "aggregatedRating": {
                  "rating": "4.3",
                  "ratingCount": "3.7K+"
                },
                "source": "GOOGLE",
                "sourceIconImageId": "v1704440323/google_ratings/rating_google_tag"
              },
              "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
              "priceComparisonComms": {

              }
            },
            "analytics": {

            },
            "cta": {
              "link": "swiggy://menu?restaurant_id=211120&source=collection&query=South%20Indian",
              "text": "RESTAURANT_MENU",
              "type": "DEEPLINK"
            },
            "widgetId": "collectionV5RestaurantListWidget_SimRestoRelevance_food"
          },
          "relevance": {
            "type": "RELEVANCE_TYPE_ON_MENU_RETURN",
            "sectionId": "MENU_RETURN_FOOD"
          }
        },
        {
          "card": {
            "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
            "info": {
              "id": "1020566",
              "name": "ITC Aashirvaad Soul Creations",
              "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2026/3/30/6979afc5-56ad-4a42-9677-be7cf3523998_1020566.JPG",
              "locality": "Sankalpana Complex",
              "areaName": "Baner",
              "costForTwo": "₹500 for two",
              "cuisines": [
                "Indian",
                "pure veg",
                "Healthy Food",
                "Home Food",
                "South Indian",
                "North Indian",
                "Sweets"
              ],
              "avgRating": 4.3,
              "veg": true,
              "parentId": "346141",
              "avgRatingString": "4.3",
              "totalRatingsString": "1.2K+",
              "promoted": true,
              "adTrackingId": "cid=e4638bc6-0dbd-4114-8b29-2375c6f8cbe2~p=1~adgrpid=e4638bc6-0dbd-4114-8b29-2375c6f8cbe2#ag4~mp=SWIGGY_IN~bl=FOOD~aet=RESTAURANT~aeid=1020566~plpr=COLLECTION~eid=fcb085f4-eda5-4f75-95dd-8d087d7ba39d~srvts=1778415598431~collid=83634",
              "sla": {
                "deliveryTime": 48,
                "lastMileTravel": 7.2,
                "serviceability": "SERVICEABLE",
                "slaString": "45-55 mins",
                "lastMileTravelString": "7.2 km",
                "iconType": "ICON_TYPE_EMPTY"
              },
              "availability": {
                "nextCloseTime": "2026-05-11 02:00:00",
                "opened": true
              },
              "badges": {
                "imageBadges": [
                  {
                    "imageId": "v1695133679/badges/Pure_Veg111.png",
                    "description": "pureveg"
                  }
                ]
              },
              "isOpen": true,
              "type": "F",
              "badgesV2": {
                "entityBadges": {
                  "textBased": {

                  },
                  "imageBased": {
                    "badgeObject": [
                      {
                        "attributes": {
                          "imageId": "v1695133679/badges/Pure_Veg111.png",
                          "description": "pureveg",
                          "theme": ""
                        }
                      }
                    ]
                  },
                  "textExtendedBadges": {

                  }
                }
              },
              "aggregatedDiscountInfoV3": {
                "header": "₹125 OFF",
                "subHeader": "ABOVE ₹249",
                "discountTag": "FLAT DEAL"
              },
              "orderabilityCommunication": {
                "title": {

                },
                "subTitle": {

                },
                "message": {

                },
                "customIcon": {

                },
                "commsStyling": {

                }
              },
              "differentiatedUi": {
                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                "differentiatedUiMediaDetails": {
                  "mediaType": "ADS_MEDIA_ENUM_IMAGE",
                  "lottie": {

                  },
                  "video": {

                  }
                }
              },
              "reviewsSummary": {

              },
              "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
              "restaurantOfferPresentationInfo": {

              },
              "externalRatings": {
                "aggregatedRating": {
                  "rating": "--"
                }
              },
              "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
              "campaignId": "e4638bc6-0dbd-4114-8b29-2375c6f8cbe2",
              "priceComparisonComms": {

              }
            },
            "analytics": {

            },
            "cta": {
              "link": "swiggy://menu?restaurant_id=1020566&source=collection&query=South%20Indian",
              "text": "RESTAURANT_MENU",
              "type": "DEEPLINK"
            },
            "widgetId": "collectionV5RestaurantListWidget_SimRestoRelevance_food"
          },
          "relevance": {
            "type": "RELEVANCE_TYPE_ON_MENU_RETURN",
            "sectionId": "MENU_RETURN_FOOD"
          }
        },
        {
          "card": {
            "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
            "info": {
              "id": "1143073",
              "name": "Lehza Veg Divine",
              "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/7/11/ffed26f3-ac56-4b69-b532-53bd93f8fa3b_1143073.jpg",
              "locality": "Wakad",
              "areaName": "Wakad",
              "costForTwo": "₹300 for two",
              "cuisines": [
                "North Indian",
                "Chinese",
                "Indian",
                "South Indian",
                "Italian"
              ],
              "avgRating": 4,
              "veg": true,
              "parentId": "12746",
              "avgRatingString": "4.0",
              "totalRatingsString": "947",
              "sla": {
                "deliveryTime": 24,
                "lastMileTravel": 2.3,
                "serviceability": "SERVICEABLE",
                "slaString": "20-25 mins",
                "lastMileTravelString": "2.3 km",
                "iconType": "ICON_TYPE_EMPTY"
              },
              "availability": {
                "nextCloseTime": "2026-05-11 00:00:00",
                "opened": true
              },
              "badges": {

              },
              "isOpen": true,
              "type": "F",
              "badgesV2": {
                "entityBadges": {
                  "textBased": {

                  },
                  "imageBased": {

                  },
                  "textExtendedBadges": {

                  }
                }
              },
              "aggregatedDiscountInfoV3": {
                "header": "60% OFF",
                "subHeader": "UPTO ₹120",
                "logoCtx": {
                  "text": "BENEFITS"
                }
              },
              "orderabilityCommunication": {
                "title": {

                },
                "subTitle": {

                },
                "message": {

                },
                "customIcon": {

                },
                "commsStyling": {

                }
              },
              "differentiatedUi": {
                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                "differentiatedUiMediaDetails": {
                  "mediaType": "ADS_MEDIA_ENUM_IMAGE",
                  "lottie": {

                  },
                  "video": {

                  }
                }
              },
              "reviewsSummary": {

              },
              "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
              "restaurantOfferPresentationInfo": {

              },
              "externalRatings": {
                "aggregatedRating": {
                  "rating": "--"
                }
              },
              "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
              "priceComparisonComms": {

              }
            },
            "analytics": {

            },
            "cta": {
              "link": "swiggy://menu?restaurant_id=1143073&source=collection&query=South%20Indian",
              "text": "RESTAURANT_MENU",
              "type": "DEEPLINK"
            },
            "widgetId": "collectionV5RestaurantListWidget_SimRestoRelevance_food"
          },
          "relevance": {
            "type": "RELEVANCE_TYPE_ON_MENU_RETURN",
            "sectionId": "MENU_RETURN_FOOD"
          }
        },
        {
          "card": {
            "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
            "info": {
              "id": "496036",
              "name": "Great Indian Khichdi by EatFit",
              "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2026/1/21/e42886c0-ae55-4863-ab4e-5f3a09d63bc2_496036.JPG",
              "locality": "Wakd road",
              "areaName": "Hinjawadi",
              "costForTwo": "₹200 for two",
              "cuisines": [
                "Home Food",
                "Indian",
                "North Indian",
                "Healthy Food",
                "Snacks",
                "Desserts",
                "Rajasthani",
                "South Indian",
                "Maharashtrian",
                "Sweets"
              ],
              "avgRating": 4.2,
              "veg": true,
              "parentId": "319582",
              "avgRatingString": "4.2",
              "totalRatingsString": "3.1K+",
              "promoted": true,
              "adTrackingId": "cid=2370c179-7068-4996-9bd1-ecee4fc48e5f~p=2~adgrpid=2370c179-7068-4996-9bd1-ecee4fc48e5f#ag6~mp=SWIGGY_IN~bl=FOOD~aet=RESTAURANT~aeid=496036~plpr=COLLECTION~eid=b068f303-3828-4a57-8782-ef40268b5a7f~srvts=1778415598431~collid=83634",
              "sla": {
                "deliveryTime": 26,
                "lastMileTravel": 3.8,
                "serviceability": "SERVICEABLE",
                "slaString": "25-30 mins",
                "lastMileTravelString": "3.8 km",
                "iconType": "ICON_TYPE_EMPTY"
              },
              "availability": {
                "nextCloseTime": "2026-05-11 00:00:00",
                "opened": true
              },
              "badges": {
                "imageBadges": [
                  {
                    "imageId": "Health%20Hub/RX%20BADGE/BADGE2.png",
                    "description": "EatRight"
                  },
                  {
                    "imageId": "v1695133679/badges/Pure_Veg111.png",
                    "description": "pureveg"
                  }
                ]
              },
              "isOpen": true,
              "type": "F",
              "badgesV2": {
                "entityBadges": {
                  "textExtendedBadges": {

                  },
                  "textBased": {

                  },
                  "imageBased": {
                    "badgeObject": [
                      {
                        "attributes": {
                          "description": "EatRight",
                          "theme": "",
                          "imageId": "Health%20Hub/RX%20BADGE/BADGE2.png"
                        }
                      },
                      {
                        "attributes": {
                          "imageId": "v1695133679/badges/Pure_Veg111.png",
                          "description": "pureveg",
                          "theme": ""
                        }
                      }
                    ]
                  }
                }
              },
              "aggregatedDiscountInfoV3": {
                "header": "60% OFF",
                "subHeader": "UPTO ₹120"
              },
              "orderabilityCommunication": {
                "title": {

                },
                "subTitle": {

                },
                "message": {

                },
                "customIcon": {

                },
                "commsStyling": {

                }
              },
              "differentiatedUi": {
                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                "differentiatedUiMediaDetails": {
                  "mediaType": "ADS_MEDIA_ENUM_IMAGE",
                  "lottie": {

                  },
                  "video": {

                  }
                }
              },
              "reviewsSummary": {

              },
              "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
              "restaurantOfferPresentationInfo": {

              },
              "externalRatings": {
                "aggregatedRating": {
                  "rating": "--"
                }
              },
              "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
              "campaignId": "2370c179-7068-4996-9bd1-ecee4fc48e5f",
              "priceComparisonComms": {

              }
            },
            "analytics": {

            },
            "cta": {
              "link": "swiggy://menu?restaurant_id=496036&source=collection&query=South%20Indian",
              "text": "RESTAURANT_MENU",
              "type": "DEEPLINK"
            },
            "widgetId": "collectionV5RestaurantListWidget_SimRestoRelevance_food"
          },
          "relevance": {
            "type": "RELEVANCE_TYPE_ON_MENU_RETURN",
            "sectionId": "MENU_RETURN_FOOD"
          }
        },
        {
          "card": {
            "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
            "info": {
              "id": "1220993",
              "name": "Joshh - Indian Street Eats",
              "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2025/10/8/c8c99a12-750c-4f73-8481-30b288b2e069_1220993.jpg",
              "locality": "BhumkarChowk",
              "areaName": "WAKAD",
              "costForTwo": "₹200 for two",
              "cuisines": [
                "North Indian",
                "South Indian",
                "Chaat",
                "Street Food",
                "Kulfi",
                "dessert"
              ],
              "avgRating": 4.1,
              "veg": true,
              "parentId": "646365",
              "avgRatingString": "4.1",
              "totalRatingsString": "116",
              "sla": {
                "deliveryTime": 21,
                "lastMileTravel": 1.9,
                "serviceability": "SERVICEABLE",
                "slaString": "20-25 mins",
                "lastMileTravelString": "1.9 km",
                "iconType": "ICON_TYPE_EMPTY"
              },
              "availability": {
                "nextCloseTime": "2026-05-10 23:00:00",
                "opened": true
              },
              "badges": {

              },
              "isOpen": true,
              "type": "F",
              "badgesV2": {
                "entityBadges": {
                  "textBased": {

                  },
                  "imageBased": {

                  },
                  "textExtendedBadges": {

                  }
                }
              },
              "aggregatedDiscountInfoV3": {
                "header": "ITEMS",
                "subHeader": "AT ₹90",
                "logoCtx": {
                  "text": "BENEFITS"
                }
              },
              "orderabilityCommunication": {
                "title": {

                },
                "subTitle": {

                },
                "message": {

                },
                "customIcon": {

                },
                "commsStyling": {

                }
              },
              "differentiatedUi": {
                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                "differentiatedUiMediaDetails": {
                  "mediaType": "ADS_MEDIA_ENUM_IMAGE",
                  "lottie": {

                  },
                  "video": {

                  }
                }
              },
              "reviewsSummary": {

              },
              "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
              "restaurantOfferPresentationInfo": {

              },
              "externalRatings": {
                "aggregatedRating": {
                  "rating": "--"
                }
              },
              "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
              "priceComparisonComms": {

              }
            },
            "analytics": {

            },
            "cta": {
              "link": "swiggy://menu?restaurant_id=1220993&source=collection&query=South%20Indian",
              "text": "RESTAURANT_MENU",
              "type": "DEEPLINK"
            },
            "widgetId": "collectionV5RestaurantListWidget_SimRestoRelevance_food"
          },
          "relevance": {
            "type": "RELEVANCE_TYPE_ON_MENU_RETURN",
            "sectionId": "MENU_RETURN_FOOD"
          }
        },
        {
          "card": {
            "@type": "type.googleapis.com/swiggy.presentation.food.v2.Restaurant",
            "info": {
              "id": "496037",
              "name": "Home Plate by EatFit",
              "cloudinaryImageId": "RX_THUMBNAIL/IMAGES/VENDOR/2026/1/13/a299f7b7-5dc9-43a6-931f-b76cc3db0707_496037.JPG",
              "locality": "Wakd Road",
              "areaName": "Hinjawadi",
              "costForTwo": "₹250 for two",
              "cuisines": [
                "North Indian",
                "Home Food",
                "Healthy Food",
                "Indian",
                "Punjabi",
                "South Indian",
                "Rajasthani",
                "Maharashtrian",
                "Snacks",
                "Desserts"
              ],
              "avgRating": 3.7,
              "veg": true,
              "parentId": "301197",
              "avgRatingString": "3.7",
              "totalRatingsString": "1.3K+",
              "promoted": true,
              "adTrackingId": "cid=a70d50ac-722f-4f4d-9a4b-5dd2ee526583~p=3~adgrpid=a70d50ac-722f-4f4d-9a4b-5dd2ee526583#ag4~mp=SWIGGY_IN~bl=FOOD~aet=RESTAURANT~aeid=496037~plpr=COLLECTION~eid=c810bb4e-c7db-48d4-96ca-f6ae75fcf46d~srvts=1778415598431~collid=83634",
              "sla": {
                "deliveryTime": 28,
                "lastMileTravel": 3.8,
                "serviceability": "SERVICEABLE",
                "slaString": "25-30 mins",
                "lastMileTravelString": "3.8 km",
                "iconType": "ICON_TYPE_EMPTY"
              },
              "availability": {
                "nextCloseTime": "2026-05-11 00:00:00",
                "opened": true
              },
              "badges": {
                "imageBadges": [
                  {
                    "imageId": "Health%20Hub/RX%20BADGE/BADGE2.png",
                    "description": "EatRight"
                  },
                  {
                    "imageId": "v1695133679/badges/Pure_Veg111.png",
                    "description": "pureveg"
                  }
                ]
              },
              "isOpen": true,
              "type": "F",
              "badgesV2": {
                "entityBadges": {
                  "imageBased": {
                    "badgeObject": [
                      {
                        "attributes": {
                          "theme": "",
                          "imageId": "Health%20Hub/RX%20BADGE/BADGE2.png",
                          "description": "EatRight"
                        }
                      },
                      {
                        "attributes": {
                          "imageId": "v1695133679/badges/Pure_Veg111.png",
                          "description": "pureveg",
                          "theme": ""
                        }
                      }
                    ]
                  },
                  "textExtendedBadges": {

                  },
                  "textBased": {

                  }
                }
              },
              "aggregatedDiscountInfoV3": {
                "header": "ITEMS",
                "subHeader": "AT ₹82"
              },
              "orderabilityCommunication": {
                "title": {

                },
                "subTitle": {

                },
                "message": {

                },
                "customIcon": {

                },
                "commsStyling": {

                }
              },
              "differentiatedUi": {
                "displayType": "ADS_UI_DISPLAY_TYPE_ENUM_DEFAULT",
                "differentiatedUiMediaDetails": {
                  "mediaType": "ADS_MEDIA_ENUM_IMAGE",
                  "lottie": {

                  },
                  "video": {

                  }
                }
              },
              "reviewsSummary": {

              },
              "displayType": "RESTAURANT_DISPLAY_TYPE_DEFAULT",
              "restaurantOfferPresentationInfo": {

              },
              "externalRatings": {
                "aggregatedRating": {
                  "rating": "--"
                }
              },
              "ratingsDisplayPreference": "RATINGS_DISPLAY_PREFERENCE_SHOW_SWIGGY",
              "campaignId": "a70d50ac-722f-4f4d-9a4b-5dd2ee526583",
              "priceComparisonComms": {

              }
            },
            "analytics": {

            },
            "cta": {
              "link": "swiggy://menu?restaurant_id=496037&source=collection&query=South%20Indian",
              "text": "RESTAURANT_MENU",
              "type": "DEEPLINK"
            },
            "widgetId": "collectionV5RestaurantListWidget_SimRestoRelevance_food"
          },
          "relevance": {
            "type": "RELEVANCE_TYPE_ON_MENU_RETURN",
            "sectionId": "MENU_RETURN_FOOD"
          }
        }
    
      ]

const Body = () => {
  return(
    <div className="wrapper">
      <div className="res-container">
        {resObj.map((restaurant) =>
         (<RestaurantCard key={restaurant.card.info.id} resData={restaurant}/>))}
      </div>
    </div>
  )
}

const AppLayout = () => {
  return(
  <>
    <Header />
    <Body />
  </>
  )
}

const root = createRoot(document.getElementById("root"));
root.render(<AppLayout />);