import jwt from "jsonwebtoken";
import { config } from "../config/index.js"
export const generate_tokens=(payload)=>{
    try{
 
        const access_token=jwt.sign(
            payload,
            config.app.JWT_ACCESS_SECRET,
           { expiresIn:config.app.ACCESS_TOKEN_EXPIRY}

        )
        const refresh_token=jwt.sign(
            payload,
            config.app.JWT_REFRESH_SECRET,
            
            {expiresIn:config.app.REFRESH_TOKEN_EXPIRY}
        )
        return {status:1,data:{access_token:access_token,refresh_token:refresh_token}}
    }
    catch(error){
        console.log(error.message)
        return {status:0,message:"Cannot be generated"}
    }
}



export const generate_access_tokens = (payload) => {
    return jwt.sign(
        payload,
        config.app.JWT_ACCESS_SECRET,
        {
            expiresIn: config.app.ACCESS_TOKEN_EXPIRY
        }
    );
};

