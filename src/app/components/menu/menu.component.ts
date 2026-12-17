import { Component, EventEmitter, Input, Output, ChangeDetectionStrategy } from '@angular/core';
import { RestoCategorie } from '../../interfaces';
import { UpperCasePipe } from '@angular/common';
import { IonItem, IonLabel, IonList } from '@ionic/angular/standalone';

@Component({
    selector: 'app-menu-categories',
    imports: [UpperCasePipe, IonList, IonItem, IonLabel],
    templateUrl: './menu.component.html',
    changeDetection: ChangeDetectionStrategy.Eager,
    styleUrl: './menu.component.scss'
})
export class MenuCategoriesComponent {
  @Input() categories!: RestoCategorie[];
  @Output() selectedEvent: EventEmitter<string> = new EventEmitter();
}