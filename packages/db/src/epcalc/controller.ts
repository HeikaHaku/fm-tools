import { Formulas, PLs } from './model';
import { Formula, PowerLevel } from '.';
import Audits from '../admin/model';
import { Request, Response } from 'express';

export const fetchFormula = (req: Request, res: Response) => {
  Formulas.findOne(
    {
      name: req.params['name'],
    },
    (err: Error, formula: Formula) => {
      if (err)
        return res.status(500).json({
          title: 'Something went wrong.',
          err: err,
        });
      if (!formula)
        return res.status(404).json({
          title: 'No Formula Found',
          err: {
            message: `Formula ${req.params['name']} not found.`,
          },
        });
      return res.status(200).json({
        message: 'Formula found.',
        formula: formula,
      });
    }
  );
};

export const fetchAllFormulas = (req: Request, res: Response) => {
  Formulas.find((err: Error, formulas: Formula[]) => {
    if (err)
      return res.status(500).json({
        title: 'Something went wrong.',
        err: err,
      });
    return res.status(200).json({
      message: 'Formulas fetched.',
      formulas: formulas,
    });
  });
};

export const evaluate = (req: Request, res: Response) => {
  Formulas.findOne(
    {
      name: req.params['name'],
    },
    (err: Error, formula: Formula) => {
      if (err)
        return res.status(500).json({
          title: 'Something went wrong.',
          err: err,
        });
      if (!formula)
        return res.status(404).json({
          title: 'No Formula Found',
          err: {
            message: `Formula ${req.params['name']} not found.`,
          },
        });
      try {
        const func = formula.getFormula();
        return res.status(200).json({
          message: 'Formula Evaluated.',
          result: func(...req.body),
        });
      } catch (err) {
        return res.status(500).json({
          title: 'Something went wrong.',
          err: err,
        });
      }
    }
  );
};

export const newFormula = (req: Request, res: Response) => {
  Formulas.findOne(
    {
      name: req.body.name,
    },
    (err: Error, formula: Formula) => {
      if (err)
        return res.status(500).json({
          title: 'Something went wrong.',
          err: err,
        });
      if (formula)
        return res.status(400).json({
          title: 'Formula Already Exists.',
          err: {
            message: `Formula ${req.body.name} already exists.`,
          },
        });

      const newFormula = new Formulas(req.body);
      newFormula
        .save()
        .then(async (fn: Formula) => {
          await new Audits({
            member: JSON.parse(req.params['userData']).name,
            action: 'Created Formula',
            other: fn.name,
          }).save();

          return res.status(200).json({
            message: `Successfully Saved New Formula ${fn.name}`,
            formula: fn,
          });
        })
        .catch((err: Error) =>
          res.status(500).json({
            title: 'Something went wrong.',
            err: err,
          })
        );
    }
  );
};

export const updateFormula = (req: Request, res: Response) => {
  Formulas.findOne(
    {
      name: req.params['name'],
    },
    (err: Error, formula: Formula) => {
      if (err)
        return res.status(500).json({
          title: 'Something went wrong.',
          err: err,
        });
      if (!formula)
        return res.status(404).json({
          title: 'No Formula Found',
          err: {
            message: `Formula ${req.params['name']} not found.`,
          },
        });
      formula.formula = req.body.formula;
      return formula
        .save()
        .then(async (fn: Formula) => {
          await new Audits({
            member: JSON.parse(req.params['userData']).name,
            action: 'Updated Formula',
            other: fn.name,
          }).save();

          return res.status(200).json({
            message: `Successfully Updated Formula ${fn.name}`,
            formula: fn,
          });
        })
        .catch((err: Error) =>
          res.status(500).json({
            title: 'Something went wrong.',
            err: err,
          })
        );
    }
  );
};

