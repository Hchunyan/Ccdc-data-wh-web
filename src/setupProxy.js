const createProxyMiddleware = require('http-proxy-middleware')
module.exports = function (app) {
  app.use(
    createProxyMiddleware('/datawhapi', {
      target: 'http://192.168.0.105:9041/datawhapi',
      changeOrigin: true,
      pathRewrite: {
        '^/datawhapi': ''
      }
    })
  )
}