/**
 * 👉 Task

        Given this type:
            type Product = {
                title: string;
                price: number;
                inStock: boolean;
            };

        Create a type called ProductKeys using keyof.

        ✅ Expected result
        type ProductKeys = "title" | "price" | "inStock";
 */
type Product = {
    title: string;
    price: number;
    inStock: boolean;
}
type ProductKeys = keyof Product;
let key: ProductKeys;
key = "title";
key = "price";
key = "inStock";

/**
 * 👉 Task

        Make a variable that can ONLY be keys of Product.

        let key: ???;
 */
let key2: keyof Product;
key = "title";
key = "price";
key = "inStock";

/**
 * 👉 Task

    Fix the function using keyof.
 */
function getValue2(obj: Product, key: keyof Product) {
    return obj[key];
}
const product: Product = {
    title: "Laptop",
    price: 1000,
    inStock: true
};
getValue2(product, "title");
getValue2(product, "price");
getValue2(product, "inStock");

/**
 * Turn this fn into a generic function:
    
    🧠 Goal:
    It should work with ANY object
    But still be type-safe
 */
function getValue3<T, K extends keyof T>(obj: T, key: K) {
    return obj[key];
}

// Call getValue correctly.
type User = {
    id: number;
    username: string;
};

const user: User = {
    id: 1,
    username: "Sandra"
};
getValue3(user, "username");

// Fix this
function printValue<T, K extends keyof T>(obj: T, key: K) {
  console.log(obj[key]);
}
