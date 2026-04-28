export function validateToken() {
  return {
    status: 200,
    body: {
      data: {
        validateToken: {
          access_token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.demo_token',
          token_type: 'Bearer',
          expires_in: 3600,
          scope: 'read write',
        },
      },
    },
  }
}

export function refreshToken(request) {
  return {
    status: 200,
    body: {
      access_token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.refreshed_demo_token',
      refresh_token: 'refresh_eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.demo',
      token_type: 'Bearer',
      expires_in: 3600,
      created_at: Math.floor(Date.now() / 1000),
    },
  }
}
