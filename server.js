const express = require('express')
const app = express()

app.use(express.json())

const animes =  [
  { id: 1, title: 'Bleach', genre: 'Action', episodes: 366, rating: 8.2, status: 'Completed' },
  { id: 2, title: 'Naruto', genre: 'Action', episodes: 220, rating: 8.3, status: 'Completed' },
  { id: 3, title: 'Attack on Titan', genre: 'Dark Fantasy', episodes: 87, rating: 9.0, status: 'Completed' },
  { id: 4, title: 'Death Note', genre: 'Thriller', episodes: 37, rating: 9.0, status: 'Completed' },
  { id: 5, title: 'One Piece', genre: 'Adventure', episodes: 1000, rating: 9.0, status: 'Ongoing' },
  { id: 6, title: 'Demon Slayer', genre: 'Action', episodes: 44, rating: 8.7, status: 'Ongoing' },
  { id: 7, title: 'Fullmetal Alchemist', genre: 'Adventure', episodes: 64, rating: 9.1, status: 'Completed' },
  { id: 8, title: 'Hunter x Hunter', genre: 'Action', episodes: 148, rating: 9.1, status: 'Completed' }
]


app.get('/api/anime',(req,res)=>{
    const { genre,status,rating } = req.query

    let result = animes

    if(genre){
        result = result.filter(a => a.genre.toLowerCase() === genre.toLowerCase())
    }

    if(status){
        result = result.filter(a => a.status.toLowerCase() === status.toLowerCase())
    }

    if(rating){
        result = result.filter(a => a.rating.toLowerCase() === rating.toLowerCase())
    }

    res.json(result)

})

app.listen(3000, () => {
  console.log('http://localhost:3000')
})