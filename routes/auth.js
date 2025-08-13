const { Router } = require('express');
const router = Router();
const {crearUsuario, loginUsuario, revalidarToken} = require('../controllers/auth')
const {check} = require('express-validator');
const { validarCampos } = require('../middlewares/validar-campos');
const {validarJWT} = require('../middlewares/validar-jwt')
/** GET: host/api/auth/ */
/* router.get('/', (req, res) => {
    res.json({ ok: true });
}); */

/** POST: host/api/auth/new */
/* router.post('/new', (req, res) => {
    res.json({ 
        ok: true, msg:'registro' 
    });
}); */
router.post(
    '/new',
    [//midleware
        check('name', 'El nombre es obligatorio').not().isEmpty(),
        check('email', 'El email es obligatorio').isEmail(),
        check('password', 'La contraseña debe ser de mínimo 6 caracteres').isLength({ min: 6 }),
        validarCampos
    ],
    crearUsuario
);
router.post(
    '/',
    [
        check('email', 'El email es obligatorio').isEmail(),
        check('password', 'La contraseña debe ser de mínimo 6 caracteres').isLength({ min: 6 }),
        validarCampos
    ], 
    loginUsuario);
router.get('/renew',validarJWT, revalidarToken);
module.exports = router;
