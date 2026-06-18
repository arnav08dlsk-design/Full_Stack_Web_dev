const express = require('express');
const errorhandler = require('./middleware/errorHandler');
const uperRouter = require('./routes/uperRouter');
const transactionRouter = require('./routes/transactionRouter');

const app = express();

app.use('/api/v1/uper', uperRouter);
app.use('/api/v1/transaction', transactionRouter);
app.use(errorhandler);

const port = 8000
app.listen(port, () => console.log(`Serving on: http://localhost:${port}`));



