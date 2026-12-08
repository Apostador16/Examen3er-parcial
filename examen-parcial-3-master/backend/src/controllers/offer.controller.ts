import { Request, Response } from 'express';
import { Offer } from '../models/Offer';
import { generateCode } from '../utils/generateCode.util';

export const getOffers = async (_req: Request, res: Response) => {
  try {
    const offers = await Offer.findAll({
      where: { isUsed: false },
      order: [['id', 'ASC']],
      attributes: ['id', 'name', 'code', 'discountPercentage', 'isUsed'],
    });

    return res.status(200).json(offers);
  } catch (error) {
    console.error(error);
    return res.status(500).json({ message: 'Error al obtener las ofertas' });
  }
};

export const createOffer = async (req: Request, res: Response) => {
  try {
    const { name, discountPercentage } = req.body;

    if (typeof name !== 'string' || name.trim().length < 1 || name.trim().length > 255) {
      return res.status(400).json({ message: 'El nombre es obligatorio (1 a 255 caracteres)' });
    }

    if (
      typeof discountPercentage !== 'number' ||
      !Number.isInteger(discountPercentage) ||
      discountPercentage < 1 ||
      discountPercentage > 100
    ) {
      return res.status(400).json({ message: 'El porcentaje debe ser un entero entre 1 y 100' });
    }

    const code = generateCode();

    const newOffer = await Offer.create({
      name: name.trim(),
      code,
      discountPercentage,
      isUsed: false,
    });

    return res.status(201).json(newOffer);
  } catch (error: any) {
    if (error.name === 'SequelizeUniqueConstraintError') {
      return res.status(409).json({ message: 'El código generado ya existe, intenta de nuevo' });
    }
    console.error(error);
    return res.status(500).json({ message: 'Error al crear la oferta' });
  }
};