export const deleteFormula = (req: Request, res: Response) => {
  Formulas.findOneAndDelete(
    {
      name: req.params['name'],
    },
    async (err: Error, formula: Formula) => {
      if (err)
        return res.status(500).json({
          title: 'Something went wrong.',
          err: err,
        });
      if (!formula)
        return res.status(404).json({
          title: 'No Formula Found',
          err: {
            message: `Formula ${req.params['name']} not found.`,
          },
        });

      await new Audits({
        member: JSON.parse(req.params['userData']).name,
        action: 'Deleted Formula',
        other: formula.name,
      }).save();

      return res.status(200).json({
        message: `Successfully Deleted Formula ${formula.name}`,
        formula: formula,
      });
    }
  );
};

export const fetchPL = (req: Request, res: Response) => {
  PLs.findOne(
    {
      name: req.params['name'],
    },
    (err: Error, pl: PowerLevel) => {
      if (err)
        return res.status(500).json({
          title: 'Something went wrong.',
          err: err,
        });
      if (!pl)
        return res.status(404).json({
          title: 'No Power Level Found',
          err: {
            message: `Power Level ${req.params['name']} not found.`,
          },
        });
      return res.status(200).json({
        message: 'Power Level found.',
        pl: pl,
      });
    }
  );
};

export const fetchAllPLs = (req: Request, res: Response) => {
  PLs.find((err: Error, pls: PowerLevel[]) => {
    if (err)
      return res.status(500).json({
        title: 'Something went wrong.',
        err: err,
      });
    return res.status(200).json({
      message: 'Power Levels fetched.',
      pls: pls,
    });
  });
};

export const newPL = (req: Request, res: Response) => {
  PLs.findOne(
    {
      name: req.body.name,
    },
    (err: Error, pl: PowerLevel) => {
      if (err)
        return res.status(500).json({
          title: 'Something went wrong.',
          err: err,
        });
      if (pl)
        return res.status(400).json({
          title: 'Power Level Already Exists.',
          err: {
            message: `Power Level ${req.body.name} already exists.`,
          },
        });

      const newPL = new PLs(req.body);
      return newPL
        .save()
        .then(async (power: PowerLevel) => {
          await new Audits({
            member: JSON.parse(req.params['userData']).name,
            action: 'Created Power Level',
            other: power.name,
          }).save();

          return res.status(200).json({
            message: `Successfully Saved New Power Level ${power.name}`,
            pl: power,
          });
        })
        .catch((err: Error) =>
          res.status(500).json({
            title: 'Something went wrong.',
            err: err,
          })
        );
    }
  );
};

export const updatePL = (req: Request, res: Response) => {
  PLs.findOne(
    {
      name: req.params['name'],
    },
    (err: Error, pl: PowerLevel) => {
      if (err)
        return res.status(500).json({
          title: 'Something went wrong.',
          err: err,
        });
      if (!pl)
        return res.status(404).json({
          title: 'No Power Level Found',
          err: {
            message: `Power Level ${req.params['name']} not found.`,
          },
        });
      pl.name = req.body.pl.name;
      pl.localized = req.body.pl.localized;
      pl.value = req.body.pl.value;
      return pl
        .save()
        .then(async () => {
          await new Audits({
            member: JSON.parse(req.params['userData']).name,
            action: 'Updated Power Level',
            other: pl.name,
          }).save();

          return res.status(200).json({
            message: `Successfully Updated Power Level ${pl.name}`,
            pl: pl,
          });
        })
        .catch((_err: Error) =>
          res.status(200).json({
            message: `Successfully Updated Power Level ${pl.name}`,
            pl: pl,
          })
        );
    }
  );
};

export const deletePL = (req: Request, res: Response) => {
  PLs.findOneAndDelete(
    {
      name: req.params['name'],
    },
    async (err: Error, pl: PowerLevel) => {
      if (err)
        return res.status(500).json({
          title: 'Something went wrong.',
          err: err,
        });
      if (!pl)
        return res.status(404).json({
          title: 'No Power Level Found',
          err: {
            message: `Power Level ${req.params['name']} not found.`,
          },
        });

      await new Audits({
        member: JSON.parse(req.params['userData']).name,
        action: 'Deleted Power Level',
        other: pl.name,
      }).save();

      return res.status(200).json({
        message: `Successfully Deleted Power Level ${pl.name}`,
        pl: pl,
      });
    }
  );
};
