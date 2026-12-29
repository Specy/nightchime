/**
 * "Songs with similar names" on a song's page: the other versions of the song, by their titles, for a
 * person to go through (the service's `public.songs.similar`, which compares them). Read as "More by"
 * is (./moreBy.ts): by the server with the page it renders, so that search engines follow its links
 * too, and by the page itself for a song opened inside the App, both with the same input.
 */
import type { LibrarySong, LibrarySongPage } from '../contract';

/** The read of the songs like `song`: its title, which the page has, and the song to leave out. */
export function similarInput(song: Pick<LibrarySong, 'id' | 'title'>) {
  return { title: song.title, except: song.id };
}

/** The songs like the page's that it shows: not those it lists already, its original and its Remixes. */
export function similarOf(
  songs: readonly LibrarySong[],
  page: Pick<LibrarySongPage, 'editedFrom' | 'remixes'>
): readonly LibrarySong[] {
  const listed = new Set(page.remixes.songs.map((song) => song.id));
  if (page.editedFrom !== null) listed.add(page.editedFrom.id);
  return songs.filter((song) => !listed.has(song.id));
}

/** The songs like the song `song`, as last read. */
export interface SimilarRead {
  readonly song: string;
  readonly songs: readonly LibrarySong[];
}
