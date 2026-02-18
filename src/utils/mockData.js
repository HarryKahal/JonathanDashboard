export const shuffleArray = (array) => {
  const newArray = [...array];
  return newArray.map((hotel) => ({
    ...hotel,
    price: hotel.price, // ±20
    rating:
      hotel.name === "Your Hotel"
        ? Number(hotel.rating + 0.5).toFixed(2) // 
        : Number((hotel.rating + (Math.random() * 0.4 - 0.2)).toFixed(2)), //
  }));
};
