export default () => ({
  port: parseInt(process.env.PORT || '3000', 10) || 3000,
  database: {
    user: process.env.USERNAME,
    pass: process.env.PASSWORD,
    uri: process.env.DATABASE_URI ?? 'mongodb://localhost/fm-shop',
    name: process.env.AUTH_DATABASE || 'admin', // CHANGE TO ENV VARIABLE AT SOME POINT.
  },
  secret: process.env.SECRET || 'secret', // Failsafe if secret is missing.
});
