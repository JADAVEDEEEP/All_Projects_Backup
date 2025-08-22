const http = require('http')
const taskhandler = require('./Chatgpttask')

const task = http.createServer(taskhandler)

task.listen(3000)