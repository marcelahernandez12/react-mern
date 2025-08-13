
const {response} = require('express')
const Evento = require('../models/Evento')
const getEventos = async(req, res = response) =>{
    const eventos = await Evento.find()
    .populate('user','name');
    try{
        res.json({
            ok:true,
            eventos
        })
    }catch(error){
        console.log(error)
    }
}
const crearEvento = async(req, res = response) =>{

    const evento = new Evento(req.body)

    try{
        evento.user = req.uid;
        const eventoDB = await evento.save();
         res.status(200).json({
            ok:true,
            evento: eventoDB
        })
    }catch(error){
        console.log(error)
        res.status(500).json({
            ok:false,
            msg:"Hable con el administrador"
        })
    }

    
}
const actualizarEvento = async(req, res = response) =>{
    const eventoId = req.params.id;
    const uid = req.uid
    try {
        const evento = await Evento.findById(eventoId)
        if(!evento){
            res.status(400).json({
                ok:false,
                msg:"evento no existe con ese ID"
            })
        }
        if(evento.user.toString() !== uid){
             res.status(401).json({
                ok:false,
                msg:"no tiene privilegios para actualizar ese evento"
            })
        }
        const nuevoEvento = {
            ...req.body,
            user:uid
        }
        const eventoActualizado = await Evento.findByIdAndUpdate(eventoId, nuevoEvento, {new:true} )
        res.status(200).json({
                ok:false,
                evento: eventoActualizado
        });
    }catch(error){
        console.log(error)
        res.status(500).json({
        ok:false,
        msg:"hable con el administrador"
        })
    }
    
}
const eliminarEvento = async(req, res = response) =>{
    const eventoId = req.params.id;
    const uid = req.uid
    try{
        const evento = await Evento.findById(eventoId)
        if(!evento){
            res.status(400).json({
                ok:false,
                msg:"evento no existe con ese ID"
            })
        }
        if(evento.user.toString() !== uid){
             res.status(401).json({
                ok:false,
                msg:"no tiene privilegios para actualizar ese evento"
            })
        }
        const eventoEliminado = await Evento.findByIdAndDelete(eventoId);
        res.status(200).json({
                ok:true,
                msg:"evento eliminado",
                evento: eventoEliminado
        })
    }catch(error){
        console.log(error)
        res.status(500).json({
        ok:false,
        msg:"hable con el administrador"
        })
    }
}
module.exports = {
    getEventos,
    crearEvento,
    actualizarEvento,
    eliminarEvento
}