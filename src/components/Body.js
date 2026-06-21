import RestaurentCard from "./RestaurentCard";
import resList from "../../utils/mockData";
import { useState, useEffect } from "react";


const Body = () =>{
    //HOOKS--Local state variable - super power variable
   const [ListofRestaurants, setListofRestaurants] = useState(resList);

   //HOOKS--render Api useEffect
    useEffect(() => {
        fetchData();
    }, [])

    const fetchData = async () => {
    const response = await fetch("https://corsproxy.io/?https://www.swiggy.com/dapi/restaurants/list/v5?lat=12.9716&lng=77.5946&page_type=DESKTOP_WEB_LISTING");

    //console.log("Status:", response.status);
    const JsonData = await response.json();
    console.log(JsonData);
};

   return(
    <div className="body">
       <div className="filter">
        <button className="filter-btn" 
        onClick={()=>{
           const filterList = ListofRestaurants.filter(
                (res) => res.info.avgRating > 4.5
            );
            setListofRestaurants(filterList);
            }}>
            Top Rated Restaurant
            </button>
        </div>
          <div className="res-container">
            {
              ListofRestaurants.map((restaurant) => (
              <RestaurentCard key={restaurant.info.id} resData={restaurant}/>
            ))}
          </div>
    </div>
    
   );
};

export default Body;