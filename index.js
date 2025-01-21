import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { typeDefs } from "./schema.js";
import db from "./_db.js";

const resolvers = {
  Query: {
    reviews: () => db.reviews,
    games: () => db.games,
    authors: () => db.authors,
    review: (_, args) => db.reviews.find((review) => review.id === args.id),
    game: (_, args) => db.games.find((game) => game.id === args.id),
    author: (_, args) => db.authors.find((author) => author.id === args.id),
  },
  Mutation: {
    deleteGame(_, args) {
      db.games = db.games.filter((game) => game.id !== args.id);
      return db.games;
    },
    addGame(_, args) {
      const newGame = { id: String(db.games.length + 1), ...args.game };
      db.games.push(newGame);
      return newGame;
    },
    editGame(_, args) {
      const game = db.games.find((game) => game.id === args.id);
      if (!game) {
        throw new Error("Game not found");
      }
      game.title = args.edits.title || game.title;
      game.platform = args.edits.platform || game.platform;
      return game;
    },
  },
  Game: {
    reviews: (parent) =>
      db.reviews.filter((review) => review.game_id === parent.id),
  },
  Author: {
    reviews: (parent) =>
      db.reviews.filter((review) => review.author_id === parent.id),
  },
  Review: {
    game: (parent) => db.games.find((game) => game.id === parent.game_id),
    author: (parent) =>
      db.authors.find((author) => author.id === parent.author_id),
  },
};

const server = new ApolloServer({
  typeDefs,
  resolvers,
});

const { url } = await startStandaloneServer(server, {
  listen: {
    port: 4000,
    hostname: "localhost",
  },
});

console.log(`🚀 Server ready at ${url}`);
