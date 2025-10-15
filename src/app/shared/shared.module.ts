import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DesarrolladorMayusculaPipe } from '../desarrollador-mayuscula-pipe';

@NgModule({
  // Standalone pipes should be imported, not declared or exported.
  imports: [CommonModule, DesarrolladorMayusculaPipe],
  exports: [DesarrolladorMayusculaPipe]
})
export class SharedModule {}
