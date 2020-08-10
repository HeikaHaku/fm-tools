export interface Model {
  id: string;
  appearance?: string | null;
  imageLink?: string | null;
}

export interface HumanModel extends Model {
  name?: string | null;
  age?: string | null;
  gender?: string | null;
  tamerClass?: string | null;
  subclass?: string | null;
  secondClass?: string | null;
  secondSubclass?: string | null;
  veteran?: string | null;
  line?: string | null;
  personality?: string | null;
  history?: string | null;
}

export interface DigimonModel extends Model {
  nickname?: string | null;
  gender?: string | null;
  subclass?: string | null;
  veteran?: string | null;
  mainForm?: string | null;
  starting?: string | null;
  line?: string | null;
  defining?: string | null;
  personality?: string | null;
  history?: string | null;
  image?: boolean;
}

export interface CustomDigiModel extends Model {
  name?: string | null;
  level?: string | null;
  gender?: string | null;
  to?: string | null;
  from?: string | null;
  attacks?: string | null;
  abilities?: string | null;
  other?: string | null;
}
