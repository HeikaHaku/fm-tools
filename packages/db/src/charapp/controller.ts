import Classes from './model';
import { Class } from '@fm-tools/core';
import Audits from '../admin/model';
import { Request, Response } from 'express';

export const fetchClass = (req: Request, res: Response) => {
  Classes.findOne(
    {
      name: req.params['name'],
    },
    (err: Error, cls: Class) => {
      if (err)
        return res.status(500).json({
          title: 'Something went wrong.',
          err: err,
        });

      if (!cls)
        return res.status(404).json({
          title: 'No Class Found',
          err: {
            message: `Class ${req.params['name']} not found.`,
          },
        });
      return res.status(200).json({
        message: 'Class found.',
        class: cls,
      });
    }
  );
};

export const fetchAllClasses = (req: Request, res: Response) => {
  Classes.find((err: Error, classes: Class[]) => {
    if (err)
      return res.status(500).json({
        title: 'Something went wrong.',
        err: err,
      });
    return res.status(200).json({
      message: 'Classes fetched.',
      classes: classes,
    });
  });
};

export const newClass = (req: Request, res: Response) => {
  Classes.findOne(
    {
      name: req.body.name,
    },
    (err: Error, cls: Class) => {
      if (err)
        return res.status(500).json({
          title: 'Something went wrong.',
          err: err,
        });
      if (cls)
        return res.status(400).json({
          title: 'Class Already Exists.',
          err: {
            message: `Class ${req.body.name} already exists.`,
          },
        });

      const newClass = new Classes(req.body);
      return newClass
        .save()
        .then(async (cl: Class) => {
          await new Audits({
            member: JSON.parse(req.params['userData']).name,
            action: 'Deleted Class',
            other: newClass.name,
          }).save();

          return res.status(200).json({
            message: `Successfully Saved New Class ${cl.name}`,
            class: cl,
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

export const updateClass = (req: Request, res: Response) => {
  Classes.findOne(
    {
      name: req.params['name'],
    },
    (err: Error, cls: Class) => {
      if (err)
        return res.status(500).json({
          title: 'Something went wrong.',
          err: err,
        });
      if (!cls)
        return res.status(404).json({
          title: 'No Class Found',
          err: {
            message: `Class ${req.params['name']} not found.`,
          },
        });
      cls.type = req.body.type;
      cls.name = req.body.name;
      cls.description = req.body.description;
      cls.hidden = req.body.hidden || false;
      cls.save(async (err, cl) => {
        if (err)
          return res.status(500).json({
            title: 'Something went wrong.',
            err: err,
          });

        await new Audits({
          member: JSON.parse(req.params['userData']).name,
          action: 'Updated Class',
          other: req.params['name'],
        }).save();

        return res.status(200).json({
          message: `Successfully Updated Class ${cl.name}`,
          class: cl,
        });
      });
    }
  );
};

export const deleteClass = (req: Request, res: Response) => {
  Classes.findOneAndDelete(
    {
      name: req.params['name'],
    },
    async (err: Error, cls: Class) => {
      if (err)
        return res.status(500).json({
          title: 'Something went wrong.',
          err: err,
        });
      if (!cls)
        return res.status(404).json({
          title: 'No Class Found',
          err: {
            message: `Class ${req.params['name']} not found.`,
          },
        });

      await new Audits({
        member: JSON.parse(req.params['userData']).name,
        action: 'Deleted Class',
        other: req.params['name'],
      }).save();

      return res.status(200).json({
        message: `Successfully Deleted Class ${cls.name}`,
        class: cls,
      });
    }
  );
};

/* ---------------------Subclass--------------------- */

export const fetchSubclass = (req: Request, res: Response) => {
  Classes.findOne(
    {
      name: req.params['class'],
    },
    (err: Error, cls: Class) => {
      if (err)
        return res.status(500).json({
          title: 'Something went wrong.',
          err: err,
        });

      if (!cls)
        return res.status(404).json({
          title: 'No Class Found',
          err: {
            message: `Class ${req.params['class']} not found.`,
          },
        });
      const subcls = cls.subclasses.find((subclass) => subclass.name === req.params['name']);
      if (!subcls)
        return res.status(404).json({
          title: 'No Subclass Found',
          err: {
            message: `Subclass ${req.params['name']} not found.`,
          },
        });
      return res.status(200).json({
        message: 'Subclass found.',
        subclass: subcls,
      });
    }
  );
};

export const newSubclass = (req: Request, res: Response) => {
  Classes.findOne(
    {
      name: req.params['class'],
    },
    (err: Error, cls: Class) => {
      if (err)
        return res.status(500).json({
          title: 'Something went wrong.',
          err: err,
        });

      if (!cls)
        return res.status(404).json({
          title: 'No Class Found',
          err: {
            message: `Class ${req.params['class']} not found.`,
          },
        });

      cls.subclasses.push(req.body);
      cls.save(async (err) => {
        if (err)
          return res.status(500).json({
            title: 'Something went wrong.',
            err: err,
          });

        await new Audits({
          member: JSON.parse(req.params['userData']).name,
          action: 'Created Subclass',
          other: `Subclass: ${req.body.name} - Class: ${req.params['class']}`,
        }).save();

        return res.status(200).json({
          message: `Successfully Saved New Subclass ${req.body.name} to Class ${req.params['class']}.`,
          subclass: req.body,
        });
      });
    }
  );
};

export const updateSubclass = (req: Request, res: Response) => {
  Classes.findOne(
    {
      name: req.params['class'],
    },
    (err: Error, cls: Class) => {
      if (err)
        return res.status(500).json({
          title: 'Something went wrong.',
          err: err,
        });

      if (!cls)
        return res.status(404).json({
          title: 'No Class Found',
          err: {
            message: `Class ${req.params['class']} not found.`,
          },
        });

      try {
        const old = cls.subclasses.find((subclass, index, subclasses) => (subclass.name === req.params['name'] ? (subclasses[index] = req.body) : false));
        if (!old)
          return res.status(404).json({
            title: 'No Subclass Found',
            err: {
              message: `Subclass ${req.params['name']} not found.`,
            },
          });

        cls.save(async (err) => {
          if (err)
            return res.status(500).json({
              title: 'Something went wrong.',
              err: err,
            });

          await new Audits({
            member: JSON.parse(req.params['userData']).name,
            action: 'Updated Subclass',
            other: `Subclass: ${req.params['name']} - Class: ${req.params['class']}`,
          }).save();

          return res.status(200).json({
            message: `Successfully Updated Subclass ${req.params['name']} in Class ${req.params['class']}.`,
            subclass: req.body,
            old: old,
          });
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

export const deleteSubclass = (req: Request, res: Response) => {
  Classes.findOne(
    {
      name: req.params['class'],
    },
    (err: Error, cls: Class) => {
      if (err)
        return res.status(500).json({
          title: 'Something went wrong.',
          err: err,
        });

      if (!cls)
        return res.status(404).json({
          title: 'No Class Found',
          err: {
            message: `Class ${req.params['class']} not found.`,
          },
        });

      const subclass = cls.subclasses.find((subclass) => subclass.name === req.params['name']);
      if (!subclass)
        return res.status(404).json({
          title: 'No Subclass Found',
          err: {
            message: `Subclass ${req.params['name']} not found.`,
          },
        });

      subclass.remove();
      cls.save(async (err) => {
        if (err)
          return res.status(500).json({
            title: 'Something went wrong.',
            err: err,
          });

        await new Audits({
          member: JSON.parse(req.params['userData']).name,
          action: 'Deleted Subclass',
          other: `Subclass: ${req.params['name']} - Class: ${req.params['class']}`,
        }).save();

        return res.status(200).json({
          message: `Successfully Deleted Subclass ${req.params['name']} from Class ${req.params['class']}.`,
          subclass: subclass,
        });
      });
    }
  );
};

export const moveSubclass = (req: Request, res: Response) => {
  Classes.findOne(
    {
      name: req.params['old'],
    },
    (err: Error, cls: Class) => {
      if (err)
        return res.status(500).json({
          title: 'Something went wrong.',
          err: err,
        });

      if (!cls)
        return res.status(404).json({
          title: 'No Class Found',
          err: {
            message: `Class ${req.params['old']} not found.`,
          },
        });

      Classes.findOne(
        {
          name: req.params['new'],
        },
        (err: Error, newCls: Class) => {
          if (err)
            return res.status(500).json({
              title: 'Something went wrong.',
              err: err,
            });

          if (!newCls)
            return res.status(404).json({
              title: 'No Class Found',
              err: {
                message: `Class ${req.params['new']} not found.`,
              },
            });

          const subclass = cls.subclasses.find((subclass) => subclass.name === req.params['name']);
          if (!subclass)
            return res.status(404).json({
              title: 'No Subclass Found',
              err: {
                message: `Subclass ${req.params['name']} not found.`,
              },
            });

          newCls.subclasses.push(subclass);
          newCls.save((err) => {
            if (err)
              return res.status(500).json({
                title: 'Something went wrong.',
                err: err,
              });
            subclass?.remove();
            cls.save((err) => {
              if (err)
                return res.status(500).json({
                  title: 'Something went wrong.',
                  err: err,
                });
              return res.status(200).json({
                message: `Successfully Moved Subclass ${req.params['name']} from Class ${req.params['old']} to Class ${req.params['new']}.`,
                subclass: subclass,
              });
            });
          });
        }
      );
    }
  );
};
