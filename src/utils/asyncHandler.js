// Database can use try catch or it can use promises

// Promises
const asyncHandler = (requestHandler) => {
  (req, res, next) => {
    Promise.resolve(requestHandler(req, res, next)).catch((err) => next(err));
  };
};

export { asyncHandler };

// Try Catch
// Use higher order function to handle async errors in express routes. This will help us to avoid writing try catch in every route handler. We can use this function as a middleware in our routes. It will catch any error thrown in the route handler and pass it to the error handling middleware.
// const asyncHandler = (fn) => async (err,req, res, next) => {
//     try {
//         await fn(req, res, next);
//     } catch (error) {
//         res.status(err.code || 500).json({
//             success:false,
//             m essage: error.message });
//     }
// }
