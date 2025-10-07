import bcrypt  from "bcrypt"
import User from "#models/user"
import jwt from "jsonwebtoken";

const JWT_SECRET=process.env.JWT_SECRET

export default class AuthController {
    async register({request, response}){
        const {email, password, role }= request.body();
        const buscar = await User.findBy('email', email)
        if (buscar){
            return response.json({msj:"el email ya esta registrado"})
        }
        try{
            const encrip= await bcrypt.hash(password,10)
            const nuevo= await User.create({email:email, password:encrip , role:role})
            return response.json(nuevo)

        }catch(err){
            return response.json({msj:err})
        }
    }

    async login({request, response}){
        const {email, password}= request.body();
        const buscar = await User.findBy('email', email)
        if (buscar){
            const ok= await bcrypt.compare(password, buscar.password)
                
            if(ok){
                const token=jwt.sign({id: buscar.id, role:buscar.role}, JWT_SECRET, {expiresIn:'24h'})
                return response.json({
                    "msj":"logeo exitoso",
                    "user":{id: buscar.id,email: buscar.email, role:buscar.role},
                    "token":token
                })
            }
        }
    }
}
