export const validateJoiSchema = (joiSchema) => {
  return (req, res, next) => {
    const { value, error } = joiSchema.validate(req.body, {
      abortEarly: false,
    });
    if (error) {
      return res
        .status(400)
        .json({ error: error.details.map((d) => d.message) });
    }
    req.body = value;
    next();
  };
};

