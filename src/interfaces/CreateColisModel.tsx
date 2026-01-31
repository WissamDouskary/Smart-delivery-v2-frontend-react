export interface NewSenderModel {
    nom: string;
    prenom: string;
    email: string;
    telephone: string;
    adresse: string;
}

export interface NewReceiverModel {
    nom: string;
    prenom: string;
    email: string;
    telephone: string;
    adresse: string;
}

export interface NewProductModel {
    nom: string;
    category: string;
    poids: number;
    price: number;
    quantity: number;
}

export interface ExistingProductModel {
    id: string;
    quantity: number;
}

export interface CreateColisModel {
    description: string;
    vileDistination: string;
    receiver: { id: string } | NewReceiverModel;
    sender?: { id: string } | NewSenderModel;
    products: (ExistingProductModel | NewProductModel)[];
    city: { id: string };
    priority: string;
}
