const extractErrorFromMesage = (error) => {
    console.log("error message", error);
    if (!error) return null;

    const data = error.response?.data;

    if (data) {
        // 1. Array of errors: { error: [{ message: "..." }] }
        if (Array.isArray(data.error)) {
            return data.error.map((err) => err.message).join(", ");
        }

        // 2. Single string on 'error': { error: "Email already exists" }
        if (typeof data.error === "string") {
            return data.error;
        }

        // 3. Single string on 'message': { message: "Invalid credentials" }
        if (typeof data.message === "string") {
            return data.message;
        }

        // 4. Raw string response
        if (typeof data === "string") {
            return data;
        }
    }

    // True Axios network error (no response received from server)
    if (error.code === "ERR_NETWORK") {
        return "Network error, please check your connection";
    }

    return error.message || "An unexpected error occurred";
};

export default extractErrorFromMesage;


// const extractErrorFromMesage = (error) => {

//     console.log("error message", error)
//     if (!error) return null

//     if (error.response?.data) {
//         const data = error.response.data

//         if (data.error && Array.isArray(data.error)) {
//             return data.error.map((err => err.message)).join(",")
//         }

//         if (data.message) {
//             return data.message
//         }

//     }

//     if (!error.response) {
//         return "network error please check your connection"
//     }

//     if (error.message) {
//         return error.message
//     }



//     // Fallback to standard JS/Axios error message
//     return error.message || "An unexpected error occurred";
// }

// export default extractErrorFromMesage;