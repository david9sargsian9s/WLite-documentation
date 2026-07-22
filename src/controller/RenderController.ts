import { Request, Response } from "express";
import { volumeModel } from "../model/volumeModel";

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

    async getDocsPage(req : Request, res : Response) {
        try {
            const user = req.jwtUser || req.user || null;
            const { id } = req.params;

            const volumes = await volumeModel.find().sort({ order: 1 });

            const targetId = id || (volumes[0] ? volumes[0].volumeId : null);
            const currentVolume = volumes.find(vol => vol.volumeId === targetId) || null;

            res.render('docs', {
                    title : 'WLite - docs',
                    pageStyles: [
                        '/css/docs.css'
                    ],
                    user : user,
                    volumes : volumes,
                    currentVolume : currentVolume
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

    async getAdminPanel(req : Request, res : Response) {
        try {
            const user = req.jwtUser || req.user || null;
        

            // Determine the active tab based on the URL (e.g., /admin/docs -> docs)
            // If you just went to /admin, set 'overview' as the default
            const pathSegments = req.path.split('/');
            const activeTab = pathSegments[2] || 'overview';

            res.render('admin', {
                    title : 'WLite - Core System Control Matrix',
                    pageStyles: [
                        '/css/admin.css'
                    ],
                    user : user,
                    activeTab : activeTab //We MANDATORY pass it on to EJS so it doesn't explode!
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