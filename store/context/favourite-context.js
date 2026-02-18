const { createContext, useState } = require("react");

export const FavouriteContext = createContext({
  id: [],
  addFavorite: (id) => {},
  removeFavourite: (id) => {},
});

function FavouriteContextComponent({ children }) {
  const [favouriteIds, setFavouriteIds] = useState([]);
  function addFavorite(id) {
    setFavouriteIds((pre) => [...pre, id]);
  }
  function removeFavourite(id) {
    setFavouriteIds((prev) => prev.filter((lId) => lId != id));
  }
  const value = {
    id: favouriteIds,
    addFavorite: addFavorite,
    removeFavourite: removeFavourite,
  };
  return (
    <FavouriteContext.Provider value={value}>
      {children}
    </FavouriteContext.Provider>
  );
}

export default FavouriteContextComponent;
