import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import serverConfig from "./server-config.js";

passport.use(
  new GoogleStrategy(
    {
      clientID: serverConfig.GOOGLE_CLIENT_ID,
      clientSecret: serverConfig.GOOGLE_CLIENT_SECRET,
      callbackURL: serverConfig.CALLBACK_URL,
      accessType: "offline",
      prompt: "consent",
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        const email = profile.emails[0].value;
        // await GoogleToken.findOneAndUpdate(
        //   { email },
        //   {
        //     email,
        //     tokens: {
        //       access_token: accessToken,
        //       refresh_token: refreshToken,
        //     },
        //   },
        //   { upsert: true, new: true },
        // );

        return done(null, { email });
      } catch (err) {
        return done(err, null);
      }
    },
  ),
);

passport.serializeUser((user, done) => done(null, user));
passport.deserializeUser((user, done) => done(null, user));

export default passport;
