const config = require("./config/config");
const express = require("express");
const routes = require("./frameworks/webserver/routes/routes");
const server = require("./frameworks/webserver/server");
const postgresConnection = require("./frameworks/database/postgres/connection");
const expressConfig = require("./frameworks/webserver/express");
const errorHandler = require("./frameworks/webserver/middleware/error-handler");

// Controllers
const userController = require("./controllers/user-controller");
const postController = require("./controllers/post-controller");
const commentController = require("./controllers/comment-controller");

// Repositories
const userRepository = require("./frameworks/database/postgres/repositories/user-repository");
const postRepository = require("./frameworks/database/postgres/repositories/post-repository");
const commentRepository = require("./frameworks/database/postgres/repositories/comment-repository");

// Models
const userModel = require("./frameworks/database/postgres/models/users");
const postModel = require("./frameworks/database/postgres/models/posts");
const commentModel = require("./frameworks/database/postgres/models/comments");
const tagModel = require("./frameworks/database/postgres/models/tags");
const postTagModel = require("./frameworks/database/postgres/models/post-tags");

(async () => {
  // DEFINE EXPRESS
  const app = express();

  expressConfig(app);

  // RUN SEQUELIZE
  const sequelize = postgresConnection(config);

  /*===================================================IMPORT========================================================== */
  // USE CASES
  const indexUser = require("./use-cases/user/index-user");
  const showUser = require("./use-cases/user/show-user");
  const createUser = require("./use-cases/user/create-user");
  const updateUser = require("./use-cases/user/update-user");
  const destroyUser = require("./use-cases/user/destroy-user");

  const indexPost = require("./use-cases/post/index-post");
  const showPost = require("./use-cases/post/show-post");
  const createPost = require("./use-cases/post/create-post");
  const updatePost = require("./use-cases/post/update-post");
  const destroyPost = require("./use-cases/post/destroy-post");

  const indexComment = require("./use-cases/comment/index-comment");
  const createComment = require("./use-cases/comment/create-comment");
  const destroyComment = require("./use-cases/comment/destroy-comment");

  /*===================================================DEFINE========================================================== */
  // MODELS
  const models = {
    sequelize,
    user: userModel(sequelize),
    post: postModel(sequelize),
    comment: commentModel(sequelize),
    tag: tagModel(sequelize),
    postTag: postTagModel(sequelize),
  };

  // ASSOCIATIONS
  Object.keys(models).forEach((modelName) => {
    if (models[modelName].associate) {
      models[modelName].associate(models);
    }
  });

  // REPOSITORIES
  const repositories = {
    userRepository: userRepository(models),
    postRepository: postRepository(models),
    commentRepository: commentRepository(models),
  };

  // USE CASES
  const useCases = {
    indexUser: indexUser(repositories),
    showUser: showUser(repositories),
    createUser: createUser(repositories),
    updateUser: updateUser(repositories),
    destroyUser: destroyUser(repositories),
    indexPost: indexPost(repositories),
    showPost: showPost(repositories),
    createPost: createPost(repositories),
    updatePost: updatePost(repositories),
    destroyPost: destroyPost(repositories),
    indexComment: indexComment(repositories),
    createComment: createComment(repositories),
    destroyComment: destroyComment(repositories),
  };

  // CONTROLLERS
  const controllers = {
    userController: userController(useCases),
    postController: postController(useCases),
    commentController: commentController(useCases),
  };

  // DEFINE ROUTES
  routes(app, controllers);

  // ERROR HANDLER
  app.use(errorHandler);

  // RUN SERVER
  server(app);
})();
