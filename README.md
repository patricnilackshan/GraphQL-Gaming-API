# GraphQL Game API

🚀 A simple GraphQL API for managing games, reviews, and authors. This project demonstrates how to use Apollo Server to build a GraphQL API with queries, mutations, and custom resolvers.

---

## Features

- **GraphQL Queries:**

  - Fetch all games, reviews, or authors.
  - Fetch a specific game, review, or author by ID.

- **GraphQL Mutations:**

  - Add a new game.
  - Edit an existing game.
  - Delete a game by ID.

- **Custom Resolvers:**
  - Nested relationships between games, reviews, and authors.

---

## Schema Overview

### Types

- **Game**  
  Represents a video game with the following fields:

  - `id`: Unique identifier.
  - `title`: Title of the game.
  - `platform`: List of platforms (e.g., PS5, Xbox, Switch).
  - `reviews`: List of associated reviews.

- **Review**  
  Represents a review with the following fields:

  - `id`: Unique identifier.
  - `rating`: Rating out of 10.
  - `content`: Review content.
  - `game`: The associated game.
  - `author`: The author of the review.

- **Author**  
  Represents an author with the following fields:
  - `id`: Unique identifier.
  - `name`: Name of the author.
  - `verified`: Whether the author is verified.
  - `reviews`: List of reviews by the author.

### Queries

- Fetch all or individual resources:
  ```graphql
  type Query {
    reviews: [Review]
    games: [Game]
    authors: [Author]
    review(id: ID!): Review
    game(id: ID!): Game
    author(id: ID!): Author
  }
  ```

### Mutations

- Add, edit, or delete games:
  ```graphql
  type Mutation {
    deleteGame(id: ID!): [Game]
    addGame(game: AddGameInput): Game
    editGame(id: ID!, edits: EditGameInput!): Game
  }
  ```

## Installation and Usage

### Installation

1. Clone the repository:

```bash
git clone https://github.com/your-username/graphql-game-api.git
cd graphql-game-api
```

2. Install dependencies:

```bash
npm install
```

3. Start the server:

```bash
npm run start
```

4. Access the GraphQL Playground:
   Open your browser and navigate to:

```web
http://localhost:4000
```

### Example Requests

#### Add a New Game

```graphql
mutation CreateGame {
  addGame(game: { title: "COD", platform: ["PC"] }) {
    id
    title
    platform
  }
}
```

#### Fetch All Games

```graphql
query ReadGame {
  games {
    id
    title
    platform
  }
}
```

#### Update an Existing Game

```graphql
mutation UpdateGame {
  editGame(id: "1", edits: { title: "GTA VC", platform: ["PC", "PS3"] }) {
    id
    title
    platform
  }
}
```

#### Delete a Game

```graphql
mutation DeleteGame {
  deleteGame(id: "2") {
    id
    title
    platform
  }
}
```

### Folder Structure

```
graphql-game-api/
├── index.js        # Entry point for the server.
├── schema.js       # GraphQL type definitions.
├── _db.js          # In-memory database for games, reviews, and authors.
├── package.json    # Dependencies and scripts.
├── README.md       # Project documentation.
```
