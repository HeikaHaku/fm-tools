import request from 'supertest';
import app from '../../app';

describe('Test the root path', () => {
  test('It should return an error.', () => request(app).get('/').expect(404));
});
describe('Test the api path', () => {
  test('It should return an error.', () => request(app).get('/api').expect(400));
});
