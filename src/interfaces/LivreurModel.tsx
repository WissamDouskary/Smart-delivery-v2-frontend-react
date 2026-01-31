import { CityModel } from "./CityModel";

export interface LivreurModel {
    id: string;
    nom: string;
    prenom: string;
    telephone: string;
    vehicle: string;
    city: CityModel;
}
