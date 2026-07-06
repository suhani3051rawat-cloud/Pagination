import { Router } from "express";
let router = Router();
import { pagination } from "../CONTROLLER/paginationController";

router.get('/user/record',pagination);