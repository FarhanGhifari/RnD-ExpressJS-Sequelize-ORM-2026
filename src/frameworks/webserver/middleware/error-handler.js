const {
  ValidationError,
  UniqueConstraintError,
  ForeignKeyConstraintError,
  DatabaseError,
} = require("sequelize");

const errorHandler = (err, req, res, next) => {
  // 1. Handle Model Validations & Unique Constraint Errors dari Sequelize
  if (err instanceof ValidationError || err instanceof UniqueConstraintError) {
    const messages = err.errors ? err.errors.map((e) => ({
      field: e.path,
      message: e.message,
    })) : [err.message];

    return res.status(400).json({
      status: "failed",
      message: "Validasi data gagal",
      errors: messages,
    });
  }

  // 2. Handle Foreign Key Constraint Errors (misal user_id / post_id tidak ditemukan)
  if (err instanceof ForeignKeyConstraintError) {
    return res.status(400).json({
      status: "failed",
      message: "Data referensi tidak ditemukan (Foreign key constraint error)",
      detail: err.detail || err.message,
    });
  }

  // 3. Handle Generic Database Query Errors
  if (err instanceof DatabaseError) {
    return res.status(400).json({
      status: "failed",
      message: "Database query error",
      detail: err.message,
    });
  }

  // 4. Handle Custom HTTP Errors (dengan statusCode)
  if (err.statusCode) {
    const response = {
      status: err.statusCode >= 500 ? "error" : "failed",
      message: err.message,
    };

    if (err.errors && Array.isArray(err.errors)) {
      response.errors = err.errors;
    }

    return res.status(err.statusCode).json(response);
  }

  // 5. Handle Unexpected Server Errors
  console.error("Unexpected error:", err);
  return res.status(500).json({
    status: "error",
    message: "Internal server error",
  });
};

module.exports = errorHandler;
