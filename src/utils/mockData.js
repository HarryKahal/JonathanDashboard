export const shuffleArray = (array) => {
  const newArray = [...array];
  return newArray.map((hotel) => ({
    ...hotel,
    price: Number(hotel.price + Number((Math.random() * 40 - 20))).toFixed(0),
    rating:
      hotel.name === "Jeff & Jonathan"
      ? Math.min(5, Number((hotel.rating + 0.5).toFixed(2)))
      : Math.min(5, Number((hotel.rating + Math.random() * 0.2).toFixed(2)))
  }));
};
