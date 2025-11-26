const Genre = ({ id, title, songs, image }) => {
  console.log('imgin');
  const handleClick = () => {
    console.log(id);
  };
  return (
    <div className="genre" onClick={handleClick}>
      <div className="genre-image">
        <img src={image} alt={title} />
      </div>
      <p className="genre-title">{title}</p>
      <p className="songs">
        <span>{songs}</span> Number Of Songs
      </p>
    </div>
  );
};

export default Genre;
