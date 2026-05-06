import Express from "express";
import dummyController from "../controllers/dummy.controller";

const router = Express.Router();

router.get("/dummy", dummyController.dummy);

export default router;
