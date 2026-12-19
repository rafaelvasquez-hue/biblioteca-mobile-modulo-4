import { Component } from '@angular/core';
import { ImageSource, knownFolders, path, Utils } from '@nativescript/core';
import * as camera from '@nativescript/camera';
import { shareImage, shareText } from '@nativescript/social-share';
import { GoogleMap, Marker } from '@nativescript/google-maps';
import { NotificationsService } from '../services/notifications.service';

@Component({
  selector: 'ns-native-tools',
  template: `
  <ScrollView><StackLayout class="content">
    <Label automationText="modulo4-heading" text="Funciones nativas" class="heading"></Label>
    <Label text="Proyecto del Módulo 4" class="muted"></Label>
    <StackLayout class="card">
      <Label text="Notificaciones Firebase" class="book-title"></Label>
      <Label [text]="notifications.status$ | async" textWrap="true" class="muted"></Label>
      <Button automationText="firebase-activate" text="Activar Firebase / obtener token" class="primary" (tap)="notifications.activate()"></Button>
      <StackLayout *ngIf="notifications.token$ | async as token">
        <Label text="Token FCM del dispositivo" class="field-label"></Label>
        <TextView [text]="token" [editable]="false" height="110" class="field"></TextView>
        <Button text="Copiar token" (tap)="notifications.copyToken()" class="secondary"></Button>
      </StackLayout>
      <Label text="Última notificación recibida" class="field-label"></Label>
      <Label [text]="(notifications.lastMessage$ | async) || 'Todavía no se recibió una notificación.'" textWrap="true" class="notice"></Label>
    </StackLayout>
    <StackLayout class="card">
      <Label text="Compartir una recomendación" class="book-title"></Label>
      <TextField automationText="recommendation" [(ngModel)]="recommendation" hint="Escribe una recomendación" class="field"></TextField>
      <Button automationText="share-text" text="Compartir texto" class="primary" (tap)="shareRecommendation()"></Button>
      <Image src="~/assets/tarjeta-biblioteca.png" height="160" stretch="aspectFit"></Image>
      <Button automationText="share-image" text="Compartir imagen de Biblioteca Mobile" class="secondary" (tap)="shareCard()"></Button>
    </StackLayout>
    <StackLayout class="card">
      <Label text="Fotografía de una lectura" class="book-title"></Label>
      <Button automationText="take-photo" text="Tomar fotografía" class="primary" (tap)="takePhoto()"></Button>
      <Image *ngIf="photo" [src]="photo" height="220" stretch="aspectFit"></Image>
      <Button *ngIf="photo" text="Compartir fotografía" class="secondary" (tap)="sharePhoto()"></Button>
      <Label [text]="photoStatus" textWrap="true" class="muted"></Label>
    </StackLayout>
    <StackLayout class="card">
      <Label text="Biblioteca de referencia" class="book-title"></Label>
      <Label text="Biblioteca Nacional del Perú • San Borja, Lima" textWrap="true" class="muted"></Label>
      <Button automationText="open-map" [isEnabled]="false" [text]="showMap ? 'Ocultar mapa' : 'Abrir Google Maps'" class="primary" (tap)="toggleMap()"></Button>
      <Button text="Ver ubicacion en Google Maps" class="secondary" (tap)="openExternalMap()"></Button>
      <MapView *ngIf="showMap" height="300" [lat]="latitude" [lng]="longitude" [zoom]="15" (ready)="mapReady($event)"></MapView>
      <Label [text]="mapStatus" textWrap="true" class="muted"></Label>
    </StackLayout>
  </StackLayout></ScrollView>
  `
})
export class NativeToolsComponent {
  recommendation = '¡Te recomiendo explorar el catálogo de Biblioteca Mobile!';
  photo?: ImageSource;
  photoStatus = 'Captura una foto del libro que estás leyendo.';
  showMap = false;
  mapStatus = 'Abre el mapa para visualizar el marcador.';
  readonly latitude = -12.087239;
  readonly longitude = -77.004819;
  private marker?: Marker;

  constructor(public readonly notifications: NotificationsService) {}

  shareRecommendation(): void {
    try {
      if (!this.recommendation.trim()) return this.notifications.toast('Escribe un texto para compartir.');
      shareText(this.recommendation.trim());
    } catch (err) { this.notifications.toast('No se pudo compartir: ' + String(err)); }
  }

  shareCard(): void {
    try {
      const image = ImageSource.fromFileSync(path.join(knownFolders.currentApp().path, 'assets', 'tarjeta-biblioteca.png'));
      shareImage(image);
    } catch (err) { this.notifications.toast('No se pudo compartir la imagen: ' + String(err)); }
  }

  async takePhoto(): Promise<void> {
    try {
      if (!camera.isAvailable()) {
        this.photoStatus = 'La cámara no está disponible.';
        return;
      }
      const permission = await camera.requestCameraPermissions();
      if (!permission.Success) {
        this.photoStatus = 'Permiso de cámara no concedido.';
        return;
      }
      const asset = await camera.takePicture({ width: 1200, height: 1200, keepAspectRatio: true, saveToGallery: false });
      this.photo = await ImageSource.fromAsset(asset);
      this.photoStatus = 'Fotografía capturada y preparada para compartir.';
    } catch (err) { this.photoStatus = 'Captura cancelada o no disponible: ' + String(err); }
  }

  sharePhoto(): void {
    if (!this.photo) return;
    try { shareImage(this.photo); }
    catch (err) { this.notifications.toast('No se pudo compartir la fotografía: ' + String(err)); }
  }

  openExternalMap(): void { Utils.openUrl('https://www.google.com/maps/search/?api=1&query=Biblioteca%20Nacional%20del%20Per%C3%BA%20San%20Borja%20Lima'); }

  toggleMap(): void {
    this.showMap = !this.showMap;
    this.marker = undefined;
    this.mapStatus = this.showMap ? 'Cargando Google Maps…' : 'Mapa cerrado.';
  }

  mapReady(event: any): void {
    try {
      const map: GoogleMap = event.map;
      if (!map || this.marker) return;
      this.marker = map.addMarker({
        position: { lat: this.latitude, lng: this.longitude },
        title: 'Biblioteca Nacional del Perú',
        snippet: 'Sede San Borja'
      });
      this.mapStatus = 'Marcador disponible. Tócalo para ver su descripción.';
    } catch (err) { this.mapStatus = 'Error al mostrar el marcador: ' + String(err); }
  }
}
