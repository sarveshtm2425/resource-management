const express = require("express")
const authmiddleware = require("../middleware/authmiddleware")
const authorizedrole = require("../middleware/rolemiddleware")
const { getUser, getuserbyId, updateuserprofile } = require("../controller/usercontroller")
const router = express.Router()

router.get("/getusers", 
    authmiddleware,
    authorizedrole("admin"),
    getUser
);

router.get("/getuserbyid",
    authmiddleware,
    getuserbyId
);

router.patch("/updateuserprofile",
    authmiddleware, 
    authorizedrole("admin"), 
    updateuserprofile
);

module.exports = router;