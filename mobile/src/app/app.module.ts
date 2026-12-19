import { IMAGE_CONFIG } from '@angular/common';
import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptModule, NativeScriptFormsModule, registerElement } from '@nativescript/angular';
import { MapView } from '@nativescript/google-maps';
import { NativeToolsComponent } from './screens/native-tools.component';
import { StoreModule } from '@ngrx/store';
import { AppComponent } from './app.component';
import { HomeComponent } from './screens/home.component';
import { SearchComponent } from './screens/search.component';
import { FavoritesComponent } from './screens/favorites.component';
import { SettingsComponent } from './screens/settings.component';
import { readingReducer } from './store/reading.store';
registerElement('MapView', () => MapView);

@NgModule({
  providers: [{ provide: IMAGE_CONFIG, useValue: { disableImageSizeWarning: true, disableImageLazyLoadWarning: true } }],
  imports: [NativeScriptModule, NativeScriptFormsModule, StoreModule.forRoot({ reading: readingReducer })],
  declarations: [AppComponent, HomeComponent, SearchComponent, FavoritesComponent, SettingsComponent, NativeToolsComponent],
  bootstrap: [AppComponent], schemas: [NO_ERRORS_SCHEMA]
})
export class AppModule {}
