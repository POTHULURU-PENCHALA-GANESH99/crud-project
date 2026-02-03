const express =require('express');
const router =express.Router();
const usercontroller =require('../controllers/usercontroller');

router.get('/status',usercontroller.getstats);
router.get("/search/:query",usercontroller.searchUsers);
router.get("/",usercontroller.getallusers);
router.get("/:id",usercontroller.getUser);
router.post("/",usercontroller.createUser);
router.put("/:id",usercontroller.updateUser);
router.delete("/:id",usercontroller.deleteUser);


module.exports = router;