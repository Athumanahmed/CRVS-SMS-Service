import express from "express";
import { sendSMS } from "../controllers/demoCRVSsmsService.js";

const smsRouter = express.Router();

smsRouter.post("/send-sms", sendSMS);

export default smsRouter;
