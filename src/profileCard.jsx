import "./profileCard.css"
import proImg from "../src/assets/My-img.jpeg"

 function ProfileCard (){

return(
    <div className="profileCon">
        <div className="profileImgcon">
            <div className="proImgCon">
<img src={proImg} alt="profileImage"/>
            </div>
        
        </div>

        <div className="profileInfo">
            <h3>Name: Dave Virtue</h3>
            <h3>Age:25</h3>
            <h3>Nationality:Nigerian </h3>
            <h3>ID N0: BB6789A06783</h3>
            <h3>Occupation:Web Dev</h3>
        </div>
    </div>
)

}
export default ProfileCard