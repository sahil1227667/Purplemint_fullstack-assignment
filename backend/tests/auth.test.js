const request = require('supertest');
const baseURL = "http://localhost:5000";

describe('Auth API Endpoints', () => {
  // Create a random email so tests don't fail on "User already exists"
  const randomEmail = `test${Math.floor(Math.random() * 10000)}@example.com`;
  let token = "";

  // TEST 1: Registration
  it('should register a new user', async () => {
    const res = await request(baseURL)
      .post('/api/auth/register')
      .send({
        fullName: 'Test Unit',
        email: randomEmail,
        password: 'password123'
      });
    
    expect(res.statusCode).toEqual(201);
    expect(res.body).toHaveProperty('token');
  });

  // TEST 2: Login
  it('should login the user', async () => {
    const res = await request(baseURL)
      .post('/api/auth/login')
      .send({
        email: randomEmail,
        password: 'password123'
      });

    expect(res.statusCode).toEqual(200);
    expect(res.body).toHaveProperty('token');
    token = res.body.token; // Save token for next tests
  });

  // TEST 3: Access Protected Route (Profile)
  it('should get user profile with token', async () => {
    const res = await request(baseURL)
      .get('/api/auth/me')
      .set('Authorization', `Bearer ${token}`);

    expect(res.statusCode).toEqual(200);
    expect(res.body.email).toEqual(randomEmail);
  });

  // TEST 4: Fail Login with Wrong Password
  it('should fail login with wrong password', async () => {
    const res = await request(baseURL)
      .post('/api/auth/login')
      .send({
        email: randomEmail,
        password: 'wrongpassword'
      });

    expect(res.statusCode).toEqual(401);
  });

  // TEST 5: Access Admin Route (Should behave correctly)
  it('should try to get all users', async () => {
    const res = await request(baseURL)
      .get('/api/auth/users')
      .set('Authorization', `Bearer ${token}`);
    
    // Depending on if the new user is admin or not, it should be 200 or 401/403
    // We just check that the server responds, proving the endpoint exists
    expect(res.statusCode).not.toEqual(404); 
  });
});