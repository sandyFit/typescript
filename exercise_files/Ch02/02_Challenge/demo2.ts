/* 1. Type Alias

    Create a type alias for a user:

        type User = ?

    Requirements:

        id: number
        name: string
        isActive: boolean

👉 Create 2 users using that type */

type User_ = {
    id: number;
    name: string;
    isActive: boolean;
}

const admin1: User_ = {
    id: 1,
    name: "John Doe",
    isActive: true
}

const guest: User_ = {
    id: 2,
    name: "Jim James",
    isActive: false
}

/**
 * 2. Union Type

    Create a type:

    type Status = ?

    Allowed values:

    "loading"
    "success"
    "error"

    👉 Write a function:

    function setStatus(status: Status): void
 */
type Status = "loading" | "success" | "error"

function setStatus(status: Status): void {
    switch (status) {
        case "loading":
            console.log("system is fetching data");
            break;
        case "success":
            console.log("data fetched successfully");
            break;
        case "error":
            console.log("An error ocurred");
            break
    }
}

/**
 * 3. Enum (same idea, different tool)

    Create an enum:

    enum Role {
    Admin,
    User,
    Guest
    }

👉 Create a variable and assign a role
 */
enum Role {
    Admin = "ADMIN",
    User = "USER",
    Guest = "GUEST"
}
const role: Role = Role.Admin;

/**
 * 4. Basic Interface

        Create:

        interface Product {
        ?
        }

        Properties:

        id: number
        name: string
        price: number

👉 Create a product object
 */
interface Product {
    readonly id: number;
    name: string;
    price: number;
    description?: string;
}

const laptop: Product = {
    id: 1234,
    name: "Mcbook Air",
    price: 1800,
}

const phone: Product = {
    id: 4321,
    name: "iphone 17",
    price: 1500,
    description: "Awe dropping"
}

// phone.id = 3456; // fail because id is readonly
phone.name = "iPhone 17 pro";

/**
 * 6. Function in Interface
    interface Calculator {
    add(a: number, b: number): number;
    }

    👉 Implement an object that follows this interface
 */
interface Calculator {
    add(a: number, b: number): number;
}

const operation: Calculator = {
    add(a, b): number  {
        return a + b;
    }
}

/**
 * Tasks:
    * Create 3 users
    * Write a function:
        function getActiveUsers(users: User[]): User[]
    * Write a function:
        function isAdmin(user: User): boolean
 */
enum UserRole {
    Admin,
    User
}

type UserStatus = "active" | "inactive";

interface User {
    id: number;
    name: string;
    role: UserRole;
    status: UserStatus;
}

const user_1: User = {
    id: 1,
    name: "Jane Doe",
    role: UserRole.User,
    status: "active"
}
const user_2: User = {
    id: 1,
    name: "Lilly Pi",
    role: UserRole.User,
    status: "inactive"
}
const user_3: User = {
    id: 1,
    name: "Harry Poe",
    role: UserRole.Admin,
    status: "active"
}

const users: User[] = [user_1, user_2, user_3];

function getActiveUsers(users: User[]): User[] {
    return users.filter(user => user.status === "active")
}

/**
 * Returns true if the user's role is Admin, false otherwise.
 */
function isAdmin(user: User): boolean {
    return user.role === UserRole.Admin;
}

/**
 * Add function
     * Rules:

        Returns a new user object (don’t mutate)
        Sets role → Admin
 */
function promoteToAdmin(user: User): User {
    return {
        ...user,
        role: UserRole.Admin
    }
}
const newAdmin: User = promoteToAdmin(user_1);

/**
 * Add Role based logic
    * Rules:

    Admin → true
 */

/* 
 * Determines if a user has permission to edit content.
 * Rule: Admin -> true, User -> false
 */
function canEdit(user: User): boolean {
    return isAdmin(user) && user.status === "active";
}

