import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

import { Encounter } from '../models';
import { MONSTERS } from '../constants';

@Component({
  selector: 'app-randomizer',
  imports: [],
  template: `
    <div class="h-screen flex flex-col items-center justify-center gap-4 py-2">
      @let encounterRef = encounter();

      @if (encounterRef) {
        @let monster = encounterRef.monster;
        <div class="flex flex-col items-center">
          <span class="text-3xl">{{ encounterRef.amount }} {{ monster.name }}</span>
          <i>{{ monster.book }} on page {{ monster.pageNumber }}</i>
        </div>

        <button
          (click)="createEncounter()"
          class="text-xl cursor-pointer"
        >
          Create New Encounter
        </button>
      } @else {
        <button
          (click)="createEncounter()"
          class="text-3xl cursor-pointer"
        >
          Roll Initiative
        </button>
      }
    <div>
  `,
  styles: ``,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Randomizer {
  readonly encounter = signal<Encounter | null>(null);

  createEncounter(): void {
    const monster = MONSTERS[Math.floor(Math.random() * MONSTERS.length)];
    const amount = Math.floor(Math.random() * (15 - 1 + 1)) + 1;

    this.encounter.set({ monster, amount });
  }
}
