import { watch } from 'chokidar'
import cluster from 'node:cluster'
import { setTimeout } from 'node:timers/promises'

export default function dev() {
  watch(import.meta.dirname, { ignoreInitial: true })
    .on('all', changed)
}

var state = 0

function changed() {
  switch (state) {
    case 0:
      state = 1
      setTimeout(100)
        .then($ => state = 0)
      for (var w of Object.values(cluster.workers)) {
        w.kill()
      }
    case 1:
  }
}
