export const API_URL = "https://www.themealdb.com/api/json/v1/1"

export const getRandomMeal = async () => {
    const response = await fetch(`${API_URL}/random.php`)
    return response.json()
}

export const searchMeals = async (query: string) => {
    const response = await fetch(`${API_URL}/search.php?s=${query}`)
    return response.json()
}

export const getMealById = async (id: string) => {
    const response = await fetch(`${API_URL}/lookup.php?i=${id}`)
    return response.json()
}