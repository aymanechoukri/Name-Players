const playres = [
  {
    category: 'atack',
    player: 'Vini jr.',
    img: 'src="Vini Jr..png" alt="Mbappe" width="100"'
  },

  {
    category: 'atack',
    player: 'Mbappe',
    img: 'src="Mbappé.png" alt="Mbappe" width="100"'
  },


  {
    category: 'center',
    player: 'Valverde',
    img: 'src="Valverde.png" alt="Mbappe" width="100"'
  },

  {
    category: 'center',
    player: 'Tchouameni',
    img: 'src="Tchouaméni.png" alt="Mbappe" width="100"'
  },

  {
    category: 'center',
    player: 'Arda Guler',
    img: 'src="Güler.png" alt="Mbappe" width="100"'
  },

  {
    category: 'center',
    player: 'Bellingham',
    img: 'src="Bellingham.png" alt="Mbappe" width="100"'
  },

  {
    category: 'center',
    player: 'Camavinga',
    img: 'src="Camavinga.png" alt="Mbappe" width="100"'
  },

  {
    category: 'defonce',
    player: 'E.Militao',
    img: 'src="Éder Militão.png" alt="Mbappe" width="100"'
  },

  {
    category: 'defonce',
    player: 'Huijsen',
    img: 'src="Huijsen.png" alt="Mbappe" width="100"'
  },

  {
    category: 'defonce',
    player: 'A.Carreras',
    img: 'src="Álvaro Carreras.png" alt="Mbappe" width="100"'
  },

  {
    category: 'gardain',
    player: 'Courtois',
    img: 'src="Courtois.png" alt="Mbappe" width="100"'
  },
];

const selectorsPost = document.querySelector(".selectors-post");
const cardsPost = document.querySelector(".cards-post");

function playersFotball(genre) {
  const playersFotball =
    genre === "all"
      ? playres
      : playres.filter(
          ({ category }) => category === genre
        );
        return playersFotball
        .map(({player, img}) => {
          return `<div class="card">
                      <img ${img}>
                      <h3>${player}</h3>
                  </div>`;
        })
        .join(" ")
}

selectorsPost.addEventListener("change", () => {
  cardsPost.innerHTML = playersFotball(selectorsPost.value)
});