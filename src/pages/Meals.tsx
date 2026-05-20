import { useState } from "react"
import { searchMeals } from "../services/api"
import { Card, CardContent, CardMedia, Grid, TextField, Typography } from "@mui/material"
import { useNavigate } from "react-router-dom"

const Meals = () => {
  const [meals, setMeals] = useState<any[]>([])
  const navigate = useNavigate()

  const handleSearch = async (event: any) => {
    const value = event.target.value
    if (value.length < 2) return;

    const data = await searchMeals(value)
    setMeals(data.meals || [])
  }

  return (
    <div style={{ padding: '20px' }}>
      <Typography variant="h4">Search Meals</Typography>

      <TextField
        id="outlined-basic" label="Search..." variant="outlined" fullWidth sx={{ mt: "10px" }} onChange={handleSearch} />

      <Grid container spacing={2} sx={{ mt: "40px" }}>
        {meals.map((meal) => (
          <Grid>
            <Card onClick={() => navigate(`/meals/${meal.idMeal}`)} sx={{ cursor: "pointer" }}>
              <CardMedia 
                component="img"
                height="200"
                image={meal.strMealThumb}
              />
              <CardContent>
                <Typography variant="h5">{meal.strMeal}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </div>
  )
}

export default Meals
