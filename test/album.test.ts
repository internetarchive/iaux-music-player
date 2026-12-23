import { expect } from '@open-wc/testing';

import { Album } from '../src/models/album';
import type { PlaylistTrack } from '../src/models/track';

/** An item with one original audio file and the files derived from it */
function buildItem(original: string) {
  return {
    metadata: { identifier: 'an-item' },
    files: [
      { name: original, source: 'original' },
      { name: 'song.mp3', source: 'derivative', original },
      { name: 'song_sample.mp3', source: 'derivative', original },
      { name: 'song.png', source: 'derivative', original },
    ],
  };
}

function buildPlaylist(orig: string) {
  return [
    { title: 'Song', orig, image: '', duration: 60, sources: [] },
  ] as unknown as PlaylistTrack[];
}

describe('Album tracks', () => {
  const originals = {
    'an extension the audio check knows': 'song.flac',
    'an .aif extension': 'song.aif',
    'no extension': 'a name with no extension',
  };

  Object.entries(originals).forEach(([description, original]) => {
    it(`builds a track from an original with ${description}`, () => {
      const album = new Album(buildItem(original), buildPlaylist(original));

      const [track] = album.tracks;
      expect(track.name).to.equal(original);
      expect(track.title).to.equal('Song');
      expect(track.details?.fullMp3?.name).to.equal('song.mp3');
      expect(track.details?.sampleMp3?.name).to.equal('song_sample.mp3');
      expect(album.images.length).to.equal(0);
    });
  });

  it('keeps a playlist track whose file is not in the item', () => {
    const album = new Album(buildItem('song.flac'), buildPlaylist('gone.flac'));

    expect(album.tracks.length).to.equal(1);
    expect(album.tracks[0].title).to.equal('Song');
  });

  it('ignores a sample of a file that is not a track', () => {
    const item = {
      metadata: { identifier: 'an-item' },
      files: [
        { name: 'x_sample.mp3', source: 'derivative', original: 'x.dat' },
      ],
    };

    expect(() => new Album(item, [])).to.not.throw();
  });
});
