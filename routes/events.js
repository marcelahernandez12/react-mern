/**
 * events routes
 * /api/events
 */
const { Router } = require('express');
const {validarJWT} = require('../middlewares/validar-jwt')
const router = Router();
const {getEventos, crearEvento, actualizarEvento, eliminarEvento} = require('../controllers/events');
const { check } = require('express-validator');
const { validarCampos } = require('../middlewares/validar-campos');
const { isDate } = require('../helpers/isDate');
router.use(validarJWT)
//Todas tienen que pasar la validacion del JWT
//Obtener eventos
router.get('/', getEventos);


//Crear un nuevo Evento

router.post(
    '/',
    [
        check('title',"El titulo es obligatorio").not().isEmpty(),
        check('start',"Fecha de inicio obligatoria").custom(isDate),
        check('end',"Fecha de finalizacion obligatoria").custom(isDate),
        validarCampos
    ],
     crearEvento
);


//Actualizar evento
router.put('/:id',[
        check('title',"El titulo es obligatorio").not().isEmpty(),
        check('start',"Fecha de inicio obligatoria").custom(isDate),
        check('end',"Fecha de finalizacion obligatoria").custom(isDate),
        validarCampos
    ],
     actualizarEvento);

//Borrar evento
router.delete('/:id', eliminarEvento);

module.exports = router;