const path = require("path");

module.exports = {
    entry: {
        app: './src/main.js'
    },
    output: {
        filename: 'main.js',
        path: path.resolve(__dirname, 'dist'),
    },
    mode: 'development',
    devtool: 'inline-source-map',
    devServer: {
        static: [
            {
                directory: path.join(__dirname, 'src'),
                publicPath: '/'
            },
            {
                directory: path.join(__dirname, 'src/assets'),
                publicPath: '/assets'
            }
        ],
        compress: true,
        port: 8080,
        hot: true
    },
    resolve: {
        extensions: ['.js']
    }
}