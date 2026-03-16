export const TiposDeInput = Object.freeze({
    TEXT: 1,
    RADIO_GROUP: 2,
    CHECKBOX_GROUP: 3,
    RATING_STARS: 4
} as const);

export type TipoInput = typeof TiposDeInput[keyof typeof TiposDeInput];

export type InputOption = {
    id: string;
    label: string;
    value: string;
};

export type ConfigInput = {
    width: string;
    height: string;
    placeHolder?: string;
    required?: boolean;
    direction?: 'row' | 'column';
    maxStars?: number
};

export type InputTemplate = {
    name: string;
    idTipo: number;
    tipo: TipoInput;
    defaultLabel: string;
    defaultConfigs: ConfigInput;
    defaultOptions?: InputOption[];
};

export type FormInput = {
    id: string;
    name: string;
    idTipo: number;
    idForm: number;
    label: string;
    tipo: TipoInput;
    configs: ConfigInput;
    options?: InputOption[];
};

export type FormSchema = {
    id: string;
    title: string;
    createdAt: string;
    styles: {
        backgroundColor: string;
        cardColor: string;
        textColor: string;
        borderRadius: string;
    };
    fields: FormInput[];
};