const express = require("express")
const authmiddleware = require("../middleware/authmiddleware")
const authorizedrole = require("../middleware/rolemiddleware")
const upload = require("../middleware/uploadmiddleware");
const { getUser, getuserbyId, updateuserprofile, uploadProfilePhoto, getProfilePhoto } = require("../controller/usercontroller")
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

router.post("/upload-profile-photo", 
    authmiddleware, 
    upload.single("profilePhoto"), 
    uploadProfilePhoto
);

router.get("/get-profile-photo",
    authmiddleware,
    getProfilePhoto
);

module.exports = router;