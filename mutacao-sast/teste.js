// MUTACAO DE TESTE do SAST da esteira (roqueos-ecosystem, E1): falha alta plantada de proposito
// num branch de teste que nunca entra na main. Nao e codigo do app.
import express from 'express'
import { exec } from 'node:child_process'

const app = express()
app.get('/calc', (req, res) => {
  res.send(String(eval(req.query.expr)))
})
app.get('/run', (req, res) => {
  exec('ls ' + req.query.dir, (e, o) => res.send(o))
})
export default app
