import express from 'express';
import cors from 'cors';
import { env } from './config/env';
import { errorHandler } from './middlewares/errorHandler';
import categoryRoutes from './routes/category.routes';
import proposalRoutes from './routes/proposal.routes';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/categories', categoryRoutes);
app.use('/api/proposals', proposalRoutes);

app.use(errorHandler);

const PORT = env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
