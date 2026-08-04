const express = require('express');
const morgan = require('morgan');

const expressConfig = (app) => {
  app.use(express.json());
  app.use(express.urlencoded({ extended: true }));
  app.use(morgan('dev'));
};

module.exports = expressConfig;
