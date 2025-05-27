// Nitro isn't resolving the import correctly on zod 3.25.14+
// so we need to use a temporary workaround
declare const z: (typeof import('zod/v4'))['z'];

declare const z4: typeof z;

declare const z3: (typeof import('zod/v3'))['z'];
