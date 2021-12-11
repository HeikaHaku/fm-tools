import { Board, CustomDigiModel, DigimonModel, HumanModel, Level, PowerLevel, Model, NavList } from '@fm-tools/core';

export function FormCP(...digimon: PowerLevel[]): number;
export function FormCP(...digimon: number[]): number;
export function FormCP(...digimon: any[]): number;

export function EPCost(CP: number): number;

export const Boards: Board[];

export const Levels: Level[];

export function HumanFactory(human: Partial<HumanModel>): HumanModel;
export function DigimonFactory(digimon: Partial<DigimonModel>): DigimonModel;
export function CustomFactory(custom: Partial<CustomDigiModel>): CustomDigiModel;

export const NAV: NavList;
export const ACCOUNT: NavList;
export const ADMIN_NAV: NavList;
export const ADMIN_MEMBER_NAV: { icon: string; name: string }[];
export const PROFILE_NAV: NavList;

export function getTemplate<T extends Model>(model: T): string;

export { default as ClassesJson } from './classes.json';
export { default as ShopsJson } from './shops.json';
