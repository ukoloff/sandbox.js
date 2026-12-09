import cluster from 'node:cluster'
import { availableParallelism } from 'node:os'
import worker from './worker.js'
import watch from './watch.js'
import './env.js'

if (cluster.isPrimary) {
  const numCPUs = parseInt(process.env.WORKERS) || availableParallelism()
  console.log(`MAIN[${numCPUs}]: ${process.pid}`)
  for (let i = 0; i < numCPUs; i++) {
    cluster.fork();
  }
  cluster.on('exit', Restart)

  if (process.env.DEV) {
    watch()
  }

} else {
  console.log("WORKER:\t", process.pid)
  worker()
}

function Restart(worker, code, signal) {
  console.log("RIP:\t", worker.process.pid)
  cluster.fork()
}
