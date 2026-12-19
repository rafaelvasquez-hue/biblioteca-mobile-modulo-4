import { Injectable } from '@angular/core';
import { ApplicationSettings } from '@nativescript/core';
@Injectable({ providedIn: 'root' })
export class SettingsService {
  getUsername(): string { return ApplicationSettings.getString('username', 'Invitado'); }
  saveUsername(name: string): void { ApplicationSettings.setString('username', name.trim()); }
}
