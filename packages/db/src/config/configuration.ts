export default async () => {
  let credentials;
  let token;

  try {
    // @ts-ignore
    credentials = await import('../../credentials.json');
  } catch {
    credentials = {
      installed: {
        client_id: '',
        client_secret: '',
        redirect_uris: [],
      },
    };
  }

  try {
    // @ts-ignore
    token = await import('../../token.json');
  } catch {
    token = {
      access_token: '',
      refresh_token: '',
      expiry_date: '',
    };
  }

  return {
    port: parseInt(process.env.PORT || '3000', 10) || 3000,
    database: {
      user: process.env.USERNAME,
      pass: process.env.PASSWORD,
      uri: process.env.DATABASE_URI ?? 'mongodb://localhost/fm-shop',
      name: process.env.AUTH_DATABASE || 'admin', // CHANGE TO ENV VARIABLE AT SOME POINT.
    },
    secret: process.env.SECRET || 'secret', // Failsafe if secret is missing.
    email: process.env.EMAIL || '',
    nodemailer: {
      auth: {
        type: 'OAuth2',
        user: process.env.EMAIL,
        clientId: credentials.installed.client_id,
        clientSecret: credentials.installed.client_secret,
        refreshToken: token.refresh_token,
        accessToken: token.access_token,
        expires: token.expiry_date,
      },
    },
  };
};

/**
 *           auth: {
            type: 'OAuth2',
            user: config.get('email'),
            clientId: credentials.installed.client_id,
            clientSecret: credentials.installed.client_secret,
            refreshToken: token.refresh_token,
            accessToken: token.access_token,
            expires: token.expiry_date,
          },
 */
