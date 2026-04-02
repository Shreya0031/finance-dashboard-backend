const router = require("express").Router();
const auth = require("../middleware/authMiddleware");
const role = require("../middleware/roleMiddleware");
const controller = require("../controllers/userController");

router.get("/", auth, role("admin"), controller.getUsers);
router.put("/:id", auth, role("admin"), controller.updateRole);

module.exports = router;