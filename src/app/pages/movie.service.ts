import { Injectable, signal } from '@angular/core';
import { Movie, Genre } from './movie.model';

@Injectable({ providedIn: 'root' })
export class MovieService {
  private readonly moviesSignal = signal<Movie[]>(this.generateMovies());

  getAll() { return this.moviesSignal(); }
  getById(id: number) { return this.moviesSignal().find(m => m.id === id); }
  getGenres(): Genre[] {
    const set = new Set<Genre>();
    this.moviesSignal().forEach(m => m.genres.forEach(g => set.add(g)));
    return Array.from(set).sort();
  }

  private generateMovies(): Movie[] {
    // Using well-known movie titles and public image URLs (Wikipedia/TMDB posters via image CDN proxies)
    // No API key is required since these are direct image URLs.
    const seed: Array<Partial<Movie> & { title: string; genres: Genre[]; year: number; overview: string; posterUrl: string; backdropUrl: string; runtimeMins: number; }> = [
      { title: 'The Dark Knight', year: 2008, genres: ['Action','Crime','Drama','Thriller'], runtimeMins: 152, overview: 'Batman faces the Joker, a criminal mastermind sowing chaos in Gotham.', posterUrl: 'https://image.tmdb.org/t/p/w342/qJ2tW6WMUDux911r6m7haRef0WH.jpg', backdropUrl: 'https://image.tmdb.org/t/p/w1280/hqkIcbrOHL86UncnHIsHVcVmzue.jpg' },
      { title: 'Inception', year: 2010, genres: ['Action','Sci-Fi','Thriller'], runtimeMins: 148, overview: 'A thief who steals corporate secrets through dream-sharing technology is given an inverse task of planting an idea.', posterUrl: 'https://image.tmdb.org/t/p/w342/edv5CZvWj09upOsy2Y6IwDhK8bt.jpg', backdropUrl: 'https://image.tmdb.org/t/p/w1280/s3TBrRGB1iav7gFOCNx3H31MoES.jpg' },
      { title: 'Interstellar', year: 2014, genres: ['Adventure','Drama','Sci-Fi'], runtimeMins: 169, overview: 'A team travels through a wormhole in space to ensure humanity’s survival.', posterUrl: 'https://image.tmdb.org/t/p/w342/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg', backdropUrl: 'https://image.tmdb.org/t/p/w1280/xJHokMbljvjADYdit5fK5VQsXEG.jpg' },
      { title: 'The Matrix', year: 1999, genres: ['Action','Sci-Fi'], runtimeMins: 136, overview: 'A hacker learns his world is a simulation and joins a rebellion against the machines.', posterUrl: 'https://image.tmdb.org/t/p/w342/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg', backdropUrl: 'https://image.tmdb.org/t/p/w1280/7u3pxc0K1wx32IleAkLv78MKgrw.jpg' },
      { title: 'Fight Club', year: 1999, genres: ['Drama','Thriller'], runtimeMins: 139, overview: 'An underground fight club evolves into something far more.', posterUrl: 'https://image.tmdb.org/t/p/w342/bptfVGEQuv6vDTIMVCHjJ9Dz8PX.jpg', backdropUrl: 'https://image.tmdb.org/t/p/w1280/rr7E0NoGKxvbkb89eR1GwfoYjpA.jpg' },
      { title: 'The Godfather', year: 1972, genres: ['Crime','Drama'], runtimeMins: 175, overview: 'The aging patriarch of an organized crime dynasty transfers control to his reluctant son.', posterUrl: 'https://image.tmdb.org/t/p/w342/3bhkrj58Vtu7enYsRolD1fZdja1.jpg', backdropUrl: 'https://image.tmdb.org/t/p/w1280/rSPw7tgCH9c6NqICZef4kZjFOQ5.jpg' },
      { title: 'Pulp Fiction', year: 1994, genres: ['Crime','Drama'], runtimeMins: 154, overview: 'The lives of two mob hitmen, a boxer, and others intertwine in violence and redemption.', posterUrl: 'https://m.media-amazon.com/images/M/MV5BYTViYTE3ZGQtNDBlMC00ZTAyLTkyODMtZGRiZDg0MjA2YThkXkEyXkFqcGc@._V1_.jpg', backdropUrl: 'https://image.tmdb.org/t/p/w1280/suaEOtk1N1sgg2MTM7oZd2cfVp3.jpg' },
      { title: 'The Shawshank Redemption', year: 1994, genres: ['Drama'], runtimeMins: 142, overview: 'Two imprisoned men bond over years, finding solace and eventual redemption.', posterUrl: 'https://image.tmdb.org/t/p/w342/q6y0Go1tsGEsmtFryDOJo3dEmqu.jpg', backdropUrl: 'https://image.tmdb.org/t/p/w1280/iNh3BivHyg5sQRPP1KOkzguEX0H.jpg' },
      { title: 'The Lord of the Rings: The Fellowship of the Ring', year: 2001, genres: ['Adventure','Fantasy'], runtimeMins: 178, overview: 'A meek Hobbit and eight companions set out to destroy a powerful ring.', posterUrl: 'https://image.tmdb.org/t/p/w342/6oom5QYQ2yQTMJIbnvbkBL9cHo6.jpg', backdropUrl: 'https://image.tmdb.org/t/p/w1280/hoL1yF4B5t31vS0ZfUQ3G1V1dGv.jpg' },
      { title: 'The Lord of the Rings: The Return of the King', year: 2003, genres: ['Adventure','Fantasy'], runtimeMins: 201, overview: 'Gandalf and Aragorn lead the World of Men against Sauron’s army.', posterUrl: 'https://image.tmdb.org/t/p/w342/rCzpDGLbOoPwLjy3OAm5NUPOTrC.jpg', backdropUrl: 'https://image.tmdb.org/t/p/w1280/8BPZO0Bf8TeAy8znF43z8soK3ys.jpg' },
      { title: 'Gladiator', year: 2000, genres: ['Action','Adventure','Drama'], runtimeMins: 155, overview: 'A former Roman General sets out to exact vengeance against the corrupt emperor.', posterUrl: 'https://upload.wikimedia.org/wikipedia/en/thumb/f/fb/Gladiator_%282000_film_poster%29.png/250px-Gladiator_%282000_film_poster%29.png', backdropUrl: 'https://image.tmdb.org/t/p/w1280/3WZTxpgscsmoUk81TuECXdFOD0R.jpg' },
      { title: 'Se7en', year: 1995, genres: ['Crime','Mystery','Thriller'], runtimeMins: 127, overview: 'Two detectives hunt a serial killer who uses the seven deadly sins as motives.', posterUrl: 'https://image.tmdb.org/t/p/w342/6yoghtyTpznpBik8EngEmJskVUO.jpg', backdropUrl: 'https://image.tmdb.org/t/p/w1280/ba4CpvnaxvAgff2jHiaqJrVpZJ5.jpg' },
      { title: 'Forrest Gump', year: 1994, genres: ['Drama','Romance'], runtimeMins: 142, overview: 'The presidencies of Kennedy and Johnson, Vietnam, and more through the eyes of Forrest.', posterUrl: 'https://image.tmdb.org/t/p/w342/saHP97rTPS5eLmrLQEcANmKrsFl.jpg', backdropUrl: 'https://image.tmdb.org/t/p/w1280/4f0QHfFMLzWBtUSjGqjyn0nQ0r5.jpg' },
      { title: 'The Lion King', year: 1994, genres: ['Animation','Adventure','Drama'], runtimeMins: 88, overview: 'Lion prince Simba and his father are targeted by his bitter uncle.', posterUrl: 'https://image.tmdb.org/t/p/w342/sKCr78MXSLixwmZ8DyJLrpMsd15.jpg', backdropUrl: 'https://image.tmdb.org/t/p/w1280/2EUAUIu5lHFlkj5FRryohlH6CRO.jpg' },
      { title: 'Spirited Away', year: 2001, genres: ['Animation','Fantasy','Adventure'], runtimeMins: 125, overview: 'A sullen ten-year-old girl wanders into a world ruled by gods, witches, and spirits.', posterUrl: 'https://image.tmdb.org/t/p/w342/dL11DBPcRhWWnJcFXl9A07MrqTI.jpg', backdropUrl: 'https://image.tmdb.org/t/p/w1280/Ab8mkHmkYADjU7wQiOkia9BzGvS.jpg' },
      { title: 'Joker', year: 2019, genres: ['Crime','Drama','Thriller'], runtimeMins: 122, overview: 'A failed comedian embarks on a downward spiral that leads to the creation of an iconic villain.', posterUrl: 'https://image.tmdb.org/t/p/w342/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg', backdropUrl: 'https://image.tmdb.org/t/p/w1280/n6bUvigpRFqSwmPp1m2YADdbRBc.jpg' },
      { title: 'Mad Max: Fury Road', year: 2015, genres: ['Action','Adventure','Sci-Fi'], runtimeMins: 120, overview: 'In a post-apocalyptic wasteland, a woman rebels against a tyrant in search for her homeland.', posterUrl: 'https://upload.wikimedia.org/wikipedia/en/6/6e/Mad_Max_Fury_Road.jpg', backdropUrl: 'https://image.tmdb.org/t/p/w1280/phszHPFVhPHhMZgo0fWTKBDQsJA.jpg' },
      { title: 'Parasite', year: 2019, genres: ['Drama','Thriller'], runtimeMins: 133, overview: 'Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy and poor.', posterUrl: 'https://image.tmdb.org/t/p/w342/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg', backdropUrl: 'https://image.tmdb.org/t/p/w1280/ApiBzeaa95TNYliSbQ8pJv4Fje7.jpg' },
      { title: 'The Avengers', year: 2012, genres: ['Action','Sci-Fi','Adventure'], runtimeMins: 143, overview: 'Earth’s mightiest heroes must come together to stop Loki.', posterUrl: 'https://image.tmdb.org/t/p/w342/RYMX2wcKCBAr24UyPD7xwmjaTn.jpg', backdropUrl: 'https://image.tmdb.org/t/p/w1280/hbn46fQaRmlpBuUrEiFqv0GDL6Y.jpg' },
      { title: 'Avatar', year: 2009, genres: ['Action','Adventure','Fantasy'], runtimeMins: 162, overview: 'A paraplegic Marine is dispatched to the moon Pandora on a mission.', posterUrl: 'https://image.tmdb.org/t/p/w342/kyeqWdyUXW608qlYkRqosgbbJyK.jpg', backdropUrl: 'https://image.tmdb.org/t/p/w1280/o0s4XsEDfDlvit5pDRKjzXR4pp2.jpg' },
      { title: 'Titanic', year: 1997, genres: ['Drama','Romance'], runtimeMins: 195, overview: 'A seventeen-year-old aristocrat falls in love with a kind but poor artist aboard the luxurious, ill-fated R.M.S. Titanic.', posterUrl: 'https://image.tmdb.org/t/p/w342/9xjZS2rlVxm8SFx8kPC3aIGCOYQ.jpg', backdropUrl: 'https://image.tmdb.org/t/p/w1280/6VmFqApQRyZZzmiGOQq2C92jyvH.jpg' }
    ];

    let idCounter = 1;
    return seed.map(s => ({
      id: idCounter++,
      rating: Math.round((6 + Math.random() * 4) * 10) / 10, // 6.0 - 10.0
      ...s,
      // Add fallback poster URL in case external URLs fail
      posterUrl: s.posterUrl || 'https://via.placeholder.com/342x513/333333/ffffff?text=No+Image',
      backdropUrl: s.backdropUrl || 'https://via.placeholder.com/1280x720/333333/ffffff?text=No+Image'
    } as Movie));
  }
}


