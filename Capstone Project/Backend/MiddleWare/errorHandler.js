export const errorHandler = (erro, req, res, next) => {
    const status = erro.statusCode || 500

    // full details stay in the server logs, never in the response
    console.error(erro)
    // in production, don't show internal error text for server errors
    const message = status === 500 && process.env.NODE_ENV === 'production'
        ? 'Something went wrong'
        : erro.message || 'Something went wrong'

    res.status(status).json({
        success: false,
        status,
        message,
    })
    next(erro)
}