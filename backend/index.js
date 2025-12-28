import express from 'express'
import dotenv from 'dotenv'
import connectToDB from './config/connectToDb.js'
import cors from "cors"
import userRouter from './routers/UserRouter.js';
import roomRouter from './routers/RoomRouter.js'
import staffRouter from './routers/StaffRouter.js'
import authRoutes from "./routers/auth.js";
import bookingRouter from './routers/BookingRouter.js'
import EventbookingRouter from './routers/EventBookingRouter.js'
import EventhallRouter from './routers/EventHallRouter.js'
import FacilityRouter from './routers/FacilitiesRouter.js'
import MaintenanceRouter from './routers/MaintenanceRouter.js'
import PaymentRouter from './routers/PaymentRouter.js'
import ReservationRouter from './routers/ReservationRouter.js'
import ResturantRouter from './routers/ResturantRouter.js'
import ReviewRouter from './routers/ReviewRouter.js'
import SpaBookingRouter from './routers/SpaBookingRouter.js'
import SpaServiceRouter from './routers/SpaServiceRouter.js'
import dashboardRouter from './routers/DashboardRouter.js';



dotenv.config();

const app = express();

app.use(express.json());

app.use(cors());

connectToDB();

app.get("/", (req, res) => {
   return res.status(200).json({ message: "welcome to app" })
})

app.use("/api/auth", authRoutes);
app.use("/room",roomRouter);
app.use("/staff",staffRouter);
app.use("/booking",bookingRouter);
app.use("/eventbooking",EventbookingRouter);
app.use("/eventhall",EventhallRouter);
app.use("/facilities",FacilityRouter);
app.use("/maintenance",MaintenanceRouter);
app.use("/payment",PaymentRouter);
app.use("/reservation",ReservationRouter);
app.use("/resturant",ResturantRouter);
app.use("/review",ReviewRouter);
app.use("/spabooking",SpaBookingRouter);
app.use("/spaservice",SpaServiceRouter);
app.use("/user", userRouter);
app.use("/dashboard", dashboardRouter);






app.listen(process.env.PORT,() => {
    console.log(`App running: http://localhost:${process.env.PORT}`);
})
