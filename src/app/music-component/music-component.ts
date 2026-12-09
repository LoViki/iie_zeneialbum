/*
 * File: music-component.ts - based on "https://szit.hu/doku.php?id=oktatas:web:feladatok:kliens#feladat_0113"
* Author: Lovas Viktor
* Copyright: 2026, Lovas Viktor
* Group: Szoft II-E
* Date: 2026-12-08
* Github: https://github.com/LoViki
* Licenc: MIT
*/

import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-music-component',
  styleUrl: './music-component.css',
  templateUrl: './music-component.html',
})
export class MusicComponent {

  albumok = [
    { eloado: 'Pink Floyd', cim: 'The Dark Side of the Moon', ev: 1973, mufaj: 'Progressive Rock', hossz: 43 },
    { eloado: 'Michael Jackson', cim: 'Thriller', ev: 1982, mufaj: 'Pop', hossz: 42 },
    { eloado: 'Miles Davis', cim: 'Kind of Blue', ev: 1959, mufaj: 'Jazz', hossz: 45 },
    { eloado: 'The Beatles', cim: 'Abbey Road', ev: 1969, mufaj: 'Rock', hossz: 47 },
    { eloado: 'Queen', cim: 'A Night at the Opera', ev: 1975, mufaj: 'Rock', hossz: 43 },
    { eloado: 'Adele', cim: '21', ev: 2011, mufaj: 'Pop', hossz: 48 },
    { eloado: 'Kendrick Lamar', cim: 'To Pimp a Butterfly', ev: 2015, mufaj: 'Hip Hop', hossz: 79 },
    { eloado: 'Led Zeppelin', cim: 'Led Zeppelin IV', ev: 1971, mufaj: 'Hard Rock', hossz: 42 }
  ];

  get osszesHossz(): number {
    return this.albumok.reduce((osszeg, album) => osszeg + album.hossz, 0);
  }
}
