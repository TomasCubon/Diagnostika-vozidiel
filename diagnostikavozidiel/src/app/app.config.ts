import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { initializeApp, provideFirebaseApp } from '@angular/fire/app';
import { getAuth, provideAuth } from '@angular/fire/auth';

import { routes } from './app.routes';
import { authInterceptor } from './auth.interceptor';

const firebaseConfig = {
  apiKey: "AIzaSyATkmYGwnKxd8qw86iMhiiqbfEebdOEmhg",
  authDomain: "diagnostika-vozidiel.firebaseapp.com",
  projectId: "diagnostika-vozidiel",
  storageBucket: "diagnostika-vozidiel.firebasestorage.app",
  messagingSenderId: "841810864660",
  appId: "1:841810864660:web:097905705f083e80239501",
  measurementId: "G-XLTF631JCX"
};

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideHttpClient(withInterceptors([authInterceptor])),
    provideRouter(routes),
    provideFirebaseApp(() => initializeApp(firebaseConfig)),
    provideAuth(() => getAuth())
  ]
};