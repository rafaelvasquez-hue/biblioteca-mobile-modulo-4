import { Injectable, NgZone } from '@angular/core';
import { Application, Dialogs, Utils, isAndroid } from '@nativescript/core';
import { firebase } from '@nativescript/firebase-core';
import '@nativescript/firebase-messaging';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class NotificationsService {
  readonly token$ = new BehaviorSubject<string>('');
  readonly lastMessage$ = new BehaviorSubject<string>('');
  readonly status$ = new BehaviorSubject<string>('Activa Firebase para obtener el token del dispositivo.');
  private initialized = false;
  private pending?: Promise<void>;

  constructor(private readonly zone: NgZone) {}

  activate(): Promise<void> {
    if (this.pending) return this.pending;
    this.pending = this.connect().finally(() => { this.pending = undefined; });
    return this.pending;
  }

  private async connect(): Promise<void> {
    this.status$.next('Conectando con Firebase…');
    try {
      if (!this.initialized) {
        await firebase().initializeApp();
        const messaging = firebase().messaging();
        messaging.onToken(token => this.zone.run(() => this.token$.next(token)));
        messaging.onMessage(message => this.zone.run(() => {
          const title = message.notification?.title || 'Biblioteca Mobile';
          const body = message.notification?.body || message.data?.body || message.data?.message || 'Nueva notificación';
          const text = title + ': ' + String(body);
          this.lastMessage$.next(text);
          this.toast(text);
        }));
        this.initialized = true;
      }
      const messaging = firebase().messaging();
      if (isAndroid) {
        const activity = Application.android.foregroundActivity;
        if (activity && android.os.Build.VERSION.SDK_INT >= 33 &&
            activity.checkSelfPermission('android.permission.POST_NOTIFICATIONS') !== android.content.pm.PackageManager.PERMISSION_GRANTED) {
          activity.requestPermissions(['android.permission.POST_NOTIFICATIONS'], 401);
        }
      } else {
        await messaging.requestPermission({ ios: { alert: true, sound: true, badge: true } });
        await messaging.registerDeviceForRemoteMessages();
      }
      const token = await messaging.getToken();
      this.zone.run(() => {
        this.token$.next(token);
        this.status$.next(token ? 'Firebase conectado. Token recibido.' : 'Firebase aún no devolvió un token.');
      });
    } catch (err) {
      this.zone.run(() => this.status$.next('No se pudo conectar: ' + String(err)));
    }
  }

  toast(message: string): void {
    if (isAndroid) {
      Utils.executeOnMainThread(() => {
        android.widget.Toast.makeText(Utils.android.getApplicationContext(), message, android.widget.Toast.LENGTH_LONG).show();
      });
    } else {
      // La verificación del módulo está orientada a Android. En iOS se ofrece un aviso.
      void Dialogs.alert({ title: 'Biblioteca Mobile', message, okButtonText: 'Aceptar' });
    }
  }

  copyToken(): void {
    const token = this.token$.value;
    if (!token) return;
    if (isAndroid) {
      const clipboard = Utils.android.getApplicationContext().getSystemService(android.content.Context.CLIPBOARD_SERVICE) as android.content.ClipboardManager;
      clipboard.setPrimaryClip(android.content.ClipData.newPlainText('Token FCM', token));
    } else {
      UIPasteboard.generalPasteboard.string = token;
    }
    this.toast('Token copiado. Úsalo solo en tu propia consola Firebase.');
  }
}
