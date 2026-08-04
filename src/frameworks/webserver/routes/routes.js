const routes = (app, controllers) => {
  const { userController, postController, commentController } = controllers;

  // USERS
  app.get("/api/v1/users", userController.index);
  app.get("/api/v1/users/:id", userController.show);
  app.post("/api/v1/users", userController.create);
  app.put("/api/v1/users/:id", userController.update);
  app.delete("/api/v1/users/:id", userController.destroy);

  // POSTS
  app.get("/api/v1/posts", postController.index);
  app.get("/api/v1/posts/:id", postController.show);
  app.post("/api/v1/posts", postController.create);
  app.put("/api/v1/posts/:id", postController.update);
  app.delete("/api/v1/posts/:id", postController.destroy);

  // COMMENTS
  app.get("/api/v1/comments", commentController.index);
  app.post("/api/v1/comments", commentController.create);
  app.delete("/api/v1/comments/:id", commentController.destroy);
};

module.exports = routes;
