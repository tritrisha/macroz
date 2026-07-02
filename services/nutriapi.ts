const API_KEY=process.env.EXPO_PUBLIC_USDA_API_KEY;
const BASE_URL = "https://api.nal.usda.gov/fdc/v1";

export async function searchFoods(query: string) {
  const response = await fetch(
    `https://api.nal.usda.gov/fdc/v1/foods/search?query=${encodeURIComponent(
      query
    )}&pageSize=5&api_key=${API_KEY}`
  );

  const data = await response.json();

  return data.foods || [];
}

export async function getFoodDetails(fdcId: number) {
  try {
    const response = await fetch(
      `${BASE_URL}/food/${fdcId}?api_key=${API_KEY}`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch food details");
    }

    return await response.json();
  } catch (error) {
    console.error(error);
    return null;
  }
}