import { Component } from '@angular/core';
import { SettingsService } from '../services/settings.service';
@Component({ selector: 'ns-settings', template: `
<ScrollView><StackLayout class="content">
  <Label text="Configuración" class="heading"></Label>
  <StackLayout class="card">
    <Label text="Mi perfil" class="section"></Label>
    <Label [text]="'Usuario guardado: ' + savedName" class="muted" textWrap="true"></Label>
    <Label text="Nombre de usuario" class="field-label"></Label>
    <TextField [(ngModel)]="name" hint="Escribe tu nombre" maxLength="60" class="field"></TextField>
    <Button text="Guardar cambios" class="primary" (tap)="save()"></Button>
    <Label [text]="message" class="notice" textWrap="true"></Label>
  </StackLayout>
</StackLayout></ScrollView>` })
export class SettingsComponent {
  name: string; savedName: string; message = '';
  constructor(private settings: SettingsService) { this.savedName = this.name = settings.getUsername(); }
  save(): void {
    if (!this.name.trim()) { this.message = 'Escribe un nombre válido.'; return; }
    this.settings.saveUsername(this.name); this.savedName = this.settings.getUsername(); this.name = this.savedName; this.message = 'Nombre guardado en el dispositivo.';
  }
}
