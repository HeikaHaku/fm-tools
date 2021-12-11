import { RouteRecordRaw } from 'vue-router';
import { routes as AccountRoutes } from '@fm-tools/account';
import { routes as AdminRoutes } from '@fm-tools/admin';
import { routes as AuthRoutes } from '@fm-tools/auth';
import { routes as CharRoutes } from '@fm-tools/charapp';
import { routes as EPRoutes } from '@fm-tools/epcalc';
import { routes as NavRoutes } from '@fm-tools/nav';
import { routes as ShopRoutes } from '@fm-tools/shop';

export function getRoutes(...packageNames: string[]): Array<RouteRecordRaw> {
  const routes: Array<RouteRecordRaw> = [];
  for (const packageName of packageNames) {
    switch (packageName) {
      case 'account':
        routes.push(...AccountRoutes);
        continue;
      case 'admin':
        routes.push(...AdminRoutes);
        continue;
      case 'auth':
        routes.push(...AuthRoutes);
        continue;
      case 'charapp':
        routes.push(...CharRoutes);
        continue;
      case 'epcalc':
        routes.push(...EPRoutes);
        continue;
      case 'nav':
        routes.push(...NavRoutes);
        continue;
      case 'shop':
        routes.push(...ShopRoutes);
        continue;
    }
  }
  //for (const packageName of packageNames) routes.push((await import(`@fm-tools/${packageName}`)).routes || []);
  /*await import(`@fm-tools/${packageName}`).then((m) => {
      console.log(m);

      routes.push(m.routes || []);
    });*/
  return routes;
}
