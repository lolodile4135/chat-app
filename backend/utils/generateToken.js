import jwt from 'jsonwebtoken'
const genratetokenandsetcookie=(userid,res)=>{
    const token=jwt.sign({userid},process.env.JWT_SECRET,{
        expiresIn:'30d'
    })
   // const refreshtoken=twt.sign({userid},process.env.JWT_SECRET)

    res.cookie("jwt",token,{
        maxAge:30*24*60*60*1000,
        httpOnly:true,
        sameSite:"strict",
        secure:process.env.NODE_ENV!=="development"
    })
}
export default genratetokenandsetcookie;