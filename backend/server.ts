import express from "express";
import dotenv from "dotenv";
import { swaggerSpec } from "./src/swagger/swagger.ts";
import swaggerUi from "swagger-ui-express";
import registerRoute from "./src/routes/register.route.ts";
import loginRoute from "./src/routes/login.route.ts";
import dashboardRoute from './src/routes/dashboard.route.ts';
import { authCheck } from "./src/middleware/authCheck.ts";
import { requireAdmin } from "./src/middleware/RoleCheck.ts";
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use("/", registerRoute);
app.use("/", loginRoute);
app.use('/',dashboardRoute); 



app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
