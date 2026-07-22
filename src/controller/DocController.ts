import { Request, Response } from 'express';
import { volumeModel } from '../model/volumeModel';

class DocController {
    async saveVolume(req: Request, res: Response) {
        try {
            const { volumeId, order, title, shortTitle, content } = req.body;

            const volume = await volumeModel.findOneAndUpdate(
                { volumeId },
                { volumeId, order: Number(order), title, shortTitle, content },
                { upsert: true, new: true }
            );

            return res.status(200).json({ success: true, volume });
        } catch (error: unknown) {
            if (error instanceof Error) {
                return res.status(400).json({ error: error.message });
            }
            return res.status(400).json({ error: 'Failed to save volume' });
        }
    }

    async deleteVolume(req: Request, res: Response) {
        try {
            const { volumeId } = req.body;

            const deleted = await volumeModel.findOneAndDelete({ volumeId });

            if (!deleted) {
                return res.status(404).json({ error: 'Volume not found' });
            }

            return res.status(200).json({ success: true, deleted });
        } catch (error: unknown) {
            if (error instanceof Error) {
                return res.status(400).json({ error: error.message });
            }
            return res.status(400).json({ error: 'Failed to delete volume' });
        }
    }
}

export default DocController;