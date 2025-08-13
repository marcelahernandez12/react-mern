const express = require('express')
const Usuario = require('../models/Usuario')
const bcrypt = require('bcryptjs')
const {generarJWT} = require('../helpers/jwt')
const crearUsuario = async(req, res = express.response) => {
    const {email, password} = req.body; 
    /* if(name.length < 3){
        return res.status(400).json({
            ok:false,
            msg:'El nombre debe ser de 3 letras'
        })
    } */
    //Manejo de errores con express-validator
   /*  const errors = validationResult(req);
    if(!errors.isEmpty()){
        return res.status(400).json({
            ok:false,
            errors: errors.mapped()
        })
    } */
    try{
        
        let usuario = await Usuario.findOne({email})
        if(usuario){
            return res.status(400).json({ 
                ok: false, 
                msg:'El usuario ya existe'
            });
        }
        usuario = new Usuario(req.body);
        //Encriptar contraseña
        const salt = bcrypt.genSaltSync();
        usuario.password = bcrypt.hashSync(password, salt);
        await usuario.save(); 
        //Generar jwt
        const token = await generarJWT(usuario.id, usuario.name)
        res.status(201).json({ 
            ok: true, 
            uid:usuario.id,
            name: usuario.name,
            token
        });
    }catch(error){
        res.status(500).json({ 
            ok: false, 
            msg:'Por favor hable con el administrador'
        });
    }
    
};
const loginUsuario = async(req, res = express.response) => {
    const {email, password} = req.body;
    try{
        const usuario = await Usuario.findOne({email})
        if(!usuario){
            return res.status(400).json({ 
                ok: false, 
                msg:'Usuario y/o contraseña no existen'
            });
        }
        //confirmar los password
        const validPassword = bcrypt.compareSync(password, usuario.password);
        if(!validPassword){
            res.status(400).json({ 
                ok: false, 
                msg:'Contraseña no valida'
            });
        }
        //Generar nuestro jwt

        const token = await generarJWT(usuario.id, usuario.name)
        res.json({
            ok:true,
            uid:usuario.id,
            name: usuario.name,
            token
        })
    } catch(error){
        res.status(500).json({ 
            ok: false, 
            msg:'Por favor hable con el administrador'
        });
    }
    
};
const revalidarToken = async(req, res = express.response) => {
    const uid = req.uid
    const name = req.name
    //generar un nuevo jwt y retornarlo en esta peticion 

    const token = await generarJWT(uid, name)

    res.json({ 
        ok: true, 
        token
    });
}
module.exports = {
    crearUsuario,
    loginUsuario,
    revalidarToken
}
