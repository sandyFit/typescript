interface Contact {
    id: number;
    name: string;
    birthdate?: Date; // (?) May have or not have this field
}

interface Address {
    line1: string;
    line2: string;
    state: string;
    postalCode: string;
}

interface ContactWithAddress extends Contact, Address { }

// Multiple interfaces can be combined
let primaryContact: ContactWithAddress = {
    birthdate: new Date("01-01-1980"),
    id: 12345,
    name: "Trish Ramos",
    postalCode: "760031",
    line1: "123 Main St",
    line2: "",
    state: "CA"
};




