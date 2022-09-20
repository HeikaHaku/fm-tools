import Axios from 'axios';
import type { User, Character, Partner, Audit } from '@fm-tools/core';
import { defineStore } from 'pinia';
import { LOADING, SUCCESS, ERROR, useRootStore } from './root';

export const useAdminStore = defineStore('admin', () => {
    const store = useRootStore();
    function fetchUser(username: string) {
        return new Promise<User>((resolve, reject) => {
            store.changeState(LOADING);
            Axios.get(`admin/user/${username}`)
                .then((resp) => {
                    const user = resp.data.user;
                    store.changeState(SUCCESS);
                    resolve(user);
                })
                .catch((err) => {
                    store.changeState(ERROR);
                    reject(err);
                });
        });
    }

    function updateUser(user: User) {
        return new Promise((resolve, reject) => {
            store.changeState(LOADING);
            Axios.post(`admin/user/update/${user.name}`, user)
                .then((resp) => {
                    store.changeState(SUCCESS);
                    resolve(resp);
                })
                .catch((err) => {
                    store.changeState(ERROR);
                    reject(err);
                });
        });
    }

    function newCharacter(user: User, character: Character) {}

    function updateCharacter(user: User, character: Character) {}

    function newPartner(user: User, character: Character, partner: Partner) {}

    function updatePartner(user: User, character: Character, partner: Partner) {}

    function fetchAudits() {
        return new Promise<Audit[]>((resolve, reject) => {
            store.changeState(LOADING);
            Axios.get('admin/all/audits')
                .then((resp) => {
                    store.changeState(SUCCESS);
                    resolve(resp.data);
                })
                .catch((err) => {
                    store.changeState(ERROR);
                    reject(err);
                });
        });
    }


    return {
        fetchUser,
        updateUser,
        newCharacter,
        updateCharacter,
        newPartner,
        updatePartner,
        fetchAudits,
    }
});
