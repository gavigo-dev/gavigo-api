# gavigo-api

## Simple chat API

The unauthenticated chat API is mounted at `/simple-chat` and stores data in
the dedicated `simple-chat-api` database. Each chat has a generated `code` of
case-sensitive, 8-character alphanumeric strings. Messages are append-only and
include a server-generated `createdAt` timestamp.

- `GET /simple-chat?page=1&limit=50`: List chats (maximum 100 per page).
- `POST /simple-chat`: Create a chat; optional body: `{ "title": "..." }`.
- `GET /simple-chat/:code`: Get a chat.
- `PUT /simple-chat/:code`: Update its title; send `{ "title": "..." }` or
  `{ "title": null }` to clear it.
- `DELETE /simple-chat/:code`: Delete a chat and its messages.
- `POST /simple-chat/:code/messages`: Send
  `{ "text": "...", "author": "nickname" }`.
- `GET /simple-chat/:code/messages?from=<datetime>&to=<datetime>&limit=100`:
  Read messages in chronological order.

Message history uses an inclusive `from`/`to` range. `from` defaults to the
beginning of time and `to` defaults to the current server time; `limit` is
capped at 500 and the response includes `hasMore`. A polling client can request
this endpoint every two seconds with an updated time range and deduplicate
overlapping results by message `id`. No persistent connection is required.
