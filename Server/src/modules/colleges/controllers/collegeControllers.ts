import { Request, Response, NextFunction } from 'express';

const listColleges = (req: Request, res: Response, next: NextFunction) => {
    res.status(200).json({ message: 'List of colleges' });
};

const updateCollege = (req: Request, res: Response, next: NextFunction) => {
    res.status(200).json({ message: 'College updated' });
};

export const collegeController = {
    listColleges,
    updateCollege,
};
