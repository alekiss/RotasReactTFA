import { useState } from "react"
import { getRandomMeal } from "../services/api"
import { Button, Card, CardContent, CardMedia, Typography } from "@mui/material"

const Home = () => {
  const [meal, setMeal] = useState<any>()

  const handleRandomMeal = async () => {
    const data = await getRandomMeal()
    setMeal(data.meals[0])
  } 

  return (
    <div style={{ padding: "20px"}}>
      <Typography variant="h4"> Random Meal</Typography>

      <Button onClick={handleRandomMeal} variant="contained">Gerar Receita Aleatória</Button>

      {meal ? (
        <Card>
          <CardMedia 
            component="img"
            height="200"
            image={meal.strMealThumb}
          />
          <CardContent>
            <Typography variant="h5">{meal.strMeal}</Typography>
            <Typography variant="body2">{meal.strInstructions}</Typography>
          </CardContent>
        </Card>
      ) : <Typography variant="h5">Clique no botão para gerar uma receita aleatória!</Typography>}
    </div>
  )
}

export default Home
