interface Contact {
    id: number;
    name: string;
    clone(name: string): Contact
}

function clone(source: Contact): Contact {
    return Object.apply({}, source);
}

const a: Contact = {
    id: 123,
    name: "Homer Simpson",
    clone(name: string) {
        return { ...this, name };
    }
};

const b = clone(a)
