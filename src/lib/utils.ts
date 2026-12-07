import { v4 as uuidv4 } from "uuid";

export { cn } from "cn";

export function generateUUID(): string {
    return uuidv4();
}
