import express from 'express'

const app = express()

app.post('/login', (req,res) => {
	res.json({message : 'Login done'})
})

app.post('/register', (req,res) => {
	res.json({message : 'Register done'})
})

console.log('Jeang')

app.listen(8000, ()=>{console.log('Server on 8000')})