# Social Media Application — Assignment 1 + Assignment 2

This project combines the existing TypeScript Social App foundation (Auth, User, Follow) with Assignment 2 (Posts & Comments CRUD), keeping the original structure and conventions:

- `src/auth`, `src/user`, `src/follow`
- `src/post`, `src/comment`
- class-based controllers/services, repository classes, Mongoose models, `async/await`
- JWT access token payload uses `{ userId }`, matching the existing middleware and auth service.

## Assignment 1 modules retained

- Auth: register, email verification, login, access/refresh token session, refresh, logout, forgot/reset password, Google sign-in.
- User: profile view, update profile, search users, suggestions, private account visibility.
- Follow: follow/unfollow, private-account follow requests, accept/reject requests.

## Assignment 2 endpoints

All post/comment endpoints require `Authorization: Bearer <accessToken>`.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/posts` | Create post |
| GET | `/posts` | List posts created by logged-in user |
| GET | `/posts/:id` | Get single post |
| PATCH | `/posts/:id` | Update own post only |
| DELETE | `/posts/:id` | Delete own post only |
| POST | `/comments/posts/:postId` | Add comment to a post |
| GET | `/comments/posts/:postId` | Get comments for a post |
| GET | `/comments/:id` | Get one comment |
| PATCH | `/comments/:id` | Update own comment only |
| DELETE | `/comments/:id` | Delete if caller owns comment OR owns its post |

### Post body
`{ "title": "My first post", "content": "Hello!" }`

### Comment body
`{ "content": "Nice post!" }`

Deleting a post also deletes its comments, avoiding orphaned comments.

## Run

1. Copy `.env.example` to `.env`.
2. Set the MongoDB URL and JWT secrets.
3. Configure email credentials for verification and password reset.
4. Configure Google Client ID if using Google sign-in.
5. Run:

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
```

## Environment variables

```env
PORT=4000
MONGODB_URL=mongodb://127.0.0.1:27017/social_app
JWT_ACCESS_SECRET=use_the_same_access_secret_as_auth
JWT_REFRESH_SECRET=use_a_different_refresh_secret
ACCESS_TOKEN_EXPIRES=15m
REFRESH_TOKEN_DAYS=7
OTP_EXPIRES_MINUTES=5
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_gmail_app_password
GOOGLE_CLIENT_ID=your_google_client_id
```

## Postman test flow

1. `POST /auth/register`
2. Check email and call `POST /auth/verify-email` with `{ "email": "...", "code": "..." }`
3. `POST /auth/login` with `{ "email": "...", "password": "..." }`
4. Copy `data.tokens.accessToken` and set `Authorization: Bearer TOKEN`.
5. Create a post, copy `data._id`, then test list/get/update/delete.
6. Create a comment on that post, copy `data._id`, then test list/get/update/delete.
7. Use a second account to confirm forbidden update/delete returns 403; confirm the post owner can delete another user's comment.
8. Confirm invalid IDs return 400 and missing records return 404.

## Important scope note

This ZIP is a combined project based on the previously supplied `social-app.zip` foundation and the new Assignment 2 screenshot. It preserves the original Auth/User/Follow files and adds Posts/Comments. The Auth/User/Follow source was not rewritten as part of Assignment 2. Provider email and Google OAuth require valid external credentials and should be tested with your own environment.
