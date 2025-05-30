type ClassColorMap = {
  [cls: string]: {
    color: string;
    textColor: string;
    subclasses?: { [subclass: string]: string };
  };
};

type CardColors = {
  front: {
    subclass?: string | undefined;
    color: string;
    textColor: string;
  };
  back:
    | {
        subclass?: string | undefined;
        color: string;
        textColor: string;
      }
    | undefined;
};
