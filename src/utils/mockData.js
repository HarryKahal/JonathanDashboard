export const shuffleArray = (array) => {
  const newArray = [...array];
  return newArray.map((hotel) => ({
    ...hotel,
    price: hotel.price + Number((Math.random() * 40 - 20)),
    rating:
      hotel.name === "Your Hotel"
      ? Math.min(5, Number((hotel.rating + 0.5).toFixed(2)))
      : Math.min(5, Number((hotel.rating + Math.random() * 0.2).toFixed(2)))
  }));
};
