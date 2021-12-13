#!/usr/bin/env node
// Get dependencies
import express, { NextFunction, Request, Response } from 'express';
import http from 'http';
import bodyParser from 'body-parser';
import morgan from 'morgan';
import cors from 'cors';
/* eslint-disable @typescript-eslint/no-unused-vars */
import db from './src/config/db';
import dotenv from 'dotenv';
/* eslint-disable @typescript-eslint/no-unused-vars */
const env = dotenv.config();

// Get our API routes
import api from './src/config/api';

const app = express();

app.use(cors());
// Parsers for POST data
app.use(bodyParser.json());
app.use(
  bodyParser.urlencoded({
    extended: false,
  })
);
app.use(morgan('dev'));

// Point static path to dist
//app.use(express.static(path.join(__dirname, 'dist')));

// Set our api routes
app.use('/api', api);

// Catch all other routes and return the index file
app.get('*', (_req, res) => {
  res.status(404).send('Page Not Found.');
  //res.sendFile(path.join(__dirname, 'dist/index.html'));
});

/**
 * Get port from environment and store in Express.
 */
const port = process.env.PORT || '3000';
app.set('port', port);

//Error Handling.
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
  //res.status(404).sendFile(path.resolve('server/static/404.html'));
});

/**
 * Create HTTP server.
 */
const server = http.createServer(app);

/**
 * Listen on provided port, on all network interfaces.
 */
server.listen(port, () => console.log(`API running on localhost:${port}`));
