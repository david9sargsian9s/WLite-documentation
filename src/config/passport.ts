import passport from 'passport';
import { Strategy as GoogleStrategy } from 'passport-google-oauth20';
import { Strategy as GitHubStrategy } from 'passport-github2';
import { UserModel } from '../model/userModel';

// Serialize user for sessions
passport.serializeUser((user: any, done: any) => done(null, user));
passport.deserializeUser((obj: any, done: any) => done(null, obj));

// Google Strategy
passport.use(new GoogleStrategy({
    clientID: process.env.GOOGLE_CLIENT_ID || '',
    clientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
    callbackURL: "/auth/google/callback"
  },
  async (accessToken: string, refreshToken: string, profile: any, done: any) => {
    // Here's the logic: we search for a user in the database by profile.id or create a new one
    try {
        const email = profile.emails?.[0]?.value;
        if (email) {
            const dbUser = await UserModel.findOne({ email });
            if (dbUser) {
                // Inject the actual role from the database straight into the profile object
                profile.role = dbUser.role;
            }
        }
        return done(null, profile);
    } catch (error) {
        return done(error, null);
    }
  }
));

// GitHub Strategy
passport.use(new GitHubStrategy({
    clientID: process.env.GITHUB_CLIENT_ID || '',
    clientSecret: process.env.GITHUB_CLIENT_SECRET || '',
    callbackURL: "/auth/github/callback"
  },
  async (accessToken: string, refreshToken: string, profile: any, done: any) => {
    // Similarly: we search for or create a user in the database
    try {
        const email = profile.emails?.[0]?.value || `${profile.username}@github.wnl`;
        const dbUser = await UserModel.findOne({ email });
        if (dbUser) {
            // Inject the actual role from the database straight into the profile object
            profile.role = dbUser.role;
        }
        return done(null, profile);
    } catch (error) {
        return done(error, null);
    }
  }
));