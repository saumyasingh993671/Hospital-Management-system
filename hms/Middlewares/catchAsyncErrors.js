/**
 * -----------------------------------------
 * catchAsyncErrors
 * -----------------------------------------
 * A higher-order function (middleware) to handle asynchronous errors in Express routes/controllers.
 * This helps avoid repetitive try-catch blocks in each async function.
 *
 * @param {Function} theFunction - The async function (controller/middleware) to wrap.
 * @returns {Function} - A new function that handles any rejected Promise (errors) automatically.
 */

export const catchAsyncErrors = (theFunction) => {
    // Return a new middleware function with (req, res, next) signature
    return (req, res, next) => {
        // Execute the async function and wrap it with Promise.resolve
        // If the function throws an error, catch it and pass it to next()
        Promise.resolve(theFunction(req, res, next)).catch(next);
    };
};
