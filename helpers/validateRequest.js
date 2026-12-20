//zod middleware function to run on every route

const {ZodError}  = require("zod");

const ValidationSource = Object.freeze({
  BODY: "body",
  QUERY: "query",
  HEADER: "headers",
  PARAM: "params",
});


//middleware function to validate request body, query, headers or params based on the schema provided
//it takes two arguments, schema as your zod schema and source (default is body) as it will come from our reqest like req.body, req.params
//it returns a middleware function that validates the request based on the schema and source provided
//if validation fails it sends a 400 response with error message
//if validation passes it calls next() to move to the next middleware or route handler
const validateRequest = (schema, source=ValidationSource.BODY) =>{
    return (req,res,next)=>{
        try{
          const data = schema.parse(req[source]); //req[source] picks the data to check & schema.parse(...) validates it. If it's valid, you get back clean data, and zod converts types where the schema says so
          Object.assign(req[source], data); //Object.assign(req[source], data) copies the cleaned values back onto the request, so your controller sees age as the number 25, not the string "25".
          next();
        }catch(err){
          if (err instanceof ZodError) {
            const message = err.issues.map((e) => e.message).join(", "); //, it joins all messages into one string and replies with 400
            return res
              .status(400)
              .json({ message: "Invalid input", error: message });
          }
          next(err); //For any other error it calls next(err), which sends it to your global error handler.
        }
    }
}

module.exports = {validateRequest, ValidationSource};