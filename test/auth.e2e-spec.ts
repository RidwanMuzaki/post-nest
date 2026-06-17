import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

describe('Protected Route', () => {
  let app: INestApplication;
  let accessToken: string;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();

    const loginResponse = await request(app.getHttpServer())
      .post('/auth/login')
      .send({
        email: 'johndoe@email.com',
        password: 'secret123',
      })
      .expect(201);

    accessToken = loginResponse.body.access_token;
  });

  it('GET /profile should return protected message when authenticated', async () => {
    const response = await request(app.getHttpServer())
      .get('/profile')
      .set('Authorization', `Bearer ${accessToken}`)
      .expect(200);

    expect(response.body).toEqual({
      message: 'I am protected route',
    });
  });

    it('GET /profile should return 401 without token', async () => {
    await request(app.getHttpServer())
      .get('/profile')
      .expect(401);
  });

  afterAll(async () => {
    await app.close();
  });
});
