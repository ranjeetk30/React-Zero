import { Res_Logo } from "../../utils/constants";



const RestaurentCard = (props)=>{
    const {resData} = props;
    const {
        cloudinaryImageId,
        name,
        cuisines,
        avgRatingString,
        costForTwo
      } = resData?.info

    return(
        <div className="res-card" style={{backgroundcolor: "#f0f0f0"}}>
            <img
            className="res-logo"
            alt="res-logo"
             src={Res_Logo + cloudinaryImageId}/>
            <h3>{name}</h3>
            <h4 className="cuisine">{cuisines.join(",")}</h4>
            <h4>{avgRatingString} star</h4>
            <h4>{costForTwo}</h4>
        </div>
    );
};

export default RestaurentCard;