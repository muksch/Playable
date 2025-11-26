import Genre from '../components/Genre';

const Music = () => {
  const genres = [
    {
      id: 1,
      title: 'Rock',
      songs: 32,
      image: 'https://townsquare.media/site/366/files/2022/02/attachment-slash-20202.jpg',
    },
    {
      id: 2,
      title: 'Pop',
      songs: 11,
      image: 'https://static01.nyt.com/images/2018/12/30/arts/30yearend-pop2/merlin_147857643_8e0c5c65-4549-4946-b51d-49425b9dcf24-articleLarge.jpg',
    },
    {
      id: 3,
      title: 'Rap',
      songs: 65,
      image: 'https://upload.wikimedia.org/wikipedia/commons/2/2d/50_cent_en_concierto.jpg',
    },
  ];
  return (
    <div className="music">
      <h2>Genres</h2>
      {genres.map(({ id, title, songs, image }) => (
        <Genre key={id} id={id} title={title} songs={songs} image={image} />
      ))}
    </div>
  );
};

export default Music;
