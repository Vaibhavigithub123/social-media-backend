const z = require("zod");


//zod schema for user registration
 const userSchema = z.object({
  username: z.string(),
  name: z.string(),
  age: z.coerce.number(),
  email: z.string(),
  password: z.string(),
});


const loginSchema = z.object({
  email: z.string(),
  password: z.string().min(1),
})

module.exports = { userSchema, loginSchema };
