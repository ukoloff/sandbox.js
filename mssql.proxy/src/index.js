import cluster from 'node:cluster'
import { availableParallelism } from 'node:os'
import worker from './worker.js'
import './env.js'

if (cluster.isPrimary) {
  const numCPUs = parseInt(process.env.WORKERS) || availableParallelism()
  console.log(`MAIN[${numCPUs}]: ${process.pid}`)
  for (let i = 0; i < numCPUs; i++) {
    cluster.fork();
  }
  cluster.on('exit', Restart)
} else {
  console.log("WORKER:", process.pid)
  worker()
}

function Restart(worker, code, signal) {
  console.log("RIP:", worker.process.pid)
  cluster.fork()
}
