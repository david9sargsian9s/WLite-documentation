import { Request, Response } from "express";

class RenderController {
    async getMainPage(req : Request, res : Response) {
        try {

            const user = req.jwtUser || req.user || null;

            res.render('home', {
                    title : 'WLite - project',
                    pageStyles: [
                        '/css/home.css'
                    ],
                    user : user
                }
            );
        } catch (error : unknown) {
            if (error instanceof Error) {
                return res.status(400).json({ error: error.message });
            }
            res.status(400).json({ error : error })
        }
    }

    async getLoginPage(req : Request, res : Response) {
        try {

            res.render('login', {
                    title : 'WLite - login',
                    pageStyles: [
                        '/css/login.css'
                    ],
                }
            );
        } catch (error : unknown) {
            if (error instanceof Error) {
                return res.status(400).json({ error: error.message });
            }
            res.status(400).json({ error : error })
        }
    }

    async getRegPage(req : Request, res : Response) {
        try {

            res.render('register', {
                    title : 'WLite - register',
                    pageStyles: [
                        '/css/register.css'
                    ],
                }
            );
        } catch (error : unknown) {
            if (error instanceof Error) {
                return res.status(400).json({ error: error.message });
            }
            res.status(400).json({ error : error })
        }
    }

    async getSetupPage(req : Request, res : Response) {
        try {

            const user = req.jwtUser || req.user || null;

            res.render('setup', {
                    title : 'WLite - Setup',
                    pageStyles: [
                        '/css/Setup.css'
                    ],
                    user : user
                }
            );
        } catch (error : unknown) {
            if (error instanceof Error) {
                return res.status(400).json({ error: error.message });
            }
            res.status(400).json({ error : error })
        }
    }

    async getRoadmapPage(req : Request, res : Response) {
        try {

            const user = req.jwtUser || req.user || null;

            res.render('roadmap', {
                    title : 'WLite - roadmap',
                    pageStyles: [
                        '/css/roadmap.css'
                    ],
                    user : user
                }
            );
        } catch (error : unknown) {
            if (error instanceof Error) {
                return res.status(400).json({ error: error.message });
            }
            res.status(400).json({ error : error })
        }
    }

    async getWLite(req: Request, res: Response) {
        try {
            const user = req.jwtUser || req.user || null;

            res.render('wlite', {
                title : 'WLite',
                pageStyles: [
                    '/css/wlite.css'
                ],
                user : user
            })
        } catch (error : unknown) {
            if (error instanceof Error) {
                return res.status(400).json({ error : error.message })
            }
        }
    }

    async getLicensePage(req : Request, res : Response) {
        try {
            const user = req.jwtUser || req.user || null;

            res.render('license', {
                    title : 'WLite - License Agreement',
                    pageStyles: [
                        '/css/license.css'
                    ],
                    user : user
                }
            );
        } catch (error : unknown) {
            if (error instanceof Error) {
                return res.status(400).json({ error: error.message });
            }
            res.status(400).json({ error : error })
        }
    }

    async getPrivacyPage(req : Request, res : Response) {
        try {
            const user = req.jwtUser || req.user || null;
        
            res.render('privacy', {
                    title : 'WLite - Privacy Policy',
                    pageStyles: [
                        '/css/privacy.css'
                    ],
                    user : user
                }
            );
        } catch (error : unknown) {
            if (error instanceof Error) {
                return res.status(400).json({ error: error.message });
            }
            res.status(400).json({ error : error })
        }
    }
}

export default RenderController;