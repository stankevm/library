# Library

A small full-stack library app. Add, edit, rate,
and delete books through a React UI backed by a Spring Boot REST API and
PostgreSQL.

## Stack

- **Frontend:** React + Vite
- **Backend:** Spring Boot 4.1 (Java 17), Spring Data JPA
- **Database:** PostgreSQL 16
- **Runtime:** Docker Compose

## UI

I wanted to try a fun design instead of the usual clean one, so the
whole thing has a hand-drawn, sketchy feel, like it was doodled on paper. I used
[Rough.js](https://roughjs.com/).

## API

Base path: `/api/books`

| Method   | Path              | Description        | Success |
|----------|-------------------|--------------------|---------|
| `GET`    | `/api/books`      | List all books     | 200     |
| `GET`    | `/api/books/{id}` | Get one book       | 200     |
| `POST`   | `/api/books`      | Create a book      | 201     |
| `PUT`    | `/api/books/{id}` | Update a book      | 200     |
| `DELETE` | `/api/books/{id}` | Delete a book      | 204     |

A `Book` has the shape:

```json
{
  "id": 1,
  "title": "The Hobbit",
  "author": "J.R.R. Tolkien",
  "rating": 5,
  "publishedYear": 1937
}
```

## Project layout

```
.
├── src/                    # Spring Boot backend 
├── frontend/               # React + Vite app 
├── docker-compose.yml      # Production stack (web + app + db)
├── docker-compose.dev.yml 
└── Dockerfile              # Backend image 
```
