import { Repository } from "typeorm";

type MockFn <T extends (...args: any) => any> = jest.Mock<ReturnType<T>, Parameters<T>>;

export type MockType<T> = {
    [P in keyof T]?: T[P] extends (...args: any[]) => any 
        ? jest.Mock<ReturnType<T[P]>, Parameters<T[P]>>
        : any;
}

// export type MockRepo<T = any> = {
//     [P in keyof Repository<T>]?: Repository<T>[P] extends (...args: any) => any ? MockFn<Repository<T>[P]> : any
// }

// export type MockRepo<T = any> = {
//     [P in keyof Repository<T>]?: Repository<T>[P] extends (...args: any) => any ? MockFn<Repository<T>[P]> : any
// }

// export type MockRepo<T extends object> = {
//     [P in keyof Repository<T>]?: Repository<T>[P] extends (...args: any) => any ? MockFn<Repository<T>[P]> : any
// }

export const RepositoryMockFactory: () => MockType<Repository<any>> = () => ({
    find: jest.fn(),
    findOne: jest.fn(),
    create: jest.fn(),
    save: jest.fn(),
    delete: jest.fn(),
});

// export const createMockRepo = <T = any[]>(): MockRepo<T extends object ? T : any> => ({
//     find: jest.fn(),
//     findOne: jest.fn(),
//     create: jest.fn(),
//     save: jest.fn(),
//     delete: jest.fn(),
// });
