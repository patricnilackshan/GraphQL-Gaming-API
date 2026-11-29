<div align="center">

# GraphQL Gaming API

A GraphQL API for games, reviews and authors, built with Apollo Server, with nested resolvers and CRUD mutations.

![GraphQL](https://img.shields.io/badge/GraphQL-E10098?style=flat-square&logo=graphql&logoColor=white)
![Apollo GraphQL](https://img.shields.io/badge/Apollo_Server-311C87?style=flat-square&logo=apollographql&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![License](https://img.shields.io/badge/license-MIT-blue?style=flat-square)

</div>

## Overview

A personal learning project that shows how to build a GraphQL API with Apollo Server 4. It models games, reviews and authors, with queries for listing and fetching by ID, mutations for managing games, and custom resolvers that link related entities. Data lives in an in-memory store (`_db.js`), so changes reset when the server restarts.

## Features

- **Queries:** fetch all games, reviews or authors, or a single one by ID
- **Mutations:** add, edit and delete games
- **Nested resolvers:** `Game.reviews`, `Author.reviews`, `Review.game` and `Review.author`, so a single query can traverse relationships
- **Input types:** `AddGameInput` and `EditGameInput` for mutation arguments
- Seeded in-memory data (5 games, 4 authors and a set of reviews)
- Apollo Server standalone server with the built-in Apollo Sandbox landing page for exploring the schema

## Tech Stack

| Layer | Technology |
|-------|------------|
| Runtime | Node.js (ES modules) |
| GraphQL server | Apollo Server 4 (`@apollo/server`), `graphql` 16 |
| Data | In-memory JavaScript arrays (`_db.js`) |
| Tooling | nodemon |

## Getting Started

### Prerequisites
- Node.js (a version with top-level `await` support, i.e. 14.8+) and npm

### Installation & Run
```bash
git clone https://github.com/patricnilackshan/GraphQL-Gaming-API.git
cd GraphQL-Gaming-API
npm install
npm start          # or: npm run dev (nodemon)
```

Open http://localhost:4000 to query the API in Apollo Sandbox.

## Usage

### Schema overview

| Type | Fields |
|------|--------|
| `Game` | `id`, `title`, `platform` (list, e.g. PS5, Xbox, Switch), `reviews` |
| `Review` | `id`, `rating` (out of 10), `content`, `game`, `author` |
| `Author` | `id`, `name`, `verified`, `reviews` |

```graphql
type Query {
  reviews: [Review]
  games: [Game]
  authors: [Author]
  review(id: ID!): Review
  game(id: ID!): Game
  author(id: ID!): Author
}

type Mutation {
  deleteGame(id: ID!): [Game]
  addGame(game: AddGameInput): Game
  editGame(id: ID!, edits: EditGameInput!): Game
}
```

### Example requests

**Add a new game**
```graphql
mutation CreateGame {
  addGame(game: { title: "COD", platform: ["PC"] }) {
    id
    title
    platform
  }
}
```

**Fetch all games**
```graphql
query ReadGame {
  games {
    id
    title
    platform
  }
}
```

**Update an existing game**
```graphql
mutation UpdateGame {
  editGame(id: "1", edits: { title: "GTA VC", platform: ["PC", "PS3"] }) {
    id
    title
    platform
  }
}
```

**Delete a game** (returns the remaining games)
```graphql
mutation DeleteGame {
  deleteGame(id: "2") {
    id
    title
    platform
  }
}
```

## Project Structure

```
GraphQL-Gaming-API/
├── index.js        # Apollo Server setup and resolvers
├── schema.js       # GraphQL type definitions
├── _db.js          # In-memory data for games, reviews and authors
└── package.json    # Dependencies and scripts
```

## License

Distributed under the MIT License. See [`LICENSE`](LICENSE) for details.

## Author

**Patric Nilackshan** — [GitHub](https://github.com/patricnilackshan) · [LinkedIn](https://linkedin.com/in/patricnilackshan)
