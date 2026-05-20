import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"
import { getMealById } from "../services/api"
import { Card, CardContent, CardMedia, CircularProgress, Typography } from "@mui/material"

const MealDetails = () => {
  const { id } = useParams()
  const [meal, setMeal] = useState<any>(null)

  useEffect(() => {
    fetchMealDetails()
  }, [id])

  const fetchMealDetails = async () => {
    const data = await getMealById(id!)
    setMeal(data.meals[0])
  }

  if (!meal) return <CircularProgress aria-label="Loading…" sx={{ display: "flex", justifyContent: "center", alignItems: "center" }} />

  return (
    <Card>
      <CardMedia
        component="img"
        height="400"
        image={meal.strMealThumb}
        alt={meal.strMeal}
      />
      <CardContent>
        <Typography variant="h4">{meal.strMeal}</Typography>
        <Typography variant="body1">{meal.strInstructions}</Typography>
      </CardContent>
    </Card>
  )
}

export default MealDetails
