const express = require('express');
const morgan = require('morgan');
const helmet = require('helmet');
const cors = require('cors');
const bodyParser = require('body-parser');

require('dotenv').config();
require('./models');

const {
  missingRouteHandler,
} = require('./middlewares/missingRouteHandler.middleware');
const { errorHandler } = require('./middlewares/errorHandler.middleware');
const routes = require('./routes');

const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.use(morgan('dev'));
app.use(helmet());
app.use(cors({ origin: process.env.FRONTEND_URL, credentials: true }));
app.use(express.json());

app.get('/', (req, res) => {
  res.json({
    message: 'Hello!',
  });
});

app.use('/', routes);

app.use(missingRouteHandler);
app.use(errorHandler);

module.exports = app;
