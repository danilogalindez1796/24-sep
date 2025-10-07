import router from "@adonisjs/core/services/router"
import AuthController from "../../app/Controller/AuthController.js"

const auth = new AuthController()

router.post("/register", (ctx) => auth.register(ctx))
router.post("/login", (ctx) => auth.login(ctx))
