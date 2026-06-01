
/**
 * Client
**/

import * as runtime from './runtime/library.js';
import $Types = runtime.Types // general types
import $Public = runtime.Types.Public
import $Utils = runtime.Types.Utils
import $Extensions = runtime.Types.Extensions
import $Result = runtime.Types.Result

export type PrismaPromise<T> = $Public.PrismaPromise<T>


/**
 * Model Student
 * 
 */
export type Student = $Result.DefaultSelection<Prisma.$StudentPayload>
/**
 * Model StudentDocument
 * 
 */
export type StudentDocument = $Result.DefaultSelection<Prisma.$StudentDocumentPayload>
/**
 * Model Teacher
 * 
 */
export type Teacher = $Result.DefaultSelection<Prisma.$TeacherPayload>
/**
 * Model Group
 * 
 */
export type Group = $Result.DefaultSelection<Prisma.$GroupPayload>
/**
 * Model StudentGroup
 * 
 */
export type StudentGroup = $Result.DefaultSelection<Prisma.$StudentGroupPayload>
/**
 * Model Attendance
 * 
 */
export type Attendance = $Result.DefaultSelection<Prisma.$AttendancePayload>
/**
 * Model Memorization
 * 
 */
export type Memorization = $Result.DefaultSelection<Prisma.$MemorizationPayload>
/**
 * Model Certificate
 * 
 */
export type Certificate = $Result.DefaultSelection<Prisma.$CertificatePayload>
/**
 * Model LibraryItem
 * 
 */
export type LibraryItem = $Result.DefaultSelection<Prisma.$LibraryItemPayload>
/**
 * Model SchoolSettings
 * 
 */
export type SchoolSettings = $Result.DefaultSelection<Prisma.$SchoolSettingsPayload>
/**
 * Model Category
 * 
 */
export type Category = $Result.DefaultSelection<Prisma.$CategoryPayload>
/**
 * Model MemorizationPlan
 * 
 */
export type MemorizationPlan = $Result.DefaultSelection<Prisma.$MemorizationPlanPayload>

/**
 * ##  Prisma Client ʲˢ
 * 
 * Type-safe database client for TypeScript & Node.js
 * @example
 * ```
 * const prisma = new PrismaClient()
 * // Fetch zero or more Students
 * const students = await prisma.student.findMany()
 * ```
 *
 * 
 * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
 */
export class PrismaClient<
  ClientOptions extends Prisma.PrismaClientOptions = Prisma.PrismaClientOptions,
  U = 'log' extends keyof ClientOptions ? ClientOptions['log'] extends Array<Prisma.LogLevel | Prisma.LogDefinition> ? Prisma.GetEvents<ClientOptions['log']> : never : never,
  ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs
> {
  [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['other'] }

    /**
   * ##  Prisma Client ʲˢ
   * 
   * Type-safe database client for TypeScript & Node.js
   * @example
   * ```
   * const prisma = new PrismaClient()
   * // Fetch zero or more Students
   * const students = await prisma.student.findMany()
   * ```
   *
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client).
   */

  constructor(optionsArg ?: Prisma.Subset<ClientOptions, Prisma.PrismaClientOptions>);
  $on<V extends U>(eventType: V, callback: (event: V extends 'query' ? Prisma.QueryEvent : Prisma.LogEvent) => void): void;

  /**
   * Connect with the database
   */
  $connect(): $Utils.JsPromise<void>;

  /**
   * Disconnect from the database
   */
  $disconnect(): $Utils.JsPromise<void>;

  /**
   * Add a middleware
   * @deprecated since 4.16.0. For new code, prefer client extensions instead.
   * @see https://pris.ly/d/extensions
   */
  $use(cb: Prisma.Middleware): void

/**
   * Executes a prepared raw query and returns the number of affected rows.
   * @example
   * ```
   * const result = await prisma.$executeRaw`UPDATE User SET cool = ${true} WHERE email = ${'user@email.com'};`
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Executes a raw query and returns the number of affected rows.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$executeRawUnsafe('UPDATE User SET cool = $1 WHERE email = $2 ;', true, 'user@email.com')
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $executeRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<number>;

  /**
   * Performs a prepared raw query and returns the `SELECT` data.
   * @example
   * ```
   * const result = await prisma.$queryRaw`SELECT * FROM User WHERE id = ${1} OR email = ${'user@email.com'};`
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRaw<T = unknown>(query: TemplateStringsArray | Prisma.Sql, ...values: any[]): Prisma.PrismaPromise<T>;

  /**
   * Performs a raw query and returns the `SELECT` data.
   * Susceptible to SQL injections, see documentation.
   * @example
   * ```
   * const result = await prisma.$queryRawUnsafe('SELECT * FROM User WHERE id = $1 OR email = $2;', 1, 'user@email.com')
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/raw-database-access).
   */
  $queryRawUnsafe<T = unknown>(query: string, ...values: any[]): Prisma.PrismaPromise<T>;


  /**
   * Allows the running of a sequence of read/write operations that are guaranteed to either succeed or fail as a whole.
   * @example
   * ```
   * const [george, bob, alice] = await prisma.$transaction([
   *   prisma.user.create({ data: { name: 'George' } }),
   *   prisma.user.create({ data: { name: 'Bob' } }),
   *   prisma.user.create({ data: { name: 'Alice' } }),
   * ])
   * ```
   * 
   * Read more in our [docs](https://www.prisma.io/docs/concepts/components/prisma-client/transactions).
   */
  $transaction<P extends Prisma.PrismaPromise<any>[]>(arg: [...P], options?: { isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<runtime.Types.Utils.UnwrapTuple<P>>

  $transaction<R>(fn: (prisma: Omit<PrismaClient, runtime.ITXClientDenyList>) => $Utils.JsPromise<R>, options?: { maxWait?: number, timeout?: number, isolationLevel?: Prisma.TransactionIsolationLevel }): $Utils.JsPromise<R>


  $extends: $Extensions.ExtendsHook<"extends", Prisma.TypeMapCb, ExtArgs>

      /**
   * `prisma.student`: Exposes CRUD operations for the **Student** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Students
    * const students = await prisma.student.findMany()
    * ```
    */
  get student(): Prisma.StudentDelegate<ExtArgs>;

  /**
   * `prisma.studentDocument`: Exposes CRUD operations for the **StudentDocument** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more StudentDocuments
    * const studentDocuments = await prisma.studentDocument.findMany()
    * ```
    */
  get studentDocument(): Prisma.StudentDocumentDelegate<ExtArgs>;

  /**
   * `prisma.teacher`: Exposes CRUD operations for the **Teacher** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Teachers
    * const teachers = await prisma.teacher.findMany()
    * ```
    */
  get teacher(): Prisma.TeacherDelegate<ExtArgs>;

  /**
   * `prisma.group`: Exposes CRUD operations for the **Group** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Groups
    * const groups = await prisma.group.findMany()
    * ```
    */
  get group(): Prisma.GroupDelegate<ExtArgs>;

  /**
   * `prisma.studentGroup`: Exposes CRUD operations for the **StudentGroup** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more StudentGroups
    * const studentGroups = await prisma.studentGroup.findMany()
    * ```
    */
  get studentGroup(): Prisma.StudentGroupDelegate<ExtArgs>;

  /**
   * `prisma.attendance`: Exposes CRUD operations for the **Attendance** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Attendances
    * const attendances = await prisma.attendance.findMany()
    * ```
    */
  get attendance(): Prisma.AttendanceDelegate<ExtArgs>;

  /**
   * `prisma.memorization`: Exposes CRUD operations for the **Memorization** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Memorizations
    * const memorizations = await prisma.memorization.findMany()
    * ```
    */
  get memorization(): Prisma.MemorizationDelegate<ExtArgs>;

  /**
   * `prisma.certificate`: Exposes CRUD operations for the **Certificate** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Certificates
    * const certificates = await prisma.certificate.findMany()
    * ```
    */
  get certificate(): Prisma.CertificateDelegate<ExtArgs>;

  /**
   * `prisma.libraryItem`: Exposes CRUD operations for the **LibraryItem** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more LibraryItems
    * const libraryItems = await prisma.libraryItem.findMany()
    * ```
    */
  get libraryItem(): Prisma.LibraryItemDelegate<ExtArgs>;

  /**
   * `prisma.schoolSettings`: Exposes CRUD operations for the **SchoolSettings** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more SchoolSettings
    * const schoolSettings = await prisma.schoolSettings.findMany()
    * ```
    */
  get schoolSettings(): Prisma.SchoolSettingsDelegate<ExtArgs>;

  /**
   * `prisma.category`: Exposes CRUD operations for the **Category** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more Categories
    * const categories = await prisma.category.findMany()
    * ```
    */
  get category(): Prisma.CategoryDelegate<ExtArgs>;

  /**
   * `prisma.memorizationPlan`: Exposes CRUD operations for the **MemorizationPlan** model.
    * Example usage:
    * ```ts
    * // Fetch zero or more MemorizationPlans
    * const memorizationPlans = await prisma.memorizationPlan.findMany()
    * ```
    */
  get memorizationPlan(): Prisma.MemorizationPlanDelegate<ExtArgs>;
}

export namespace Prisma {
  export import DMMF = runtime.DMMF

  export type PrismaPromise<T> = $Public.PrismaPromise<T>

  /**
   * Validator
   */
  export import validator = runtime.Public.validator

  /**
   * Prisma Errors
   */
  export import PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError
  export import PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError
  export import PrismaClientRustPanicError = runtime.PrismaClientRustPanicError
  export import PrismaClientInitializationError = runtime.PrismaClientInitializationError
  export import PrismaClientValidationError = runtime.PrismaClientValidationError
  export import NotFoundError = runtime.NotFoundError

  /**
   * Re-export of sql-template-tag
   */
  export import sql = runtime.sqltag
  export import empty = runtime.empty
  export import join = runtime.join
  export import raw = runtime.raw
  export import Sql = runtime.Sql



  /**
   * Decimal.js
   */
  export import Decimal = runtime.Decimal

  export type DecimalJsLike = runtime.DecimalJsLike

  /**
   * Metrics 
   */
  export type Metrics = runtime.Metrics
  export type Metric<T> = runtime.Metric<T>
  export type MetricHistogram = runtime.MetricHistogram
  export type MetricHistogramBucket = runtime.MetricHistogramBucket

  /**
  * Extensions
  */
  export import Extension = $Extensions.UserArgs
  export import getExtensionContext = runtime.Extensions.getExtensionContext
  export import Args = $Public.Args
  export import Payload = $Public.Payload
  export import Result = $Public.Result
  export import Exact = $Public.Exact

  /**
   * Prisma Client JS version: 5.22.0
   * Query Engine version: 605197351a3c8bdd595af2d2a9bc3025bca48ea2
   */
  export type PrismaVersion = {
    client: string
  }

  export const prismaVersion: PrismaVersion 

  /**
   * Utility Types
   */


  export import JsonObject = runtime.JsonObject
  export import JsonArray = runtime.JsonArray
  export import JsonValue = runtime.JsonValue
  export import InputJsonObject = runtime.InputJsonObject
  export import InputJsonArray = runtime.InputJsonArray
  export import InputJsonValue = runtime.InputJsonValue

  /**
   * Types of the values used to represent different kinds of `null` values when working with JSON fields.
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  namespace NullTypes {
    /**
    * Type of `Prisma.DbNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.DbNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class DbNull {
      private DbNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.JsonNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.JsonNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class JsonNull {
      private JsonNull: never
      private constructor()
    }

    /**
    * Type of `Prisma.AnyNull`.
    * 
    * You cannot use other instances of this class. Please use the `Prisma.AnyNull` value.
    * 
    * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
    */
    class AnyNull {
      private AnyNull: never
      private constructor()
    }
  }

  /**
   * Helper for filtering JSON entries that have `null` on the database (empty on the db)
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const DbNull: NullTypes.DbNull

  /**
   * Helper for filtering JSON entries that have JSON `null` values (not empty on the db)
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const JsonNull: NullTypes.JsonNull

  /**
   * Helper for filtering JSON entries that are `Prisma.DbNull` or `Prisma.JsonNull`
   * 
   * @see https://www.prisma.io/docs/concepts/components/prisma-client/working-with-fields/working-with-json-fields#filtering-on-a-json-field
   */
  export const AnyNull: NullTypes.AnyNull

  type SelectAndInclude = {
    select: any
    include: any
  }

  type SelectAndOmit = {
    select: any
    omit: any
  }

  /**
   * Get the type of the value, that the Promise holds.
   */
  export type PromiseType<T extends PromiseLike<any>> = T extends PromiseLike<infer U> ? U : T;

  /**
   * Get the return type of a function which returns a Promise.
   */
  export type PromiseReturnType<T extends (...args: any) => $Utils.JsPromise<any>> = PromiseType<ReturnType<T>>

  /**
   * From T, pick a set of properties whose keys are in the union K
   */
  type Prisma__Pick<T, K extends keyof T> = {
      [P in K]: T[P];
  };


  export type Enumerable<T> = T | Array<T>;

  export type RequiredKeys<T> = {
    [K in keyof T]-?: {} extends Prisma__Pick<T, K> ? never : K
  }[keyof T]

  export type TruthyKeys<T> = keyof {
    [K in keyof T as T[K] extends false | undefined | null ? never : K]: K
  }

  export type TrueKeys<T> = TruthyKeys<Prisma__Pick<T, RequiredKeys<T>>>

  /**
   * Subset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection
   */
  export type Subset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never;
  };

  /**
   * SelectSubset
   * @desc From `T` pick properties that exist in `U`. Simple version of Intersection.
   * Additionally, it validates, if both select and include are present. If the case, it errors.
   */
  export type SelectSubset<T, U> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    (T extends SelectAndInclude
      ? 'Please either choose `select` or `include`.'
      : T extends SelectAndOmit
        ? 'Please either choose `select` or `omit`.'
        : {})

  /**
   * Subset + Intersection
   * @desc From `T` pick properties that exist in `U` and intersect `K`
   */
  export type SubsetIntersection<T, U, K> = {
    [key in keyof T]: key extends keyof U ? T[key] : never
  } &
    K

  type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };

  /**
   * XOR is needed to have a real mutually exclusive union type
   * https://stackoverflow.com/questions/42123407/does-typescript-support-mutually-exclusive-types
   */
  type XOR<T, U> =
    T extends object ?
    U extends object ?
      (Without<T, U> & U) | (Without<U, T> & T)
    : U : T


  /**
   * Is T a Record?
   */
  type IsObject<T extends any> = T extends Array<any>
  ? False
  : T extends Date
  ? False
  : T extends Uint8Array
  ? False
  : T extends BigInt
  ? False
  : T extends object
  ? True
  : False


  /**
   * If it's T[], return T
   */
  export type UnEnumerate<T extends unknown> = T extends Array<infer U> ? U : T

  /**
   * From ts-toolbelt
   */

  type __Either<O extends object, K extends Key> = Omit<O, K> &
    {
      // Merge all but K
      [P in K]: Prisma__Pick<O, P & keyof O> // With K possibilities
    }[K]

  type EitherStrict<O extends object, K extends Key> = Strict<__Either<O, K>>

  type EitherLoose<O extends object, K extends Key> = ComputeRaw<__Either<O, K>>

  type _Either<
    O extends object,
    K extends Key,
    strict extends Boolean
  > = {
    1: EitherStrict<O, K>
    0: EitherLoose<O, K>
  }[strict]

  type Either<
    O extends object,
    K extends Key,
    strict extends Boolean = 1
  > = O extends unknown ? _Either<O, K, strict> : never

  export type Union = any

  type PatchUndefined<O extends object, O1 extends object> = {
    [K in keyof O]: O[K] extends undefined ? At<O1, K> : O[K]
  } & {}

  /** Helper Types for "Merge" **/
  export type IntersectOf<U extends Union> = (
    U extends unknown ? (k: U) => void : never
  ) extends (k: infer I) => void
    ? I
    : never

  export type Overwrite<O extends object, O1 extends object> = {
      [K in keyof O]: K extends keyof O1 ? O1[K] : O[K];
  } & {};

  type _Merge<U extends object> = IntersectOf<Overwrite<U, {
      [K in keyof U]-?: At<U, K>;
  }>>;

  type Key = string | number | symbol;
  type AtBasic<O extends object, K extends Key> = K extends keyof O ? O[K] : never;
  type AtStrict<O extends object, K extends Key> = O[K & keyof O];
  type AtLoose<O extends object, K extends Key> = O extends unknown ? AtStrict<O, K> : never;
  export type At<O extends object, K extends Key, strict extends Boolean = 1> = {
      1: AtStrict<O, K>;
      0: AtLoose<O, K>;
  }[strict];

  export type ComputeRaw<A extends any> = A extends Function ? A : {
    [K in keyof A]: A[K];
  } & {};

  export type OptionalFlat<O> = {
    [K in keyof O]?: O[K];
  } & {};

  type _Record<K extends keyof any, T> = {
    [P in K]: T;
  };

  // cause typescript not to expand types and preserve names
  type NoExpand<T> = T extends unknown ? T : never;

  // this type assumes the passed object is entirely optional
  type AtLeast<O extends object, K extends string> = NoExpand<
    O extends unknown
    ? | (K extends keyof O ? { [P in K]: O[P] } & O : O)
      | {[P in keyof O as P extends K ? K : never]-?: O[P]} & O
    : never>;

  type _Strict<U, _U = U> = U extends unknown ? U & OptionalFlat<_Record<Exclude<Keys<_U>, keyof U>, never>> : never;

  export type Strict<U extends object> = ComputeRaw<_Strict<U>>;
  /** End Helper Types for "Merge" **/

  export type Merge<U extends object> = ComputeRaw<_Merge<Strict<U>>>;

  /**
  A [[Boolean]]
  */
  export type Boolean = True | False

  // /**
  // 1
  // */
  export type True = 1

  /**
  0
  */
  export type False = 0

  export type Not<B extends Boolean> = {
    0: 1
    1: 0
  }[B]

  export type Extends<A1 extends any, A2 extends any> = [A1] extends [never]
    ? 0 // anything `never` is false
    : A1 extends A2
    ? 1
    : 0

  export type Has<U extends Union, U1 extends Union> = Not<
    Extends<Exclude<U1, U>, U1>
  >

  export type Or<B1 extends Boolean, B2 extends Boolean> = {
    0: {
      0: 0
      1: 1
    }
    1: {
      0: 1
      1: 1
    }
  }[B1][B2]

  export type Keys<U extends Union> = U extends unknown ? keyof U : never

  type Cast<A, B> = A extends B ? A : B;

  export const type: unique symbol;



  /**
   * Used by group by
   */

  export type GetScalarType<T, O> = O extends object ? {
    [P in keyof T]: P extends keyof O
      ? O[P]
      : never
  } : never

  type FieldPaths<
    T,
    U = Omit<T, '_avg' | '_sum' | '_count' | '_min' | '_max'>
  > = IsObject<T> extends True ? U : T

  type GetHavingFields<T> = {
    [K in keyof T]: Or<
      Or<Extends<'OR', K>, Extends<'AND', K>>,
      Extends<'NOT', K>
    > extends True
      ? // infer is only needed to not hit TS limit
        // based on the brilliant idea of Pierre-Antoine Mills
        // https://github.com/microsoft/TypeScript/issues/30188#issuecomment-478938437
        T[K] extends infer TK
        ? GetHavingFields<UnEnumerate<TK> extends object ? Merge<UnEnumerate<TK>> : never>
        : never
      : {} extends FieldPaths<T[K]>
      ? never
      : K
  }[keyof T]

  /**
   * Convert tuple to union
   */
  type _TupleToUnion<T> = T extends (infer E)[] ? E : never
  type TupleToUnion<K extends readonly any[]> = _TupleToUnion<K>
  type MaybeTupleToUnion<T> = T extends any[] ? TupleToUnion<T> : T

  /**
   * Like `Pick`, but additionally can also accept an array of keys
   */
  type PickEnumerable<T, K extends Enumerable<keyof T> | keyof T> = Prisma__Pick<T, MaybeTupleToUnion<K>>

  /**
   * Exclude all keys with underscores
   */
  type ExcludeUnderscoreKeys<T extends string> = T extends `_${string}` ? never : T


  export type FieldRef<Model, FieldType> = runtime.FieldRef<Model, FieldType>

  type FieldRefInputType<Model, FieldType> = Model extends never ? never : FieldRef<Model, FieldType>


  export const ModelName: {
    Student: 'Student',
    StudentDocument: 'StudentDocument',
    Teacher: 'Teacher',
    Group: 'Group',
    StudentGroup: 'StudentGroup',
    Attendance: 'Attendance',
    Memorization: 'Memorization',
    Certificate: 'Certificate',
    LibraryItem: 'LibraryItem',
    SchoolSettings: 'SchoolSettings',
    Category: 'Category',
    MemorizationPlan: 'MemorizationPlan'
  };

  export type ModelName = (typeof ModelName)[keyof typeof ModelName]


  export type Datasources = {
    db?: Datasource
  }

  interface TypeMapCb extends $Utils.Fn<{extArgs: $Extensions.InternalArgs, clientOptions: PrismaClientOptions }, $Utils.Record<string, any>> {
    returns: Prisma.TypeMap<this['params']['extArgs'], this['params']['clientOptions']>
  }

  export type TypeMap<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs, ClientOptions = {}> = {
    meta: {
      modelProps: "student" | "studentDocument" | "teacher" | "group" | "studentGroup" | "attendance" | "memorization" | "certificate" | "libraryItem" | "schoolSettings" | "category" | "memorizationPlan"
      txIsolationLevel: Prisma.TransactionIsolationLevel
    }
    model: {
      Student: {
        payload: Prisma.$StudentPayload<ExtArgs>
        fields: Prisma.StudentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.StudentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.StudentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload>
          }
          findFirst: {
            args: Prisma.StudentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.StudentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload>
          }
          findMany: {
            args: Prisma.StudentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload>[]
          }
          create: {
            args: Prisma.StudentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload>
          }
          createMany: {
            args: Prisma.StudentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.StudentCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload>[]
          }
          delete: {
            args: Prisma.StudentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload>
          }
          update: {
            args: Prisma.StudentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload>
          }
          deleteMany: {
            args: Prisma.StudentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.StudentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.StudentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentPayload>
          }
          aggregate: {
            args: Prisma.StudentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateStudent>
          }
          groupBy: {
            args: Prisma.StudentGroupByArgs<ExtArgs>
            result: $Utils.Optional<StudentGroupByOutputType>[]
          }
          count: {
            args: Prisma.StudentCountArgs<ExtArgs>
            result: $Utils.Optional<StudentCountAggregateOutputType> | number
          }
        }
      }
      StudentDocument: {
        payload: Prisma.$StudentDocumentPayload<ExtArgs>
        fields: Prisma.StudentDocumentFieldRefs
        operations: {
          findUnique: {
            args: Prisma.StudentDocumentFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentDocumentPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.StudentDocumentFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentDocumentPayload>
          }
          findFirst: {
            args: Prisma.StudentDocumentFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentDocumentPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.StudentDocumentFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentDocumentPayload>
          }
          findMany: {
            args: Prisma.StudentDocumentFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentDocumentPayload>[]
          }
          create: {
            args: Prisma.StudentDocumentCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentDocumentPayload>
          }
          createMany: {
            args: Prisma.StudentDocumentCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.StudentDocumentCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentDocumentPayload>[]
          }
          delete: {
            args: Prisma.StudentDocumentDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentDocumentPayload>
          }
          update: {
            args: Prisma.StudentDocumentUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentDocumentPayload>
          }
          deleteMany: {
            args: Prisma.StudentDocumentDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.StudentDocumentUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.StudentDocumentUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentDocumentPayload>
          }
          aggregate: {
            args: Prisma.StudentDocumentAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateStudentDocument>
          }
          groupBy: {
            args: Prisma.StudentDocumentGroupByArgs<ExtArgs>
            result: $Utils.Optional<StudentDocumentGroupByOutputType>[]
          }
          count: {
            args: Prisma.StudentDocumentCountArgs<ExtArgs>
            result: $Utils.Optional<StudentDocumentCountAggregateOutputType> | number
          }
        }
      }
      Teacher: {
        payload: Prisma.$TeacherPayload<ExtArgs>
        fields: Prisma.TeacherFieldRefs
        operations: {
          findUnique: {
            args: Prisma.TeacherFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeacherPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.TeacherFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeacherPayload>
          }
          findFirst: {
            args: Prisma.TeacherFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeacherPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.TeacherFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeacherPayload>
          }
          findMany: {
            args: Prisma.TeacherFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeacherPayload>[]
          }
          create: {
            args: Prisma.TeacherCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeacherPayload>
          }
          createMany: {
            args: Prisma.TeacherCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.TeacherCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeacherPayload>[]
          }
          delete: {
            args: Prisma.TeacherDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeacherPayload>
          }
          update: {
            args: Prisma.TeacherUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeacherPayload>
          }
          deleteMany: {
            args: Prisma.TeacherDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.TeacherUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.TeacherUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$TeacherPayload>
          }
          aggregate: {
            args: Prisma.TeacherAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateTeacher>
          }
          groupBy: {
            args: Prisma.TeacherGroupByArgs<ExtArgs>
            result: $Utils.Optional<TeacherGroupByOutputType>[]
          }
          count: {
            args: Prisma.TeacherCountArgs<ExtArgs>
            result: $Utils.Optional<TeacherCountAggregateOutputType> | number
          }
        }
      }
      Group: {
        payload: Prisma.$GroupPayload<ExtArgs>
        fields: Prisma.GroupFieldRefs
        operations: {
          findUnique: {
            args: Prisma.GroupFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GroupPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.GroupFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GroupPayload>
          }
          findFirst: {
            args: Prisma.GroupFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GroupPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.GroupFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GroupPayload>
          }
          findMany: {
            args: Prisma.GroupFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GroupPayload>[]
          }
          create: {
            args: Prisma.GroupCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GroupPayload>
          }
          createMany: {
            args: Prisma.GroupCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.GroupCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GroupPayload>[]
          }
          delete: {
            args: Prisma.GroupDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GroupPayload>
          }
          update: {
            args: Prisma.GroupUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GroupPayload>
          }
          deleteMany: {
            args: Prisma.GroupDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.GroupUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.GroupUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$GroupPayload>
          }
          aggregate: {
            args: Prisma.GroupAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateGroup>
          }
          groupBy: {
            args: Prisma.GroupGroupByArgs<ExtArgs>
            result: $Utils.Optional<GroupGroupByOutputType>[]
          }
          count: {
            args: Prisma.GroupCountArgs<ExtArgs>
            result: $Utils.Optional<GroupCountAggregateOutputType> | number
          }
        }
      }
      StudentGroup: {
        payload: Prisma.$StudentGroupPayload<ExtArgs>
        fields: Prisma.StudentGroupFieldRefs
        operations: {
          findUnique: {
            args: Prisma.StudentGroupFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentGroupPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.StudentGroupFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentGroupPayload>
          }
          findFirst: {
            args: Prisma.StudentGroupFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentGroupPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.StudentGroupFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentGroupPayload>
          }
          findMany: {
            args: Prisma.StudentGroupFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentGroupPayload>[]
          }
          create: {
            args: Prisma.StudentGroupCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentGroupPayload>
          }
          createMany: {
            args: Prisma.StudentGroupCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.StudentGroupCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentGroupPayload>[]
          }
          delete: {
            args: Prisma.StudentGroupDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentGroupPayload>
          }
          update: {
            args: Prisma.StudentGroupUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentGroupPayload>
          }
          deleteMany: {
            args: Prisma.StudentGroupDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.StudentGroupUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.StudentGroupUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$StudentGroupPayload>
          }
          aggregate: {
            args: Prisma.StudentGroupAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateStudentGroup>
          }
          groupBy: {
            args: Prisma.StudentGroupGroupByArgs<ExtArgs>
            result: $Utils.Optional<StudentGroupGroupByOutputType>[]
          }
          count: {
            args: Prisma.StudentGroupCountArgs<ExtArgs>
            result: $Utils.Optional<StudentGroupCountAggregateOutputType> | number
          }
        }
      }
      Attendance: {
        payload: Prisma.$AttendancePayload<ExtArgs>
        fields: Prisma.AttendanceFieldRefs
        operations: {
          findUnique: {
            args: Prisma.AttendanceFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AttendancePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.AttendanceFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AttendancePayload>
          }
          findFirst: {
            args: Prisma.AttendanceFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AttendancePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.AttendanceFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AttendancePayload>
          }
          findMany: {
            args: Prisma.AttendanceFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AttendancePayload>[]
          }
          create: {
            args: Prisma.AttendanceCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AttendancePayload>
          }
          createMany: {
            args: Prisma.AttendanceCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.AttendanceCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AttendancePayload>[]
          }
          delete: {
            args: Prisma.AttendanceDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AttendancePayload>
          }
          update: {
            args: Prisma.AttendanceUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AttendancePayload>
          }
          deleteMany: {
            args: Prisma.AttendanceDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.AttendanceUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.AttendanceUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$AttendancePayload>
          }
          aggregate: {
            args: Prisma.AttendanceAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateAttendance>
          }
          groupBy: {
            args: Prisma.AttendanceGroupByArgs<ExtArgs>
            result: $Utils.Optional<AttendanceGroupByOutputType>[]
          }
          count: {
            args: Prisma.AttendanceCountArgs<ExtArgs>
            result: $Utils.Optional<AttendanceCountAggregateOutputType> | number
          }
        }
      }
      Memorization: {
        payload: Prisma.$MemorizationPayload<ExtArgs>
        fields: Prisma.MemorizationFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MemorizationFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MemorizationPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MemorizationFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MemorizationPayload>
          }
          findFirst: {
            args: Prisma.MemorizationFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MemorizationPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MemorizationFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MemorizationPayload>
          }
          findMany: {
            args: Prisma.MemorizationFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MemorizationPayload>[]
          }
          create: {
            args: Prisma.MemorizationCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MemorizationPayload>
          }
          createMany: {
            args: Prisma.MemorizationCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MemorizationCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MemorizationPayload>[]
          }
          delete: {
            args: Prisma.MemorizationDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MemorizationPayload>
          }
          update: {
            args: Prisma.MemorizationUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MemorizationPayload>
          }
          deleteMany: {
            args: Prisma.MemorizationDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MemorizationUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.MemorizationUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MemorizationPayload>
          }
          aggregate: {
            args: Prisma.MemorizationAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMemorization>
          }
          groupBy: {
            args: Prisma.MemorizationGroupByArgs<ExtArgs>
            result: $Utils.Optional<MemorizationGroupByOutputType>[]
          }
          count: {
            args: Prisma.MemorizationCountArgs<ExtArgs>
            result: $Utils.Optional<MemorizationCountAggregateOutputType> | number
          }
        }
      }
      Certificate: {
        payload: Prisma.$CertificatePayload<ExtArgs>
        fields: Prisma.CertificateFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CertificateFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CertificatePayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CertificateFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CertificatePayload>
          }
          findFirst: {
            args: Prisma.CertificateFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CertificatePayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CertificateFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CertificatePayload>
          }
          findMany: {
            args: Prisma.CertificateFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CertificatePayload>[]
          }
          create: {
            args: Prisma.CertificateCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CertificatePayload>
          }
          createMany: {
            args: Prisma.CertificateCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CertificateCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CertificatePayload>[]
          }
          delete: {
            args: Prisma.CertificateDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CertificatePayload>
          }
          update: {
            args: Prisma.CertificateUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CertificatePayload>
          }
          deleteMany: {
            args: Prisma.CertificateDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CertificateUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.CertificateUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CertificatePayload>
          }
          aggregate: {
            args: Prisma.CertificateAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCertificate>
          }
          groupBy: {
            args: Prisma.CertificateGroupByArgs<ExtArgs>
            result: $Utils.Optional<CertificateGroupByOutputType>[]
          }
          count: {
            args: Prisma.CertificateCountArgs<ExtArgs>
            result: $Utils.Optional<CertificateCountAggregateOutputType> | number
          }
        }
      }
      LibraryItem: {
        payload: Prisma.$LibraryItemPayload<ExtArgs>
        fields: Prisma.LibraryItemFieldRefs
        operations: {
          findUnique: {
            args: Prisma.LibraryItemFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LibraryItemPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.LibraryItemFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LibraryItemPayload>
          }
          findFirst: {
            args: Prisma.LibraryItemFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LibraryItemPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.LibraryItemFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LibraryItemPayload>
          }
          findMany: {
            args: Prisma.LibraryItemFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LibraryItemPayload>[]
          }
          create: {
            args: Prisma.LibraryItemCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LibraryItemPayload>
          }
          createMany: {
            args: Prisma.LibraryItemCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.LibraryItemCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LibraryItemPayload>[]
          }
          delete: {
            args: Prisma.LibraryItemDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LibraryItemPayload>
          }
          update: {
            args: Prisma.LibraryItemUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LibraryItemPayload>
          }
          deleteMany: {
            args: Prisma.LibraryItemDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.LibraryItemUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.LibraryItemUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$LibraryItemPayload>
          }
          aggregate: {
            args: Prisma.LibraryItemAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateLibraryItem>
          }
          groupBy: {
            args: Prisma.LibraryItemGroupByArgs<ExtArgs>
            result: $Utils.Optional<LibraryItemGroupByOutputType>[]
          }
          count: {
            args: Prisma.LibraryItemCountArgs<ExtArgs>
            result: $Utils.Optional<LibraryItemCountAggregateOutputType> | number
          }
        }
      }
      SchoolSettings: {
        payload: Prisma.$SchoolSettingsPayload<ExtArgs>
        fields: Prisma.SchoolSettingsFieldRefs
        operations: {
          findUnique: {
            args: Prisma.SchoolSettingsFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SchoolSettingsPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.SchoolSettingsFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SchoolSettingsPayload>
          }
          findFirst: {
            args: Prisma.SchoolSettingsFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SchoolSettingsPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.SchoolSettingsFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SchoolSettingsPayload>
          }
          findMany: {
            args: Prisma.SchoolSettingsFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SchoolSettingsPayload>[]
          }
          create: {
            args: Prisma.SchoolSettingsCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SchoolSettingsPayload>
          }
          createMany: {
            args: Prisma.SchoolSettingsCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.SchoolSettingsCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SchoolSettingsPayload>[]
          }
          delete: {
            args: Prisma.SchoolSettingsDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SchoolSettingsPayload>
          }
          update: {
            args: Prisma.SchoolSettingsUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SchoolSettingsPayload>
          }
          deleteMany: {
            args: Prisma.SchoolSettingsDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.SchoolSettingsUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.SchoolSettingsUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$SchoolSettingsPayload>
          }
          aggregate: {
            args: Prisma.SchoolSettingsAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateSchoolSettings>
          }
          groupBy: {
            args: Prisma.SchoolSettingsGroupByArgs<ExtArgs>
            result: $Utils.Optional<SchoolSettingsGroupByOutputType>[]
          }
          count: {
            args: Prisma.SchoolSettingsCountArgs<ExtArgs>
            result: $Utils.Optional<SchoolSettingsCountAggregateOutputType> | number
          }
        }
      }
      Category: {
        payload: Prisma.$CategoryPayload<ExtArgs>
        fields: Prisma.CategoryFieldRefs
        operations: {
          findUnique: {
            args: Prisma.CategoryFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.CategoryFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryPayload>
          }
          findFirst: {
            args: Prisma.CategoryFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.CategoryFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryPayload>
          }
          findMany: {
            args: Prisma.CategoryFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryPayload>[]
          }
          create: {
            args: Prisma.CategoryCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryPayload>
          }
          createMany: {
            args: Prisma.CategoryCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.CategoryCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryPayload>[]
          }
          delete: {
            args: Prisma.CategoryDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryPayload>
          }
          update: {
            args: Prisma.CategoryUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryPayload>
          }
          deleteMany: {
            args: Prisma.CategoryDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.CategoryUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.CategoryUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$CategoryPayload>
          }
          aggregate: {
            args: Prisma.CategoryAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateCategory>
          }
          groupBy: {
            args: Prisma.CategoryGroupByArgs<ExtArgs>
            result: $Utils.Optional<CategoryGroupByOutputType>[]
          }
          count: {
            args: Prisma.CategoryCountArgs<ExtArgs>
            result: $Utils.Optional<CategoryCountAggregateOutputType> | number
          }
        }
      }
      MemorizationPlan: {
        payload: Prisma.$MemorizationPlanPayload<ExtArgs>
        fields: Prisma.MemorizationPlanFieldRefs
        operations: {
          findUnique: {
            args: Prisma.MemorizationPlanFindUniqueArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MemorizationPlanPayload> | null
          }
          findUniqueOrThrow: {
            args: Prisma.MemorizationPlanFindUniqueOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MemorizationPlanPayload>
          }
          findFirst: {
            args: Prisma.MemorizationPlanFindFirstArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MemorizationPlanPayload> | null
          }
          findFirstOrThrow: {
            args: Prisma.MemorizationPlanFindFirstOrThrowArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MemorizationPlanPayload>
          }
          findMany: {
            args: Prisma.MemorizationPlanFindManyArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MemorizationPlanPayload>[]
          }
          create: {
            args: Prisma.MemorizationPlanCreateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MemorizationPlanPayload>
          }
          createMany: {
            args: Prisma.MemorizationPlanCreateManyArgs<ExtArgs>
            result: BatchPayload
          }
          createManyAndReturn: {
            args: Prisma.MemorizationPlanCreateManyAndReturnArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MemorizationPlanPayload>[]
          }
          delete: {
            args: Prisma.MemorizationPlanDeleteArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MemorizationPlanPayload>
          }
          update: {
            args: Prisma.MemorizationPlanUpdateArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MemorizationPlanPayload>
          }
          deleteMany: {
            args: Prisma.MemorizationPlanDeleteManyArgs<ExtArgs>
            result: BatchPayload
          }
          updateMany: {
            args: Prisma.MemorizationPlanUpdateManyArgs<ExtArgs>
            result: BatchPayload
          }
          upsert: {
            args: Prisma.MemorizationPlanUpsertArgs<ExtArgs>
            result: $Utils.PayloadToResult<Prisma.$MemorizationPlanPayload>
          }
          aggregate: {
            args: Prisma.MemorizationPlanAggregateArgs<ExtArgs>
            result: $Utils.Optional<AggregateMemorizationPlan>
          }
          groupBy: {
            args: Prisma.MemorizationPlanGroupByArgs<ExtArgs>
            result: $Utils.Optional<MemorizationPlanGroupByOutputType>[]
          }
          count: {
            args: Prisma.MemorizationPlanCountArgs<ExtArgs>
            result: $Utils.Optional<MemorizationPlanCountAggregateOutputType> | number
          }
        }
      }
    }
  } & {
    other: {
      payload: any
      operations: {
        $executeRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $executeRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
        $queryRaw: {
          args: [query: TemplateStringsArray | Prisma.Sql, ...values: any[]],
          result: any
        }
        $queryRawUnsafe: {
          args: [query: string, ...values: any[]],
          result: any
        }
      }
    }
  }
  export const defineExtension: $Extensions.ExtendsHook<"define", Prisma.TypeMapCb, $Extensions.DefaultArgs>
  export type DefaultPrismaClient = PrismaClient
  export type ErrorFormat = 'pretty' | 'colorless' | 'minimal'
  export interface PrismaClientOptions {
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasources?: Datasources
    /**
     * Overwrites the datasource url from your schema.prisma file
     */
    datasourceUrl?: string
    /**
     * @default "colorless"
     */
    errorFormat?: ErrorFormat
    /**
     * @example
     * ```
     * // Defaults to stdout
     * log: ['query', 'info', 'warn', 'error']
     * 
     * // Emit as events
     * log: [
     *   { emit: 'stdout', level: 'query' },
     *   { emit: 'stdout', level: 'info' },
     *   { emit: 'stdout', level: 'warn' }
     *   { emit: 'stdout', level: 'error' }
     * ]
     * ```
     * Read more in our [docs](https://www.prisma.io/docs/reference/tools-and-interfaces/prisma-client/logging#the-log-option).
     */
    log?: (LogLevel | LogDefinition)[]
    /**
     * The default values for transactionOptions
     * maxWait ?= 2000
     * timeout ?= 5000
     */
    transactionOptions?: {
      maxWait?: number
      timeout?: number
      isolationLevel?: Prisma.TransactionIsolationLevel
    }
  }


  /* Types for Logging */
  export type LogLevel = 'info' | 'query' | 'warn' | 'error'
  export type LogDefinition = {
    level: LogLevel
    emit: 'stdout' | 'event'
  }

  export type GetLogType<T extends LogLevel | LogDefinition> = T extends LogDefinition ? T['emit'] extends 'event' ? T['level'] : never : never
  export type GetEvents<T extends any> = T extends Array<LogLevel | LogDefinition> ?
    GetLogType<T[0]> | GetLogType<T[1]> | GetLogType<T[2]> | GetLogType<T[3]>
    : never

  export type QueryEvent = {
    timestamp: Date
    query: string
    params: string
    duration: number
    target: string
  }

  export type LogEvent = {
    timestamp: Date
    message: string
    target: string
  }
  /* End Types for Logging */


  export type PrismaAction =
    | 'findUnique'
    | 'findUniqueOrThrow'
    | 'findMany'
    | 'findFirst'
    | 'findFirstOrThrow'
    | 'create'
    | 'createMany'
    | 'createManyAndReturn'
    | 'update'
    | 'updateMany'
    | 'upsert'
    | 'delete'
    | 'deleteMany'
    | 'executeRaw'
    | 'queryRaw'
    | 'aggregate'
    | 'count'
    | 'runCommandRaw'
    | 'findRaw'
    | 'groupBy'

  /**
   * These options are being passed into the middleware as "params"
   */
  export type MiddlewareParams = {
    model?: ModelName
    action: PrismaAction
    args: any
    dataPath: string[]
    runInTransaction: boolean
  }

  /**
   * The `T` type makes sure, that the `return proceed` is not forgotten in the middleware implementation
   */
  export type Middleware<T = any> = (
    params: MiddlewareParams,
    next: (params: MiddlewareParams) => $Utils.JsPromise<T>,
  ) => $Utils.JsPromise<T>

  // tested in getLogLevel.test.ts
  export function getLogLevel(log: Array<LogLevel | LogDefinition>): LogLevel | undefined;

  /**
   * `PrismaClient` proxy available in interactive transactions.
   */
  export type TransactionClient = Omit<Prisma.DefaultPrismaClient, runtime.ITXClientDenyList>

  export type Datasource = {
    url?: string
  }

  /**
   * Count Types
   */


  /**
   * Count Type StudentCountOutputType
   */

  export type StudentCountOutputType = {
    groups: number
    attendances: number
    memorization: number
    certificates: number
    memorizationPlans: number
    documents: number
  }

  export type StudentCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    groups?: boolean | StudentCountOutputTypeCountGroupsArgs
    attendances?: boolean | StudentCountOutputTypeCountAttendancesArgs
    memorization?: boolean | StudentCountOutputTypeCountMemorizationArgs
    certificates?: boolean | StudentCountOutputTypeCountCertificatesArgs
    memorizationPlans?: boolean | StudentCountOutputTypeCountMemorizationPlansArgs
    documents?: boolean | StudentCountOutputTypeCountDocumentsArgs
  }

  // Custom InputTypes
  /**
   * StudentCountOutputType without action
   */
  export type StudentCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentCountOutputType
     */
    select?: StudentCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * StudentCountOutputType without action
   */
  export type StudentCountOutputTypeCountGroupsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: StudentGroupWhereInput
  }

  /**
   * StudentCountOutputType without action
   */
  export type StudentCountOutputTypeCountAttendancesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AttendanceWhereInput
  }

  /**
   * StudentCountOutputType without action
   */
  export type StudentCountOutputTypeCountMemorizationArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MemorizationWhereInput
  }

  /**
   * StudentCountOutputType without action
   */
  export type StudentCountOutputTypeCountCertificatesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CertificateWhereInput
  }

  /**
   * StudentCountOutputType without action
   */
  export type StudentCountOutputTypeCountMemorizationPlansArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MemorizationPlanWhereInput
  }

  /**
   * StudentCountOutputType without action
   */
  export type StudentCountOutputTypeCountDocumentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: StudentDocumentWhereInput
  }


  /**
   * Count Type TeacherCountOutputType
   */

  export type TeacherCountOutputType = {
    groups: number
  }

  export type TeacherCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    groups?: boolean | TeacherCountOutputTypeCountGroupsArgs
  }

  // Custom InputTypes
  /**
   * TeacherCountOutputType without action
   */
  export type TeacherCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the TeacherCountOutputType
     */
    select?: TeacherCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * TeacherCountOutputType without action
   */
  export type TeacherCountOutputTypeCountGroupsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: GroupWhereInput
  }


  /**
   * Count Type GroupCountOutputType
   */

  export type GroupCountOutputType = {
    students: number
  }

  export type GroupCountOutputTypeSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    students?: boolean | GroupCountOutputTypeCountStudentsArgs
  }

  // Custom InputTypes
  /**
   * GroupCountOutputType without action
   */
  export type GroupCountOutputTypeDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the GroupCountOutputType
     */
    select?: GroupCountOutputTypeSelect<ExtArgs> | null
  }

  /**
   * GroupCountOutputType without action
   */
  export type GroupCountOutputTypeCountStudentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: StudentGroupWhereInput
  }


  /**
   * Models
   */

  /**
   * Model Student
   */

  export type AggregateStudent = {
    _count: StudentCountAggregateOutputType | null
    _avg: StudentAvgAggregateOutputType | null
    _sum: StudentSumAggregateOutputType | null
    _min: StudentMinAggregateOutputType | null
    _max: StudentMaxAggregateOutputType | null
  }

  export type StudentAvgAggregateOutputType = {
    id: number | null
  }

  export type StudentSumAggregateOutputType = {
    id: number | null
  }

  export type StudentMinAggregateOutputType = {
    id: number | null
    uid: string | null
    firstName: string | null
    lastName: string | null
    birthDate: Date | null
    phone: string | null
    address: string | null
    guardian: string | null
    photo: string | null
    enrolledAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type StudentMaxAggregateOutputType = {
    id: number | null
    uid: string | null
    firstName: string | null
    lastName: string | null
    birthDate: Date | null
    phone: string | null
    address: string | null
    guardian: string | null
    photo: string | null
    enrolledAt: Date | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type StudentCountAggregateOutputType = {
    id: number
    uid: number
    firstName: number
    lastName: number
    birthDate: number
    phone: number
    address: number
    guardian: number
    photo: number
    enrolledAt: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type StudentAvgAggregateInputType = {
    id?: true
  }

  export type StudentSumAggregateInputType = {
    id?: true
  }

  export type StudentMinAggregateInputType = {
    id?: true
    uid?: true
    firstName?: true
    lastName?: true
    birthDate?: true
    phone?: true
    address?: true
    guardian?: true
    photo?: true
    enrolledAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type StudentMaxAggregateInputType = {
    id?: true
    uid?: true
    firstName?: true
    lastName?: true
    birthDate?: true
    phone?: true
    address?: true
    guardian?: true
    photo?: true
    enrolledAt?: true
    createdAt?: true
    updatedAt?: true
  }

  export type StudentCountAggregateInputType = {
    id?: true
    uid?: true
    firstName?: true
    lastName?: true
    birthDate?: true
    phone?: true
    address?: true
    guardian?: true
    photo?: true
    enrolledAt?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type StudentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Student to aggregate.
     */
    where?: StudentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Students to fetch.
     */
    orderBy?: StudentOrderByWithRelationInput | StudentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: StudentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Students from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Students.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Students
    **/
    _count?: true | StudentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: StudentAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: StudentSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: StudentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: StudentMaxAggregateInputType
  }

  export type GetStudentAggregateType<T extends StudentAggregateArgs> = {
        [P in keyof T & keyof AggregateStudent]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateStudent[P]>
      : GetScalarType<T[P], AggregateStudent[P]>
  }




  export type StudentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: StudentWhereInput
    orderBy?: StudentOrderByWithAggregationInput | StudentOrderByWithAggregationInput[]
    by: StudentScalarFieldEnum[] | StudentScalarFieldEnum
    having?: StudentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: StudentCountAggregateInputType | true
    _avg?: StudentAvgAggregateInputType
    _sum?: StudentSumAggregateInputType
    _min?: StudentMinAggregateInputType
    _max?: StudentMaxAggregateInputType
  }

  export type StudentGroupByOutputType = {
    id: number
    uid: string | null
    firstName: string
    lastName: string
    birthDate: Date | null
    phone: string | null
    address: string | null
    guardian: string | null
    photo: string | null
    enrolledAt: Date
    createdAt: Date
    updatedAt: Date
    _count: StudentCountAggregateOutputType | null
    _avg: StudentAvgAggregateOutputType | null
    _sum: StudentSumAggregateOutputType | null
    _min: StudentMinAggregateOutputType | null
    _max: StudentMaxAggregateOutputType | null
  }

  type GetStudentGroupByPayload<T extends StudentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<StudentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof StudentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], StudentGroupByOutputType[P]>
            : GetScalarType<T[P], StudentGroupByOutputType[P]>
        }
      >
    >


  export type StudentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    uid?: boolean
    firstName?: boolean
    lastName?: boolean
    birthDate?: boolean
    phone?: boolean
    address?: boolean
    guardian?: boolean
    photo?: boolean
    enrolledAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    groups?: boolean | Student$groupsArgs<ExtArgs>
    attendances?: boolean | Student$attendancesArgs<ExtArgs>
    memorization?: boolean | Student$memorizationArgs<ExtArgs>
    certificates?: boolean | Student$certificatesArgs<ExtArgs>
    memorizationPlans?: boolean | Student$memorizationPlansArgs<ExtArgs>
    documents?: boolean | Student$documentsArgs<ExtArgs>
    _count?: boolean | StudentCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["student"]>

  export type StudentSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    uid?: boolean
    firstName?: boolean
    lastName?: boolean
    birthDate?: boolean
    phone?: boolean
    address?: boolean
    guardian?: boolean
    photo?: boolean
    enrolledAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["student"]>

  export type StudentSelectScalar = {
    id?: boolean
    uid?: boolean
    firstName?: boolean
    lastName?: boolean
    birthDate?: boolean
    phone?: boolean
    address?: boolean
    guardian?: boolean
    photo?: boolean
    enrolledAt?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type StudentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    groups?: boolean | Student$groupsArgs<ExtArgs>
    attendances?: boolean | Student$attendancesArgs<ExtArgs>
    memorization?: boolean | Student$memorizationArgs<ExtArgs>
    certificates?: boolean | Student$certificatesArgs<ExtArgs>
    memorizationPlans?: boolean | Student$memorizationPlansArgs<ExtArgs>
    documents?: boolean | Student$documentsArgs<ExtArgs>
    _count?: boolean | StudentCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type StudentIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $StudentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Student"
    objects: {
      groups: Prisma.$StudentGroupPayload<ExtArgs>[]
      attendances: Prisma.$AttendancePayload<ExtArgs>[]
      memorization: Prisma.$MemorizationPayload<ExtArgs>[]
      certificates: Prisma.$CertificatePayload<ExtArgs>[]
      memorizationPlans: Prisma.$MemorizationPlanPayload<ExtArgs>[]
      documents: Prisma.$StudentDocumentPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      uid: string | null
      firstName: string
      lastName: string
      birthDate: Date | null
      phone: string | null
      address: string | null
      guardian: string | null
      photo: string | null
      enrolledAt: Date
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["student"]>
    composites: {}
  }

  type StudentGetPayload<S extends boolean | null | undefined | StudentDefaultArgs> = $Result.GetResult<Prisma.$StudentPayload, S>

  type StudentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<StudentFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: StudentCountAggregateInputType | true
    }

  export interface StudentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Student'], meta: { name: 'Student' } }
    /**
     * Find zero or one Student that matches the filter.
     * @param {StudentFindUniqueArgs} args - Arguments to find a Student
     * @example
     * // Get one Student
     * const student = await prisma.student.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends StudentFindUniqueArgs>(args: SelectSubset<T, StudentFindUniqueArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Student that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {StudentFindUniqueOrThrowArgs} args - Arguments to find a Student
     * @example
     * // Get one Student
     * const student = await prisma.student.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends StudentFindUniqueOrThrowArgs>(args: SelectSubset<T, StudentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Student that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentFindFirstArgs} args - Arguments to find a Student
     * @example
     * // Get one Student
     * const student = await prisma.student.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends StudentFindFirstArgs>(args?: SelectSubset<T, StudentFindFirstArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Student that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentFindFirstOrThrowArgs} args - Arguments to find a Student
     * @example
     * // Get one Student
     * const student = await prisma.student.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends StudentFindFirstOrThrowArgs>(args?: SelectSubset<T, StudentFindFirstOrThrowArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Students that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Students
     * const students = await prisma.student.findMany()
     * 
     * // Get first 10 Students
     * const students = await prisma.student.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const studentWithIdOnly = await prisma.student.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends StudentFindManyArgs>(args?: SelectSubset<T, StudentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Student.
     * @param {StudentCreateArgs} args - Arguments to create a Student.
     * @example
     * // Create one Student
     * const Student = await prisma.student.create({
     *   data: {
     *     // ... data to create a Student
     *   }
     * })
     * 
     */
    create<T extends StudentCreateArgs>(args: SelectSubset<T, StudentCreateArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Students.
     * @param {StudentCreateManyArgs} args - Arguments to create many Students.
     * @example
     * // Create many Students
     * const student = await prisma.student.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends StudentCreateManyArgs>(args?: SelectSubset<T, StudentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Students and returns the data saved in the database.
     * @param {StudentCreateManyAndReturnArgs} args - Arguments to create many Students.
     * @example
     * // Create many Students
     * const student = await prisma.student.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Students and only return the `id`
     * const studentWithIdOnly = await prisma.student.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends StudentCreateManyAndReturnArgs>(args?: SelectSubset<T, StudentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Student.
     * @param {StudentDeleteArgs} args - Arguments to delete one Student.
     * @example
     * // Delete one Student
     * const Student = await prisma.student.delete({
     *   where: {
     *     // ... filter to delete one Student
     *   }
     * })
     * 
     */
    delete<T extends StudentDeleteArgs>(args: SelectSubset<T, StudentDeleteArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Student.
     * @param {StudentUpdateArgs} args - Arguments to update one Student.
     * @example
     * // Update one Student
     * const student = await prisma.student.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends StudentUpdateArgs>(args: SelectSubset<T, StudentUpdateArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Students.
     * @param {StudentDeleteManyArgs} args - Arguments to filter Students to delete.
     * @example
     * // Delete a few Students
     * const { count } = await prisma.student.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends StudentDeleteManyArgs>(args?: SelectSubset<T, StudentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Students.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Students
     * const student = await prisma.student.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends StudentUpdateManyArgs>(args: SelectSubset<T, StudentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Student.
     * @param {StudentUpsertArgs} args - Arguments to update or create a Student.
     * @example
     * // Update or create a Student
     * const student = await prisma.student.upsert({
     *   create: {
     *     // ... data to create a Student
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Student we want to update
     *   }
     * })
     */
    upsert<T extends StudentUpsertArgs>(args: SelectSubset<T, StudentUpsertArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Students.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentCountArgs} args - Arguments to filter Students to count.
     * @example
     * // Count the number of Students
     * const count = await prisma.student.count({
     *   where: {
     *     // ... the filter for the Students we want to count
     *   }
     * })
    **/
    count<T extends StudentCountArgs>(
      args?: Subset<T, StudentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], StudentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Student.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends StudentAggregateArgs>(args: Subset<T, StudentAggregateArgs>): Prisma.PrismaPromise<GetStudentAggregateType<T>>

    /**
     * Group by Student.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends StudentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: StudentGroupByArgs['orderBy'] }
        : { orderBy?: StudentGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, StudentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetStudentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Student model
   */
  readonly fields: StudentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Student.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__StudentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    groups<T extends Student$groupsArgs<ExtArgs> = {}>(args?: Subset<T, Student$groupsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StudentGroupPayload<ExtArgs>, T, "findMany"> | Null>
    attendances<T extends Student$attendancesArgs<ExtArgs> = {}>(args?: Subset<T, Student$attendancesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AttendancePayload<ExtArgs>, T, "findMany"> | Null>
    memorization<T extends Student$memorizationArgs<ExtArgs> = {}>(args?: Subset<T, Student$memorizationArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MemorizationPayload<ExtArgs>, T, "findMany"> | Null>
    certificates<T extends Student$certificatesArgs<ExtArgs> = {}>(args?: Subset<T, Student$certificatesArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CertificatePayload<ExtArgs>, T, "findMany"> | Null>
    memorizationPlans<T extends Student$memorizationPlansArgs<ExtArgs> = {}>(args?: Subset<T, Student$memorizationPlansArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MemorizationPlanPayload<ExtArgs>, T, "findMany"> | Null>
    documents<T extends Student$documentsArgs<ExtArgs> = {}>(args?: Subset<T, Student$documentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StudentDocumentPayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Student model
   */ 
  interface StudentFieldRefs {
    readonly id: FieldRef<"Student", 'Int'>
    readonly uid: FieldRef<"Student", 'String'>
    readonly firstName: FieldRef<"Student", 'String'>
    readonly lastName: FieldRef<"Student", 'String'>
    readonly birthDate: FieldRef<"Student", 'DateTime'>
    readonly phone: FieldRef<"Student", 'String'>
    readonly address: FieldRef<"Student", 'String'>
    readonly guardian: FieldRef<"Student", 'String'>
    readonly photo: FieldRef<"Student", 'String'>
    readonly enrolledAt: FieldRef<"Student", 'DateTime'>
    readonly createdAt: FieldRef<"Student", 'DateTime'>
    readonly updatedAt: FieldRef<"Student", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Student findUnique
   */
  export type StudentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    /**
     * Filter, which Student to fetch.
     */
    where: StudentWhereUniqueInput
  }

  /**
   * Student findUniqueOrThrow
   */
  export type StudentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    /**
     * Filter, which Student to fetch.
     */
    where: StudentWhereUniqueInput
  }

  /**
   * Student findFirst
   */
  export type StudentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    /**
     * Filter, which Student to fetch.
     */
    where?: StudentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Students to fetch.
     */
    orderBy?: StudentOrderByWithRelationInput | StudentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Students.
     */
    cursor?: StudentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Students from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Students.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Students.
     */
    distinct?: StudentScalarFieldEnum | StudentScalarFieldEnum[]
  }

  /**
   * Student findFirstOrThrow
   */
  export type StudentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    /**
     * Filter, which Student to fetch.
     */
    where?: StudentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Students to fetch.
     */
    orderBy?: StudentOrderByWithRelationInput | StudentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Students.
     */
    cursor?: StudentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Students from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Students.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Students.
     */
    distinct?: StudentScalarFieldEnum | StudentScalarFieldEnum[]
  }

  /**
   * Student findMany
   */
  export type StudentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    /**
     * Filter, which Students to fetch.
     */
    where?: StudentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Students to fetch.
     */
    orderBy?: StudentOrderByWithRelationInput | StudentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Students.
     */
    cursor?: StudentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Students from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Students.
     */
    skip?: number
    distinct?: StudentScalarFieldEnum | StudentScalarFieldEnum[]
  }

  /**
   * Student create
   */
  export type StudentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    /**
     * The data needed to create a Student.
     */
    data: XOR<StudentCreateInput, StudentUncheckedCreateInput>
  }

  /**
   * Student createMany
   */
  export type StudentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Students.
     */
    data: StudentCreateManyInput | StudentCreateManyInput[]
  }

  /**
   * Student createManyAndReturn
   */
  export type StudentCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Students.
     */
    data: StudentCreateManyInput | StudentCreateManyInput[]
  }

  /**
   * Student update
   */
  export type StudentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    /**
     * The data needed to update a Student.
     */
    data: XOR<StudentUpdateInput, StudentUncheckedUpdateInput>
    /**
     * Choose, which Student to update.
     */
    where: StudentWhereUniqueInput
  }

  /**
   * Student updateMany
   */
  export type StudentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Students.
     */
    data: XOR<StudentUpdateManyMutationInput, StudentUncheckedUpdateManyInput>
    /**
     * Filter which Students to update
     */
    where?: StudentWhereInput
  }

  /**
   * Student upsert
   */
  export type StudentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    /**
     * The filter to search for the Student to update in case it exists.
     */
    where: StudentWhereUniqueInput
    /**
     * In case the Student found by the `where` argument doesn't exist, create a new Student with this data.
     */
    create: XOR<StudentCreateInput, StudentUncheckedCreateInput>
    /**
     * In case the Student was found with the provided `where` argument, update it with this data.
     */
    update: XOR<StudentUpdateInput, StudentUncheckedUpdateInput>
  }

  /**
   * Student delete
   */
  export type StudentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
    /**
     * Filter which Student to delete.
     */
    where: StudentWhereUniqueInput
  }

  /**
   * Student deleteMany
   */
  export type StudentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Students to delete
     */
    where?: StudentWhereInput
  }

  /**
   * Student.groups
   */
  export type Student$groupsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentGroup
     */
    select?: StudentGroupSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentGroupInclude<ExtArgs> | null
    where?: StudentGroupWhereInput
    orderBy?: StudentGroupOrderByWithRelationInput | StudentGroupOrderByWithRelationInput[]
    cursor?: StudentGroupWhereUniqueInput
    take?: number
    skip?: number
    distinct?: StudentGroupScalarFieldEnum | StudentGroupScalarFieldEnum[]
  }

  /**
   * Student.attendances
   */
  export type Student$attendancesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Attendance
     */
    select?: AttendanceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AttendanceInclude<ExtArgs> | null
    where?: AttendanceWhereInput
    orderBy?: AttendanceOrderByWithRelationInput | AttendanceOrderByWithRelationInput[]
    cursor?: AttendanceWhereUniqueInput
    take?: number
    skip?: number
    distinct?: AttendanceScalarFieldEnum | AttendanceScalarFieldEnum[]
  }

  /**
   * Student.memorization
   */
  export type Student$memorizationArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Memorization
     */
    select?: MemorizationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MemorizationInclude<ExtArgs> | null
    where?: MemorizationWhereInput
    orderBy?: MemorizationOrderByWithRelationInput | MemorizationOrderByWithRelationInput[]
    cursor?: MemorizationWhereUniqueInput
    take?: number
    skip?: number
    distinct?: MemorizationScalarFieldEnum | MemorizationScalarFieldEnum[]
  }

  /**
   * Student.certificates
   */
  export type Student$certificatesArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Certificate
     */
    select?: CertificateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CertificateInclude<ExtArgs> | null
    where?: CertificateWhereInput
    orderBy?: CertificateOrderByWithRelationInput | CertificateOrderByWithRelationInput[]
    cursor?: CertificateWhereUniqueInput
    take?: number
    skip?: number
    distinct?: CertificateScalarFieldEnum | CertificateScalarFieldEnum[]
  }

  /**
   * Student.memorizationPlans
   */
  export type Student$memorizationPlansArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MemorizationPlan
     */
    select?: MemorizationPlanSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MemorizationPlanInclude<ExtArgs> | null
    where?: MemorizationPlanWhereInput
    orderBy?: MemorizationPlanOrderByWithRelationInput | MemorizationPlanOrderByWithRelationInput[]
    cursor?: MemorizationPlanWhereUniqueInput
    take?: number
    skip?: number
    distinct?: MemorizationPlanScalarFieldEnum | MemorizationPlanScalarFieldEnum[]
  }

  /**
   * Student.documents
   */
  export type Student$documentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentDocument
     */
    select?: StudentDocumentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentDocumentInclude<ExtArgs> | null
    where?: StudentDocumentWhereInput
    orderBy?: StudentDocumentOrderByWithRelationInput | StudentDocumentOrderByWithRelationInput[]
    cursor?: StudentDocumentWhereUniqueInput
    take?: number
    skip?: number
    distinct?: StudentDocumentScalarFieldEnum | StudentDocumentScalarFieldEnum[]
  }

  /**
   * Student without action
   */
  export type StudentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Student
     */
    select?: StudentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentInclude<ExtArgs> | null
  }


  /**
   * Model StudentDocument
   */

  export type AggregateStudentDocument = {
    _count: StudentDocumentCountAggregateOutputType | null
    _avg: StudentDocumentAvgAggregateOutputType | null
    _sum: StudentDocumentSumAggregateOutputType | null
    _min: StudentDocumentMinAggregateOutputType | null
    _max: StudentDocumentMaxAggregateOutputType | null
  }

  export type StudentDocumentAvgAggregateOutputType = {
    id: number | null
    studentId: number | null
  }

  export type StudentDocumentSumAggregateOutputType = {
    id: number | null
    studentId: number | null
  }

  export type StudentDocumentMinAggregateOutputType = {
    id: number | null
    title: string | null
    filePath: string | null
    fileType: string | null
    studentId: number | null
    createdAt: Date | null
  }

  export type StudentDocumentMaxAggregateOutputType = {
    id: number | null
    title: string | null
    filePath: string | null
    fileType: string | null
    studentId: number | null
    createdAt: Date | null
  }

  export type StudentDocumentCountAggregateOutputType = {
    id: number
    title: number
    filePath: number
    fileType: number
    studentId: number
    createdAt: number
    _all: number
  }


  export type StudentDocumentAvgAggregateInputType = {
    id?: true
    studentId?: true
  }

  export type StudentDocumentSumAggregateInputType = {
    id?: true
    studentId?: true
  }

  export type StudentDocumentMinAggregateInputType = {
    id?: true
    title?: true
    filePath?: true
    fileType?: true
    studentId?: true
    createdAt?: true
  }

  export type StudentDocumentMaxAggregateInputType = {
    id?: true
    title?: true
    filePath?: true
    fileType?: true
    studentId?: true
    createdAt?: true
  }

  export type StudentDocumentCountAggregateInputType = {
    id?: true
    title?: true
    filePath?: true
    fileType?: true
    studentId?: true
    createdAt?: true
    _all?: true
  }

  export type StudentDocumentAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which StudentDocument to aggregate.
     */
    where?: StudentDocumentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of StudentDocuments to fetch.
     */
    orderBy?: StudentDocumentOrderByWithRelationInput | StudentDocumentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: StudentDocumentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` StudentDocuments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` StudentDocuments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned StudentDocuments
    **/
    _count?: true | StudentDocumentCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: StudentDocumentAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: StudentDocumentSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: StudentDocumentMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: StudentDocumentMaxAggregateInputType
  }

  export type GetStudentDocumentAggregateType<T extends StudentDocumentAggregateArgs> = {
        [P in keyof T & keyof AggregateStudentDocument]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateStudentDocument[P]>
      : GetScalarType<T[P], AggregateStudentDocument[P]>
  }




  export type StudentDocumentGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: StudentDocumentWhereInput
    orderBy?: StudentDocumentOrderByWithAggregationInput | StudentDocumentOrderByWithAggregationInput[]
    by: StudentDocumentScalarFieldEnum[] | StudentDocumentScalarFieldEnum
    having?: StudentDocumentScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: StudentDocumentCountAggregateInputType | true
    _avg?: StudentDocumentAvgAggregateInputType
    _sum?: StudentDocumentSumAggregateInputType
    _min?: StudentDocumentMinAggregateInputType
    _max?: StudentDocumentMaxAggregateInputType
  }

  export type StudentDocumentGroupByOutputType = {
    id: number
    title: string
    filePath: string
    fileType: string
    studentId: number
    createdAt: Date
    _count: StudentDocumentCountAggregateOutputType | null
    _avg: StudentDocumentAvgAggregateOutputType | null
    _sum: StudentDocumentSumAggregateOutputType | null
    _min: StudentDocumentMinAggregateOutputType | null
    _max: StudentDocumentMaxAggregateOutputType | null
  }

  type GetStudentDocumentGroupByPayload<T extends StudentDocumentGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<StudentDocumentGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof StudentDocumentGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], StudentDocumentGroupByOutputType[P]>
            : GetScalarType<T[P], StudentDocumentGroupByOutputType[P]>
        }
      >
    >


  export type StudentDocumentSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    filePath?: boolean
    fileType?: boolean
    studentId?: boolean
    createdAt?: boolean
    student?: boolean | StudentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["studentDocument"]>

  export type StudentDocumentSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    filePath?: boolean
    fileType?: boolean
    studentId?: boolean
    createdAt?: boolean
    student?: boolean | StudentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["studentDocument"]>

  export type StudentDocumentSelectScalar = {
    id?: boolean
    title?: boolean
    filePath?: boolean
    fileType?: boolean
    studentId?: boolean
    createdAt?: boolean
  }

  export type StudentDocumentInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    student?: boolean | StudentDefaultArgs<ExtArgs>
  }
  export type StudentDocumentIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    student?: boolean | StudentDefaultArgs<ExtArgs>
  }

  export type $StudentDocumentPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "StudentDocument"
    objects: {
      student: Prisma.$StudentPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      title: string
      filePath: string
      fileType: string
      studentId: number
      createdAt: Date
    }, ExtArgs["result"]["studentDocument"]>
    composites: {}
  }

  type StudentDocumentGetPayload<S extends boolean | null | undefined | StudentDocumentDefaultArgs> = $Result.GetResult<Prisma.$StudentDocumentPayload, S>

  type StudentDocumentCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<StudentDocumentFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: StudentDocumentCountAggregateInputType | true
    }

  export interface StudentDocumentDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['StudentDocument'], meta: { name: 'StudentDocument' } }
    /**
     * Find zero or one StudentDocument that matches the filter.
     * @param {StudentDocumentFindUniqueArgs} args - Arguments to find a StudentDocument
     * @example
     * // Get one StudentDocument
     * const studentDocument = await prisma.studentDocument.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends StudentDocumentFindUniqueArgs>(args: SelectSubset<T, StudentDocumentFindUniqueArgs<ExtArgs>>): Prisma__StudentDocumentClient<$Result.GetResult<Prisma.$StudentDocumentPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one StudentDocument that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {StudentDocumentFindUniqueOrThrowArgs} args - Arguments to find a StudentDocument
     * @example
     * // Get one StudentDocument
     * const studentDocument = await prisma.studentDocument.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends StudentDocumentFindUniqueOrThrowArgs>(args: SelectSubset<T, StudentDocumentFindUniqueOrThrowArgs<ExtArgs>>): Prisma__StudentDocumentClient<$Result.GetResult<Prisma.$StudentDocumentPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first StudentDocument that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentDocumentFindFirstArgs} args - Arguments to find a StudentDocument
     * @example
     * // Get one StudentDocument
     * const studentDocument = await prisma.studentDocument.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends StudentDocumentFindFirstArgs>(args?: SelectSubset<T, StudentDocumentFindFirstArgs<ExtArgs>>): Prisma__StudentDocumentClient<$Result.GetResult<Prisma.$StudentDocumentPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first StudentDocument that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentDocumentFindFirstOrThrowArgs} args - Arguments to find a StudentDocument
     * @example
     * // Get one StudentDocument
     * const studentDocument = await prisma.studentDocument.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends StudentDocumentFindFirstOrThrowArgs>(args?: SelectSubset<T, StudentDocumentFindFirstOrThrowArgs<ExtArgs>>): Prisma__StudentDocumentClient<$Result.GetResult<Prisma.$StudentDocumentPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more StudentDocuments that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentDocumentFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all StudentDocuments
     * const studentDocuments = await prisma.studentDocument.findMany()
     * 
     * // Get first 10 StudentDocuments
     * const studentDocuments = await prisma.studentDocument.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const studentDocumentWithIdOnly = await prisma.studentDocument.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends StudentDocumentFindManyArgs>(args?: SelectSubset<T, StudentDocumentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StudentDocumentPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a StudentDocument.
     * @param {StudentDocumentCreateArgs} args - Arguments to create a StudentDocument.
     * @example
     * // Create one StudentDocument
     * const StudentDocument = await prisma.studentDocument.create({
     *   data: {
     *     // ... data to create a StudentDocument
     *   }
     * })
     * 
     */
    create<T extends StudentDocumentCreateArgs>(args: SelectSubset<T, StudentDocumentCreateArgs<ExtArgs>>): Prisma__StudentDocumentClient<$Result.GetResult<Prisma.$StudentDocumentPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many StudentDocuments.
     * @param {StudentDocumentCreateManyArgs} args - Arguments to create many StudentDocuments.
     * @example
     * // Create many StudentDocuments
     * const studentDocument = await prisma.studentDocument.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends StudentDocumentCreateManyArgs>(args?: SelectSubset<T, StudentDocumentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many StudentDocuments and returns the data saved in the database.
     * @param {StudentDocumentCreateManyAndReturnArgs} args - Arguments to create many StudentDocuments.
     * @example
     * // Create many StudentDocuments
     * const studentDocument = await prisma.studentDocument.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many StudentDocuments and only return the `id`
     * const studentDocumentWithIdOnly = await prisma.studentDocument.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends StudentDocumentCreateManyAndReturnArgs>(args?: SelectSubset<T, StudentDocumentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StudentDocumentPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a StudentDocument.
     * @param {StudentDocumentDeleteArgs} args - Arguments to delete one StudentDocument.
     * @example
     * // Delete one StudentDocument
     * const StudentDocument = await prisma.studentDocument.delete({
     *   where: {
     *     // ... filter to delete one StudentDocument
     *   }
     * })
     * 
     */
    delete<T extends StudentDocumentDeleteArgs>(args: SelectSubset<T, StudentDocumentDeleteArgs<ExtArgs>>): Prisma__StudentDocumentClient<$Result.GetResult<Prisma.$StudentDocumentPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one StudentDocument.
     * @param {StudentDocumentUpdateArgs} args - Arguments to update one StudentDocument.
     * @example
     * // Update one StudentDocument
     * const studentDocument = await prisma.studentDocument.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends StudentDocumentUpdateArgs>(args: SelectSubset<T, StudentDocumentUpdateArgs<ExtArgs>>): Prisma__StudentDocumentClient<$Result.GetResult<Prisma.$StudentDocumentPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more StudentDocuments.
     * @param {StudentDocumentDeleteManyArgs} args - Arguments to filter StudentDocuments to delete.
     * @example
     * // Delete a few StudentDocuments
     * const { count } = await prisma.studentDocument.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends StudentDocumentDeleteManyArgs>(args?: SelectSubset<T, StudentDocumentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more StudentDocuments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentDocumentUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many StudentDocuments
     * const studentDocument = await prisma.studentDocument.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends StudentDocumentUpdateManyArgs>(args: SelectSubset<T, StudentDocumentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one StudentDocument.
     * @param {StudentDocumentUpsertArgs} args - Arguments to update or create a StudentDocument.
     * @example
     * // Update or create a StudentDocument
     * const studentDocument = await prisma.studentDocument.upsert({
     *   create: {
     *     // ... data to create a StudentDocument
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the StudentDocument we want to update
     *   }
     * })
     */
    upsert<T extends StudentDocumentUpsertArgs>(args: SelectSubset<T, StudentDocumentUpsertArgs<ExtArgs>>): Prisma__StudentDocumentClient<$Result.GetResult<Prisma.$StudentDocumentPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of StudentDocuments.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentDocumentCountArgs} args - Arguments to filter StudentDocuments to count.
     * @example
     * // Count the number of StudentDocuments
     * const count = await prisma.studentDocument.count({
     *   where: {
     *     // ... the filter for the StudentDocuments we want to count
     *   }
     * })
    **/
    count<T extends StudentDocumentCountArgs>(
      args?: Subset<T, StudentDocumentCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], StudentDocumentCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a StudentDocument.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentDocumentAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends StudentDocumentAggregateArgs>(args: Subset<T, StudentDocumentAggregateArgs>): Prisma.PrismaPromise<GetStudentDocumentAggregateType<T>>

    /**
     * Group by StudentDocument.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentDocumentGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends StudentDocumentGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: StudentDocumentGroupByArgs['orderBy'] }
        : { orderBy?: StudentDocumentGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, StudentDocumentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetStudentDocumentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the StudentDocument model
   */
  readonly fields: StudentDocumentFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for StudentDocument.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__StudentDocumentClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    student<T extends StudentDefaultArgs<ExtArgs> = {}>(args?: Subset<T, StudentDefaultArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the StudentDocument model
   */ 
  interface StudentDocumentFieldRefs {
    readonly id: FieldRef<"StudentDocument", 'Int'>
    readonly title: FieldRef<"StudentDocument", 'String'>
    readonly filePath: FieldRef<"StudentDocument", 'String'>
    readonly fileType: FieldRef<"StudentDocument", 'String'>
    readonly studentId: FieldRef<"StudentDocument", 'Int'>
    readonly createdAt: FieldRef<"StudentDocument", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * StudentDocument findUnique
   */
  export type StudentDocumentFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentDocument
     */
    select?: StudentDocumentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentDocumentInclude<ExtArgs> | null
    /**
     * Filter, which StudentDocument to fetch.
     */
    where: StudentDocumentWhereUniqueInput
  }

  /**
   * StudentDocument findUniqueOrThrow
   */
  export type StudentDocumentFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentDocument
     */
    select?: StudentDocumentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentDocumentInclude<ExtArgs> | null
    /**
     * Filter, which StudentDocument to fetch.
     */
    where: StudentDocumentWhereUniqueInput
  }

  /**
   * StudentDocument findFirst
   */
  export type StudentDocumentFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentDocument
     */
    select?: StudentDocumentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentDocumentInclude<ExtArgs> | null
    /**
     * Filter, which StudentDocument to fetch.
     */
    where?: StudentDocumentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of StudentDocuments to fetch.
     */
    orderBy?: StudentDocumentOrderByWithRelationInput | StudentDocumentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for StudentDocuments.
     */
    cursor?: StudentDocumentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` StudentDocuments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` StudentDocuments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of StudentDocuments.
     */
    distinct?: StudentDocumentScalarFieldEnum | StudentDocumentScalarFieldEnum[]
  }

  /**
   * StudentDocument findFirstOrThrow
   */
  export type StudentDocumentFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentDocument
     */
    select?: StudentDocumentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentDocumentInclude<ExtArgs> | null
    /**
     * Filter, which StudentDocument to fetch.
     */
    where?: StudentDocumentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of StudentDocuments to fetch.
     */
    orderBy?: StudentDocumentOrderByWithRelationInput | StudentDocumentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for StudentDocuments.
     */
    cursor?: StudentDocumentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` StudentDocuments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` StudentDocuments.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of StudentDocuments.
     */
    distinct?: StudentDocumentScalarFieldEnum | StudentDocumentScalarFieldEnum[]
  }

  /**
   * StudentDocument findMany
   */
  export type StudentDocumentFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentDocument
     */
    select?: StudentDocumentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentDocumentInclude<ExtArgs> | null
    /**
     * Filter, which StudentDocuments to fetch.
     */
    where?: StudentDocumentWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of StudentDocuments to fetch.
     */
    orderBy?: StudentDocumentOrderByWithRelationInput | StudentDocumentOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing StudentDocuments.
     */
    cursor?: StudentDocumentWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` StudentDocuments from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` StudentDocuments.
     */
    skip?: number
    distinct?: StudentDocumentScalarFieldEnum | StudentDocumentScalarFieldEnum[]
  }

  /**
   * StudentDocument create
   */
  export type StudentDocumentCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentDocument
     */
    select?: StudentDocumentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentDocumentInclude<ExtArgs> | null
    /**
     * The data needed to create a StudentDocument.
     */
    data: XOR<StudentDocumentCreateInput, StudentDocumentUncheckedCreateInput>
  }

  /**
   * StudentDocument createMany
   */
  export type StudentDocumentCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many StudentDocuments.
     */
    data: StudentDocumentCreateManyInput | StudentDocumentCreateManyInput[]
  }

  /**
   * StudentDocument createManyAndReturn
   */
  export type StudentDocumentCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentDocument
     */
    select?: StudentDocumentSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many StudentDocuments.
     */
    data: StudentDocumentCreateManyInput | StudentDocumentCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentDocumentIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * StudentDocument update
   */
  export type StudentDocumentUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentDocument
     */
    select?: StudentDocumentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentDocumentInclude<ExtArgs> | null
    /**
     * The data needed to update a StudentDocument.
     */
    data: XOR<StudentDocumentUpdateInput, StudentDocumentUncheckedUpdateInput>
    /**
     * Choose, which StudentDocument to update.
     */
    where: StudentDocumentWhereUniqueInput
  }

  /**
   * StudentDocument updateMany
   */
  export type StudentDocumentUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update StudentDocuments.
     */
    data: XOR<StudentDocumentUpdateManyMutationInput, StudentDocumentUncheckedUpdateManyInput>
    /**
     * Filter which StudentDocuments to update
     */
    where?: StudentDocumentWhereInput
  }

  /**
   * StudentDocument upsert
   */
  export type StudentDocumentUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentDocument
     */
    select?: StudentDocumentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentDocumentInclude<ExtArgs> | null
    /**
     * The filter to search for the StudentDocument to update in case it exists.
     */
    where: StudentDocumentWhereUniqueInput
    /**
     * In case the StudentDocument found by the `where` argument doesn't exist, create a new StudentDocument with this data.
     */
    create: XOR<StudentDocumentCreateInput, StudentDocumentUncheckedCreateInput>
    /**
     * In case the StudentDocument was found with the provided `where` argument, update it with this data.
     */
    update: XOR<StudentDocumentUpdateInput, StudentDocumentUncheckedUpdateInput>
  }

  /**
   * StudentDocument delete
   */
  export type StudentDocumentDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentDocument
     */
    select?: StudentDocumentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentDocumentInclude<ExtArgs> | null
    /**
     * Filter which StudentDocument to delete.
     */
    where: StudentDocumentWhereUniqueInput
  }

  /**
   * StudentDocument deleteMany
   */
  export type StudentDocumentDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which StudentDocuments to delete
     */
    where?: StudentDocumentWhereInput
  }

  /**
   * StudentDocument without action
   */
  export type StudentDocumentDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentDocument
     */
    select?: StudentDocumentSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentDocumentInclude<ExtArgs> | null
  }


  /**
   * Model Teacher
   */

  export type AggregateTeacher = {
    _count: TeacherCountAggregateOutputType | null
    _avg: TeacherAvgAggregateOutputType | null
    _sum: TeacherSumAggregateOutputType | null
    _min: TeacherMinAggregateOutputType | null
    _max: TeacherMaxAggregateOutputType | null
  }

  export type TeacherAvgAggregateOutputType = {
    id: number | null
  }

  export type TeacherSumAggregateOutputType = {
    id: number | null
  }

  export type TeacherMinAggregateOutputType = {
    id: number | null
    name: string | null
    phone: string | null
    specialty: string | null
    createdAt: Date | null
  }

  export type TeacherMaxAggregateOutputType = {
    id: number | null
    name: string | null
    phone: string | null
    specialty: string | null
    createdAt: Date | null
  }

  export type TeacherCountAggregateOutputType = {
    id: number
    name: number
    phone: number
    specialty: number
    createdAt: number
    _all: number
  }


  export type TeacherAvgAggregateInputType = {
    id?: true
  }

  export type TeacherSumAggregateInputType = {
    id?: true
  }

  export type TeacherMinAggregateInputType = {
    id?: true
    name?: true
    phone?: true
    specialty?: true
    createdAt?: true
  }

  export type TeacherMaxAggregateInputType = {
    id?: true
    name?: true
    phone?: true
    specialty?: true
    createdAt?: true
  }

  export type TeacherCountAggregateInputType = {
    id?: true
    name?: true
    phone?: true
    specialty?: true
    createdAt?: true
    _all?: true
  }

  export type TeacherAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Teacher to aggregate.
     */
    where?: TeacherWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Teachers to fetch.
     */
    orderBy?: TeacherOrderByWithRelationInput | TeacherOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: TeacherWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Teachers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Teachers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Teachers
    **/
    _count?: true | TeacherCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: TeacherAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: TeacherSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: TeacherMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: TeacherMaxAggregateInputType
  }

  export type GetTeacherAggregateType<T extends TeacherAggregateArgs> = {
        [P in keyof T & keyof AggregateTeacher]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateTeacher[P]>
      : GetScalarType<T[P], AggregateTeacher[P]>
  }




  export type TeacherGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: TeacherWhereInput
    orderBy?: TeacherOrderByWithAggregationInput | TeacherOrderByWithAggregationInput[]
    by: TeacherScalarFieldEnum[] | TeacherScalarFieldEnum
    having?: TeacherScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: TeacherCountAggregateInputType | true
    _avg?: TeacherAvgAggregateInputType
    _sum?: TeacherSumAggregateInputType
    _min?: TeacherMinAggregateInputType
    _max?: TeacherMaxAggregateInputType
  }

  export type TeacherGroupByOutputType = {
    id: number
    name: string
    phone: string | null
    specialty: string | null
    createdAt: Date
    _count: TeacherCountAggregateOutputType | null
    _avg: TeacherAvgAggregateOutputType | null
    _sum: TeacherSumAggregateOutputType | null
    _min: TeacherMinAggregateOutputType | null
    _max: TeacherMaxAggregateOutputType | null
  }

  type GetTeacherGroupByPayload<T extends TeacherGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<TeacherGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof TeacherGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], TeacherGroupByOutputType[P]>
            : GetScalarType<T[P], TeacherGroupByOutputType[P]>
        }
      >
    >


  export type TeacherSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    phone?: boolean
    specialty?: boolean
    createdAt?: boolean
    groups?: boolean | Teacher$groupsArgs<ExtArgs>
    _count?: boolean | TeacherCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["teacher"]>

  export type TeacherSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    phone?: boolean
    specialty?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["teacher"]>

  export type TeacherSelectScalar = {
    id?: boolean
    name?: boolean
    phone?: boolean
    specialty?: boolean
    createdAt?: boolean
  }

  export type TeacherInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    groups?: boolean | Teacher$groupsArgs<ExtArgs>
    _count?: boolean | TeacherCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type TeacherIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {}

  export type $TeacherPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Teacher"
    objects: {
      groups: Prisma.$GroupPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      phone: string | null
      specialty: string | null
      createdAt: Date
    }, ExtArgs["result"]["teacher"]>
    composites: {}
  }

  type TeacherGetPayload<S extends boolean | null | undefined | TeacherDefaultArgs> = $Result.GetResult<Prisma.$TeacherPayload, S>

  type TeacherCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<TeacherFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: TeacherCountAggregateInputType | true
    }

  export interface TeacherDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Teacher'], meta: { name: 'Teacher' } }
    /**
     * Find zero or one Teacher that matches the filter.
     * @param {TeacherFindUniqueArgs} args - Arguments to find a Teacher
     * @example
     * // Get one Teacher
     * const teacher = await prisma.teacher.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends TeacherFindUniqueArgs>(args: SelectSubset<T, TeacherFindUniqueArgs<ExtArgs>>): Prisma__TeacherClient<$Result.GetResult<Prisma.$TeacherPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Teacher that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {TeacherFindUniqueOrThrowArgs} args - Arguments to find a Teacher
     * @example
     * // Get one Teacher
     * const teacher = await prisma.teacher.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends TeacherFindUniqueOrThrowArgs>(args: SelectSubset<T, TeacherFindUniqueOrThrowArgs<ExtArgs>>): Prisma__TeacherClient<$Result.GetResult<Prisma.$TeacherPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Teacher that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeacherFindFirstArgs} args - Arguments to find a Teacher
     * @example
     * // Get one Teacher
     * const teacher = await prisma.teacher.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends TeacherFindFirstArgs>(args?: SelectSubset<T, TeacherFindFirstArgs<ExtArgs>>): Prisma__TeacherClient<$Result.GetResult<Prisma.$TeacherPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Teacher that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeacherFindFirstOrThrowArgs} args - Arguments to find a Teacher
     * @example
     * // Get one Teacher
     * const teacher = await prisma.teacher.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends TeacherFindFirstOrThrowArgs>(args?: SelectSubset<T, TeacherFindFirstOrThrowArgs<ExtArgs>>): Prisma__TeacherClient<$Result.GetResult<Prisma.$TeacherPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Teachers that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeacherFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Teachers
     * const teachers = await prisma.teacher.findMany()
     * 
     * // Get first 10 Teachers
     * const teachers = await prisma.teacher.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const teacherWithIdOnly = await prisma.teacher.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends TeacherFindManyArgs>(args?: SelectSubset<T, TeacherFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TeacherPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Teacher.
     * @param {TeacherCreateArgs} args - Arguments to create a Teacher.
     * @example
     * // Create one Teacher
     * const Teacher = await prisma.teacher.create({
     *   data: {
     *     // ... data to create a Teacher
     *   }
     * })
     * 
     */
    create<T extends TeacherCreateArgs>(args: SelectSubset<T, TeacherCreateArgs<ExtArgs>>): Prisma__TeacherClient<$Result.GetResult<Prisma.$TeacherPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Teachers.
     * @param {TeacherCreateManyArgs} args - Arguments to create many Teachers.
     * @example
     * // Create many Teachers
     * const teacher = await prisma.teacher.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends TeacherCreateManyArgs>(args?: SelectSubset<T, TeacherCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Teachers and returns the data saved in the database.
     * @param {TeacherCreateManyAndReturnArgs} args - Arguments to create many Teachers.
     * @example
     * // Create many Teachers
     * const teacher = await prisma.teacher.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Teachers and only return the `id`
     * const teacherWithIdOnly = await prisma.teacher.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends TeacherCreateManyAndReturnArgs>(args?: SelectSubset<T, TeacherCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$TeacherPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Teacher.
     * @param {TeacherDeleteArgs} args - Arguments to delete one Teacher.
     * @example
     * // Delete one Teacher
     * const Teacher = await prisma.teacher.delete({
     *   where: {
     *     // ... filter to delete one Teacher
     *   }
     * })
     * 
     */
    delete<T extends TeacherDeleteArgs>(args: SelectSubset<T, TeacherDeleteArgs<ExtArgs>>): Prisma__TeacherClient<$Result.GetResult<Prisma.$TeacherPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Teacher.
     * @param {TeacherUpdateArgs} args - Arguments to update one Teacher.
     * @example
     * // Update one Teacher
     * const teacher = await prisma.teacher.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends TeacherUpdateArgs>(args: SelectSubset<T, TeacherUpdateArgs<ExtArgs>>): Prisma__TeacherClient<$Result.GetResult<Prisma.$TeacherPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Teachers.
     * @param {TeacherDeleteManyArgs} args - Arguments to filter Teachers to delete.
     * @example
     * // Delete a few Teachers
     * const { count } = await prisma.teacher.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends TeacherDeleteManyArgs>(args?: SelectSubset<T, TeacherDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Teachers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeacherUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Teachers
     * const teacher = await prisma.teacher.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends TeacherUpdateManyArgs>(args: SelectSubset<T, TeacherUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Teacher.
     * @param {TeacherUpsertArgs} args - Arguments to update or create a Teacher.
     * @example
     * // Update or create a Teacher
     * const teacher = await prisma.teacher.upsert({
     *   create: {
     *     // ... data to create a Teacher
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Teacher we want to update
     *   }
     * })
     */
    upsert<T extends TeacherUpsertArgs>(args: SelectSubset<T, TeacherUpsertArgs<ExtArgs>>): Prisma__TeacherClient<$Result.GetResult<Prisma.$TeacherPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Teachers.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeacherCountArgs} args - Arguments to filter Teachers to count.
     * @example
     * // Count the number of Teachers
     * const count = await prisma.teacher.count({
     *   where: {
     *     // ... the filter for the Teachers we want to count
     *   }
     * })
    **/
    count<T extends TeacherCountArgs>(
      args?: Subset<T, TeacherCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], TeacherCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Teacher.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeacherAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends TeacherAggregateArgs>(args: Subset<T, TeacherAggregateArgs>): Prisma.PrismaPromise<GetTeacherAggregateType<T>>

    /**
     * Group by Teacher.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {TeacherGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends TeacherGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: TeacherGroupByArgs['orderBy'] }
        : { orderBy?: TeacherGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, TeacherGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetTeacherGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Teacher model
   */
  readonly fields: TeacherFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Teacher.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__TeacherClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    groups<T extends Teacher$groupsArgs<ExtArgs> = {}>(args?: Subset<T, Teacher$groupsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GroupPayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Teacher model
   */ 
  interface TeacherFieldRefs {
    readonly id: FieldRef<"Teacher", 'Int'>
    readonly name: FieldRef<"Teacher", 'String'>
    readonly phone: FieldRef<"Teacher", 'String'>
    readonly specialty: FieldRef<"Teacher", 'String'>
    readonly createdAt: FieldRef<"Teacher", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Teacher findUnique
   */
  export type TeacherFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Teacher
     */
    select?: TeacherSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeacherInclude<ExtArgs> | null
    /**
     * Filter, which Teacher to fetch.
     */
    where: TeacherWhereUniqueInput
  }

  /**
   * Teacher findUniqueOrThrow
   */
  export type TeacherFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Teacher
     */
    select?: TeacherSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeacherInclude<ExtArgs> | null
    /**
     * Filter, which Teacher to fetch.
     */
    where: TeacherWhereUniqueInput
  }

  /**
   * Teacher findFirst
   */
  export type TeacherFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Teacher
     */
    select?: TeacherSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeacherInclude<ExtArgs> | null
    /**
     * Filter, which Teacher to fetch.
     */
    where?: TeacherWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Teachers to fetch.
     */
    orderBy?: TeacherOrderByWithRelationInput | TeacherOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Teachers.
     */
    cursor?: TeacherWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Teachers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Teachers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Teachers.
     */
    distinct?: TeacherScalarFieldEnum | TeacherScalarFieldEnum[]
  }

  /**
   * Teacher findFirstOrThrow
   */
  export type TeacherFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Teacher
     */
    select?: TeacherSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeacherInclude<ExtArgs> | null
    /**
     * Filter, which Teacher to fetch.
     */
    where?: TeacherWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Teachers to fetch.
     */
    orderBy?: TeacherOrderByWithRelationInput | TeacherOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Teachers.
     */
    cursor?: TeacherWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Teachers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Teachers.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Teachers.
     */
    distinct?: TeacherScalarFieldEnum | TeacherScalarFieldEnum[]
  }

  /**
   * Teacher findMany
   */
  export type TeacherFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Teacher
     */
    select?: TeacherSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeacherInclude<ExtArgs> | null
    /**
     * Filter, which Teachers to fetch.
     */
    where?: TeacherWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Teachers to fetch.
     */
    orderBy?: TeacherOrderByWithRelationInput | TeacherOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Teachers.
     */
    cursor?: TeacherWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Teachers from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Teachers.
     */
    skip?: number
    distinct?: TeacherScalarFieldEnum | TeacherScalarFieldEnum[]
  }

  /**
   * Teacher create
   */
  export type TeacherCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Teacher
     */
    select?: TeacherSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeacherInclude<ExtArgs> | null
    /**
     * The data needed to create a Teacher.
     */
    data: XOR<TeacherCreateInput, TeacherUncheckedCreateInput>
  }

  /**
   * Teacher createMany
   */
  export type TeacherCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Teachers.
     */
    data: TeacherCreateManyInput | TeacherCreateManyInput[]
  }

  /**
   * Teacher createManyAndReturn
   */
  export type TeacherCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Teacher
     */
    select?: TeacherSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Teachers.
     */
    data: TeacherCreateManyInput | TeacherCreateManyInput[]
  }

  /**
   * Teacher update
   */
  export type TeacherUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Teacher
     */
    select?: TeacherSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeacherInclude<ExtArgs> | null
    /**
     * The data needed to update a Teacher.
     */
    data: XOR<TeacherUpdateInput, TeacherUncheckedUpdateInput>
    /**
     * Choose, which Teacher to update.
     */
    where: TeacherWhereUniqueInput
  }

  /**
   * Teacher updateMany
   */
  export type TeacherUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Teachers.
     */
    data: XOR<TeacherUpdateManyMutationInput, TeacherUncheckedUpdateManyInput>
    /**
     * Filter which Teachers to update
     */
    where?: TeacherWhereInput
  }

  /**
   * Teacher upsert
   */
  export type TeacherUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Teacher
     */
    select?: TeacherSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeacherInclude<ExtArgs> | null
    /**
     * The filter to search for the Teacher to update in case it exists.
     */
    where: TeacherWhereUniqueInput
    /**
     * In case the Teacher found by the `where` argument doesn't exist, create a new Teacher with this data.
     */
    create: XOR<TeacherCreateInput, TeacherUncheckedCreateInput>
    /**
     * In case the Teacher was found with the provided `where` argument, update it with this data.
     */
    update: XOR<TeacherUpdateInput, TeacherUncheckedUpdateInput>
  }

  /**
   * Teacher delete
   */
  export type TeacherDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Teacher
     */
    select?: TeacherSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeacherInclude<ExtArgs> | null
    /**
     * Filter which Teacher to delete.
     */
    where: TeacherWhereUniqueInput
  }

  /**
   * Teacher deleteMany
   */
  export type TeacherDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Teachers to delete
     */
    where?: TeacherWhereInput
  }

  /**
   * Teacher.groups
   */
  export type Teacher$groupsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Group
     */
    select?: GroupSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GroupInclude<ExtArgs> | null
    where?: GroupWhereInput
    orderBy?: GroupOrderByWithRelationInput | GroupOrderByWithRelationInput[]
    cursor?: GroupWhereUniqueInput
    take?: number
    skip?: number
    distinct?: GroupScalarFieldEnum | GroupScalarFieldEnum[]
  }

  /**
   * Teacher without action
   */
  export type TeacherDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Teacher
     */
    select?: TeacherSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeacherInclude<ExtArgs> | null
  }


  /**
   * Model Group
   */

  export type AggregateGroup = {
    _count: GroupCountAggregateOutputType | null
    _avg: GroupAvgAggregateOutputType | null
    _sum: GroupSumAggregateOutputType | null
    _min: GroupMinAggregateOutputType | null
    _max: GroupMaxAggregateOutputType | null
  }

  export type GroupAvgAggregateOutputType = {
    id: number | null
    teacherId: number | null
  }

  export type GroupSumAggregateOutputType = {
    id: number | null
    teacherId: number | null
  }

  export type GroupMinAggregateOutputType = {
    id: number | null
    name: string | null
    subject: string | null
    schedule: string | null
    teacherId: number | null
    createdAt: Date | null
  }

  export type GroupMaxAggregateOutputType = {
    id: number | null
    name: string | null
    subject: string | null
    schedule: string | null
    teacherId: number | null
    createdAt: Date | null
  }

  export type GroupCountAggregateOutputType = {
    id: number
    name: number
    subject: number
    schedule: number
    teacherId: number
    createdAt: number
    _all: number
  }


  export type GroupAvgAggregateInputType = {
    id?: true
    teacherId?: true
  }

  export type GroupSumAggregateInputType = {
    id?: true
    teacherId?: true
  }

  export type GroupMinAggregateInputType = {
    id?: true
    name?: true
    subject?: true
    schedule?: true
    teacherId?: true
    createdAt?: true
  }

  export type GroupMaxAggregateInputType = {
    id?: true
    name?: true
    subject?: true
    schedule?: true
    teacherId?: true
    createdAt?: true
  }

  export type GroupCountAggregateInputType = {
    id?: true
    name?: true
    subject?: true
    schedule?: true
    teacherId?: true
    createdAt?: true
    _all?: true
  }

  export type GroupAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Group to aggregate.
     */
    where?: GroupWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Groups to fetch.
     */
    orderBy?: GroupOrderByWithRelationInput | GroupOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: GroupWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Groups from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Groups.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Groups
    **/
    _count?: true | GroupCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: GroupAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: GroupSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: GroupMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: GroupMaxAggregateInputType
  }

  export type GetGroupAggregateType<T extends GroupAggregateArgs> = {
        [P in keyof T & keyof AggregateGroup]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateGroup[P]>
      : GetScalarType<T[P], AggregateGroup[P]>
  }




  export type GroupGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: GroupWhereInput
    orderBy?: GroupOrderByWithAggregationInput | GroupOrderByWithAggregationInput[]
    by: GroupScalarFieldEnum[] | GroupScalarFieldEnum
    having?: GroupScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: GroupCountAggregateInputType | true
    _avg?: GroupAvgAggregateInputType
    _sum?: GroupSumAggregateInputType
    _min?: GroupMinAggregateInputType
    _max?: GroupMaxAggregateInputType
  }

  export type GroupGroupByOutputType = {
    id: number
    name: string
    subject: string | null
    schedule: string | null
    teacherId: number | null
    createdAt: Date
    _count: GroupCountAggregateOutputType | null
    _avg: GroupAvgAggregateOutputType | null
    _sum: GroupSumAggregateOutputType | null
    _min: GroupMinAggregateOutputType | null
    _max: GroupMaxAggregateOutputType | null
  }

  type GetGroupGroupByPayload<T extends GroupGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<GroupGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof GroupGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], GroupGroupByOutputType[P]>
            : GetScalarType<T[P], GroupGroupByOutputType[P]>
        }
      >
    >


  export type GroupSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    subject?: boolean
    schedule?: boolean
    teacherId?: boolean
    createdAt?: boolean
    teacher?: boolean | Group$teacherArgs<ExtArgs>
    students?: boolean | Group$studentsArgs<ExtArgs>
    _count?: boolean | GroupCountOutputTypeDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["group"]>

  export type GroupSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    subject?: boolean
    schedule?: boolean
    teacherId?: boolean
    createdAt?: boolean
    teacher?: boolean | Group$teacherArgs<ExtArgs>
  }, ExtArgs["result"]["group"]>

  export type GroupSelectScalar = {
    id?: boolean
    name?: boolean
    subject?: boolean
    schedule?: boolean
    teacherId?: boolean
    createdAt?: boolean
  }

  export type GroupInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    teacher?: boolean | Group$teacherArgs<ExtArgs>
    students?: boolean | Group$studentsArgs<ExtArgs>
    _count?: boolean | GroupCountOutputTypeDefaultArgs<ExtArgs>
  }
  export type GroupIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    teacher?: boolean | Group$teacherArgs<ExtArgs>
  }

  export type $GroupPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Group"
    objects: {
      teacher: Prisma.$TeacherPayload<ExtArgs> | null
      students: Prisma.$StudentGroupPayload<ExtArgs>[]
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      subject: string | null
      schedule: string | null
      teacherId: number | null
      createdAt: Date
    }, ExtArgs["result"]["group"]>
    composites: {}
  }

  type GroupGetPayload<S extends boolean | null | undefined | GroupDefaultArgs> = $Result.GetResult<Prisma.$GroupPayload, S>

  type GroupCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<GroupFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: GroupCountAggregateInputType | true
    }

  export interface GroupDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Group'], meta: { name: 'Group' } }
    /**
     * Find zero or one Group that matches the filter.
     * @param {GroupFindUniqueArgs} args - Arguments to find a Group
     * @example
     * // Get one Group
     * const group = await prisma.group.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends GroupFindUniqueArgs>(args: SelectSubset<T, GroupFindUniqueArgs<ExtArgs>>): Prisma__GroupClient<$Result.GetResult<Prisma.$GroupPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Group that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {GroupFindUniqueOrThrowArgs} args - Arguments to find a Group
     * @example
     * // Get one Group
     * const group = await prisma.group.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends GroupFindUniqueOrThrowArgs>(args: SelectSubset<T, GroupFindUniqueOrThrowArgs<ExtArgs>>): Prisma__GroupClient<$Result.GetResult<Prisma.$GroupPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Group that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GroupFindFirstArgs} args - Arguments to find a Group
     * @example
     * // Get one Group
     * const group = await prisma.group.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends GroupFindFirstArgs>(args?: SelectSubset<T, GroupFindFirstArgs<ExtArgs>>): Prisma__GroupClient<$Result.GetResult<Prisma.$GroupPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Group that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GroupFindFirstOrThrowArgs} args - Arguments to find a Group
     * @example
     * // Get one Group
     * const group = await prisma.group.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends GroupFindFirstOrThrowArgs>(args?: SelectSubset<T, GroupFindFirstOrThrowArgs<ExtArgs>>): Prisma__GroupClient<$Result.GetResult<Prisma.$GroupPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Groups that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GroupFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Groups
     * const groups = await prisma.group.findMany()
     * 
     * // Get first 10 Groups
     * const groups = await prisma.group.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const groupWithIdOnly = await prisma.group.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends GroupFindManyArgs>(args?: SelectSubset<T, GroupFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GroupPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Group.
     * @param {GroupCreateArgs} args - Arguments to create a Group.
     * @example
     * // Create one Group
     * const Group = await prisma.group.create({
     *   data: {
     *     // ... data to create a Group
     *   }
     * })
     * 
     */
    create<T extends GroupCreateArgs>(args: SelectSubset<T, GroupCreateArgs<ExtArgs>>): Prisma__GroupClient<$Result.GetResult<Prisma.$GroupPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Groups.
     * @param {GroupCreateManyArgs} args - Arguments to create many Groups.
     * @example
     * // Create many Groups
     * const group = await prisma.group.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends GroupCreateManyArgs>(args?: SelectSubset<T, GroupCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Groups and returns the data saved in the database.
     * @param {GroupCreateManyAndReturnArgs} args - Arguments to create many Groups.
     * @example
     * // Create many Groups
     * const group = await prisma.group.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Groups and only return the `id`
     * const groupWithIdOnly = await prisma.group.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends GroupCreateManyAndReturnArgs>(args?: SelectSubset<T, GroupCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$GroupPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Group.
     * @param {GroupDeleteArgs} args - Arguments to delete one Group.
     * @example
     * // Delete one Group
     * const Group = await prisma.group.delete({
     *   where: {
     *     // ... filter to delete one Group
     *   }
     * })
     * 
     */
    delete<T extends GroupDeleteArgs>(args: SelectSubset<T, GroupDeleteArgs<ExtArgs>>): Prisma__GroupClient<$Result.GetResult<Prisma.$GroupPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Group.
     * @param {GroupUpdateArgs} args - Arguments to update one Group.
     * @example
     * // Update one Group
     * const group = await prisma.group.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends GroupUpdateArgs>(args: SelectSubset<T, GroupUpdateArgs<ExtArgs>>): Prisma__GroupClient<$Result.GetResult<Prisma.$GroupPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Groups.
     * @param {GroupDeleteManyArgs} args - Arguments to filter Groups to delete.
     * @example
     * // Delete a few Groups
     * const { count } = await prisma.group.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends GroupDeleteManyArgs>(args?: SelectSubset<T, GroupDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Groups.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GroupUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Groups
     * const group = await prisma.group.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends GroupUpdateManyArgs>(args: SelectSubset<T, GroupUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Group.
     * @param {GroupUpsertArgs} args - Arguments to update or create a Group.
     * @example
     * // Update or create a Group
     * const group = await prisma.group.upsert({
     *   create: {
     *     // ... data to create a Group
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Group we want to update
     *   }
     * })
     */
    upsert<T extends GroupUpsertArgs>(args: SelectSubset<T, GroupUpsertArgs<ExtArgs>>): Prisma__GroupClient<$Result.GetResult<Prisma.$GroupPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Groups.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GroupCountArgs} args - Arguments to filter Groups to count.
     * @example
     * // Count the number of Groups
     * const count = await prisma.group.count({
     *   where: {
     *     // ... the filter for the Groups we want to count
     *   }
     * })
    **/
    count<T extends GroupCountArgs>(
      args?: Subset<T, GroupCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], GroupCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Group.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GroupAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends GroupAggregateArgs>(args: Subset<T, GroupAggregateArgs>): Prisma.PrismaPromise<GetGroupAggregateType<T>>

    /**
     * Group by Group.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {GroupGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends GroupGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: GroupGroupByArgs['orderBy'] }
        : { orderBy?: GroupGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, GroupGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetGroupGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Group model
   */
  readonly fields: GroupFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Group.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__GroupClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    teacher<T extends Group$teacherArgs<ExtArgs> = {}>(args?: Subset<T, Group$teacherArgs<ExtArgs>>): Prisma__TeacherClient<$Result.GetResult<Prisma.$TeacherPayload<ExtArgs>, T, "findUniqueOrThrow"> | null, null, ExtArgs>
    students<T extends Group$studentsArgs<ExtArgs> = {}>(args?: Subset<T, Group$studentsArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StudentGroupPayload<ExtArgs>, T, "findMany"> | Null>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Group model
   */ 
  interface GroupFieldRefs {
    readonly id: FieldRef<"Group", 'Int'>
    readonly name: FieldRef<"Group", 'String'>
    readonly subject: FieldRef<"Group", 'String'>
    readonly schedule: FieldRef<"Group", 'String'>
    readonly teacherId: FieldRef<"Group", 'Int'>
    readonly createdAt: FieldRef<"Group", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Group findUnique
   */
  export type GroupFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Group
     */
    select?: GroupSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GroupInclude<ExtArgs> | null
    /**
     * Filter, which Group to fetch.
     */
    where: GroupWhereUniqueInput
  }

  /**
   * Group findUniqueOrThrow
   */
  export type GroupFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Group
     */
    select?: GroupSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GroupInclude<ExtArgs> | null
    /**
     * Filter, which Group to fetch.
     */
    where: GroupWhereUniqueInput
  }

  /**
   * Group findFirst
   */
  export type GroupFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Group
     */
    select?: GroupSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GroupInclude<ExtArgs> | null
    /**
     * Filter, which Group to fetch.
     */
    where?: GroupWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Groups to fetch.
     */
    orderBy?: GroupOrderByWithRelationInput | GroupOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Groups.
     */
    cursor?: GroupWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Groups from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Groups.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Groups.
     */
    distinct?: GroupScalarFieldEnum | GroupScalarFieldEnum[]
  }

  /**
   * Group findFirstOrThrow
   */
  export type GroupFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Group
     */
    select?: GroupSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GroupInclude<ExtArgs> | null
    /**
     * Filter, which Group to fetch.
     */
    where?: GroupWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Groups to fetch.
     */
    orderBy?: GroupOrderByWithRelationInput | GroupOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Groups.
     */
    cursor?: GroupWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Groups from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Groups.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Groups.
     */
    distinct?: GroupScalarFieldEnum | GroupScalarFieldEnum[]
  }

  /**
   * Group findMany
   */
  export type GroupFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Group
     */
    select?: GroupSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GroupInclude<ExtArgs> | null
    /**
     * Filter, which Groups to fetch.
     */
    where?: GroupWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Groups to fetch.
     */
    orderBy?: GroupOrderByWithRelationInput | GroupOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Groups.
     */
    cursor?: GroupWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Groups from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Groups.
     */
    skip?: number
    distinct?: GroupScalarFieldEnum | GroupScalarFieldEnum[]
  }

  /**
   * Group create
   */
  export type GroupCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Group
     */
    select?: GroupSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GroupInclude<ExtArgs> | null
    /**
     * The data needed to create a Group.
     */
    data: XOR<GroupCreateInput, GroupUncheckedCreateInput>
  }

  /**
   * Group createMany
   */
  export type GroupCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Groups.
     */
    data: GroupCreateManyInput | GroupCreateManyInput[]
  }

  /**
   * Group createManyAndReturn
   */
  export type GroupCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Group
     */
    select?: GroupSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Groups.
     */
    data: GroupCreateManyInput | GroupCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GroupIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Group update
   */
  export type GroupUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Group
     */
    select?: GroupSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GroupInclude<ExtArgs> | null
    /**
     * The data needed to update a Group.
     */
    data: XOR<GroupUpdateInput, GroupUncheckedUpdateInput>
    /**
     * Choose, which Group to update.
     */
    where: GroupWhereUniqueInput
  }

  /**
   * Group updateMany
   */
  export type GroupUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Groups.
     */
    data: XOR<GroupUpdateManyMutationInput, GroupUncheckedUpdateManyInput>
    /**
     * Filter which Groups to update
     */
    where?: GroupWhereInput
  }

  /**
   * Group upsert
   */
  export type GroupUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Group
     */
    select?: GroupSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GroupInclude<ExtArgs> | null
    /**
     * The filter to search for the Group to update in case it exists.
     */
    where: GroupWhereUniqueInput
    /**
     * In case the Group found by the `where` argument doesn't exist, create a new Group with this data.
     */
    create: XOR<GroupCreateInput, GroupUncheckedCreateInput>
    /**
     * In case the Group was found with the provided `where` argument, update it with this data.
     */
    update: XOR<GroupUpdateInput, GroupUncheckedUpdateInput>
  }

  /**
   * Group delete
   */
  export type GroupDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Group
     */
    select?: GroupSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GroupInclude<ExtArgs> | null
    /**
     * Filter which Group to delete.
     */
    where: GroupWhereUniqueInput
  }

  /**
   * Group deleteMany
   */
  export type GroupDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Groups to delete
     */
    where?: GroupWhereInput
  }

  /**
   * Group.teacher
   */
  export type Group$teacherArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Teacher
     */
    select?: TeacherSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: TeacherInclude<ExtArgs> | null
    where?: TeacherWhereInput
  }

  /**
   * Group.students
   */
  export type Group$studentsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentGroup
     */
    select?: StudentGroupSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentGroupInclude<ExtArgs> | null
    where?: StudentGroupWhereInput
    orderBy?: StudentGroupOrderByWithRelationInput | StudentGroupOrderByWithRelationInput[]
    cursor?: StudentGroupWhereUniqueInput
    take?: number
    skip?: number
    distinct?: StudentGroupScalarFieldEnum | StudentGroupScalarFieldEnum[]
  }

  /**
   * Group without action
   */
  export type GroupDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Group
     */
    select?: GroupSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: GroupInclude<ExtArgs> | null
  }


  /**
   * Model StudentGroup
   */

  export type AggregateStudentGroup = {
    _count: StudentGroupCountAggregateOutputType | null
    _avg: StudentGroupAvgAggregateOutputType | null
    _sum: StudentGroupSumAggregateOutputType | null
    _min: StudentGroupMinAggregateOutputType | null
    _max: StudentGroupMaxAggregateOutputType | null
  }

  export type StudentGroupAvgAggregateOutputType = {
    id: number | null
    studentId: number | null
    groupId: number | null
  }

  export type StudentGroupSumAggregateOutputType = {
    id: number | null
    studentId: number | null
    groupId: number | null
  }

  export type StudentGroupMinAggregateOutputType = {
    id: number | null
    studentId: number | null
    groupId: number | null
    enrolledAt: Date | null
  }

  export type StudentGroupMaxAggregateOutputType = {
    id: number | null
    studentId: number | null
    groupId: number | null
    enrolledAt: Date | null
  }

  export type StudentGroupCountAggregateOutputType = {
    id: number
    studentId: number
    groupId: number
    enrolledAt: number
    _all: number
  }


  export type StudentGroupAvgAggregateInputType = {
    id?: true
    studentId?: true
    groupId?: true
  }

  export type StudentGroupSumAggregateInputType = {
    id?: true
    studentId?: true
    groupId?: true
  }

  export type StudentGroupMinAggregateInputType = {
    id?: true
    studentId?: true
    groupId?: true
    enrolledAt?: true
  }

  export type StudentGroupMaxAggregateInputType = {
    id?: true
    studentId?: true
    groupId?: true
    enrolledAt?: true
  }

  export type StudentGroupCountAggregateInputType = {
    id?: true
    studentId?: true
    groupId?: true
    enrolledAt?: true
    _all?: true
  }

  export type StudentGroupAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which StudentGroup to aggregate.
     */
    where?: StudentGroupWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of StudentGroups to fetch.
     */
    orderBy?: StudentGroupOrderByWithRelationInput | StudentGroupOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: StudentGroupWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` StudentGroups from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` StudentGroups.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned StudentGroups
    **/
    _count?: true | StudentGroupCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: StudentGroupAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: StudentGroupSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: StudentGroupMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: StudentGroupMaxAggregateInputType
  }

  export type GetStudentGroupAggregateType<T extends StudentGroupAggregateArgs> = {
        [P in keyof T & keyof AggregateStudentGroup]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateStudentGroup[P]>
      : GetScalarType<T[P], AggregateStudentGroup[P]>
  }




  export type StudentGroupGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: StudentGroupWhereInput
    orderBy?: StudentGroupOrderByWithAggregationInput | StudentGroupOrderByWithAggregationInput[]
    by: StudentGroupScalarFieldEnum[] | StudentGroupScalarFieldEnum
    having?: StudentGroupScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: StudentGroupCountAggregateInputType | true
    _avg?: StudentGroupAvgAggregateInputType
    _sum?: StudentGroupSumAggregateInputType
    _min?: StudentGroupMinAggregateInputType
    _max?: StudentGroupMaxAggregateInputType
  }

  export type StudentGroupGroupByOutputType = {
    id: number
    studentId: number
    groupId: number
    enrolledAt: Date
    _count: StudentGroupCountAggregateOutputType | null
    _avg: StudentGroupAvgAggregateOutputType | null
    _sum: StudentGroupSumAggregateOutputType | null
    _min: StudentGroupMinAggregateOutputType | null
    _max: StudentGroupMaxAggregateOutputType | null
  }

  type GetStudentGroupGroupByPayload<T extends StudentGroupGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<StudentGroupGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof StudentGroupGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], StudentGroupGroupByOutputType[P]>
            : GetScalarType<T[P], StudentGroupGroupByOutputType[P]>
        }
      >
    >


  export type StudentGroupSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    studentId?: boolean
    groupId?: boolean
    enrolledAt?: boolean
    student?: boolean | StudentDefaultArgs<ExtArgs>
    group?: boolean | GroupDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["studentGroup"]>

  export type StudentGroupSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    studentId?: boolean
    groupId?: boolean
    enrolledAt?: boolean
    student?: boolean | StudentDefaultArgs<ExtArgs>
    group?: boolean | GroupDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["studentGroup"]>

  export type StudentGroupSelectScalar = {
    id?: boolean
    studentId?: boolean
    groupId?: boolean
    enrolledAt?: boolean
  }

  export type StudentGroupInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    student?: boolean | StudentDefaultArgs<ExtArgs>
    group?: boolean | GroupDefaultArgs<ExtArgs>
  }
  export type StudentGroupIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    student?: boolean | StudentDefaultArgs<ExtArgs>
    group?: boolean | GroupDefaultArgs<ExtArgs>
  }

  export type $StudentGroupPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "StudentGroup"
    objects: {
      student: Prisma.$StudentPayload<ExtArgs>
      group: Prisma.$GroupPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      studentId: number
      groupId: number
      enrolledAt: Date
    }, ExtArgs["result"]["studentGroup"]>
    composites: {}
  }

  type StudentGroupGetPayload<S extends boolean | null | undefined | StudentGroupDefaultArgs> = $Result.GetResult<Prisma.$StudentGroupPayload, S>

  type StudentGroupCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<StudentGroupFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: StudentGroupCountAggregateInputType | true
    }

  export interface StudentGroupDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['StudentGroup'], meta: { name: 'StudentGroup' } }
    /**
     * Find zero or one StudentGroup that matches the filter.
     * @param {StudentGroupFindUniqueArgs} args - Arguments to find a StudentGroup
     * @example
     * // Get one StudentGroup
     * const studentGroup = await prisma.studentGroup.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends StudentGroupFindUniqueArgs>(args: SelectSubset<T, StudentGroupFindUniqueArgs<ExtArgs>>): Prisma__StudentGroupClient<$Result.GetResult<Prisma.$StudentGroupPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one StudentGroup that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {StudentGroupFindUniqueOrThrowArgs} args - Arguments to find a StudentGroup
     * @example
     * // Get one StudentGroup
     * const studentGroup = await prisma.studentGroup.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends StudentGroupFindUniqueOrThrowArgs>(args: SelectSubset<T, StudentGroupFindUniqueOrThrowArgs<ExtArgs>>): Prisma__StudentGroupClient<$Result.GetResult<Prisma.$StudentGroupPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first StudentGroup that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentGroupFindFirstArgs} args - Arguments to find a StudentGroup
     * @example
     * // Get one StudentGroup
     * const studentGroup = await prisma.studentGroup.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends StudentGroupFindFirstArgs>(args?: SelectSubset<T, StudentGroupFindFirstArgs<ExtArgs>>): Prisma__StudentGroupClient<$Result.GetResult<Prisma.$StudentGroupPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first StudentGroup that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentGroupFindFirstOrThrowArgs} args - Arguments to find a StudentGroup
     * @example
     * // Get one StudentGroup
     * const studentGroup = await prisma.studentGroup.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends StudentGroupFindFirstOrThrowArgs>(args?: SelectSubset<T, StudentGroupFindFirstOrThrowArgs<ExtArgs>>): Prisma__StudentGroupClient<$Result.GetResult<Prisma.$StudentGroupPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more StudentGroups that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentGroupFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all StudentGroups
     * const studentGroups = await prisma.studentGroup.findMany()
     * 
     * // Get first 10 StudentGroups
     * const studentGroups = await prisma.studentGroup.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const studentGroupWithIdOnly = await prisma.studentGroup.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends StudentGroupFindManyArgs>(args?: SelectSubset<T, StudentGroupFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StudentGroupPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a StudentGroup.
     * @param {StudentGroupCreateArgs} args - Arguments to create a StudentGroup.
     * @example
     * // Create one StudentGroup
     * const StudentGroup = await prisma.studentGroup.create({
     *   data: {
     *     // ... data to create a StudentGroup
     *   }
     * })
     * 
     */
    create<T extends StudentGroupCreateArgs>(args: SelectSubset<T, StudentGroupCreateArgs<ExtArgs>>): Prisma__StudentGroupClient<$Result.GetResult<Prisma.$StudentGroupPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many StudentGroups.
     * @param {StudentGroupCreateManyArgs} args - Arguments to create many StudentGroups.
     * @example
     * // Create many StudentGroups
     * const studentGroup = await prisma.studentGroup.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends StudentGroupCreateManyArgs>(args?: SelectSubset<T, StudentGroupCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many StudentGroups and returns the data saved in the database.
     * @param {StudentGroupCreateManyAndReturnArgs} args - Arguments to create many StudentGroups.
     * @example
     * // Create many StudentGroups
     * const studentGroup = await prisma.studentGroup.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many StudentGroups and only return the `id`
     * const studentGroupWithIdOnly = await prisma.studentGroup.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends StudentGroupCreateManyAndReturnArgs>(args?: SelectSubset<T, StudentGroupCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$StudentGroupPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a StudentGroup.
     * @param {StudentGroupDeleteArgs} args - Arguments to delete one StudentGroup.
     * @example
     * // Delete one StudentGroup
     * const StudentGroup = await prisma.studentGroup.delete({
     *   where: {
     *     // ... filter to delete one StudentGroup
     *   }
     * })
     * 
     */
    delete<T extends StudentGroupDeleteArgs>(args: SelectSubset<T, StudentGroupDeleteArgs<ExtArgs>>): Prisma__StudentGroupClient<$Result.GetResult<Prisma.$StudentGroupPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one StudentGroup.
     * @param {StudentGroupUpdateArgs} args - Arguments to update one StudentGroup.
     * @example
     * // Update one StudentGroup
     * const studentGroup = await prisma.studentGroup.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends StudentGroupUpdateArgs>(args: SelectSubset<T, StudentGroupUpdateArgs<ExtArgs>>): Prisma__StudentGroupClient<$Result.GetResult<Prisma.$StudentGroupPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more StudentGroups.
     * @param {StudentGroupDeleteManyArgs} args - Arguments to filter StudentGroups to delete.
     * @example
     * // Delete a few StudentGroups
     * const { count } = await prisma.studentGroup.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends StudentGroupDeleteManyArgs>(args?: SelectSubset<T, StudentGroupDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more StudentGroups.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentGroupUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many StudentGroups
     * const studentGroup = await prisma.studentGroup.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends StudentGroupUpdateManyArgs>(args: SelectSubset<T, StudentGroupUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one StudentGroup.
     * @param {StudentGroupUpsertArgs} args - Arguments to update or create a StudentGroup.
     * @example
     * // Update or create a StudentGroup
     * const studentGroup = await prisma.studentGroup.upsert({
     *   create: {
     *     // ... data to create a StudentGroup
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the StudentGroup we want to update
     *   }
     * })
     */
    upsert<T extends StudentGroupUpsertArgs>(args: SelectSubset<T, StudentGroupUpsertArgs<ExtArgs>>): Prisma__StudentGroupClient<$Result.GetResult<Prisma.$StudentGroupPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of StudentGroups.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentGroupCountArgs} args - Arguments to filter StudentGroups to count.
     * @example
     * // Count the number of StudentGroups
     * const count = await prisma.studentGroup.count({
     *   where: {
     *     // ... the filter for the StudentGroups we want to count
     *   }
     * })
    **/
    count<T extends StudentGroupCountArgs>(
      args?: Subset<T, StudentGroupCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], StudentGroupCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a StudentGroup.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentGroupAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends StudentGroupAggregateArgs>(args: Subset<T, StudentGroupAggregateArgs>): Prisma.PrismaPromise<GetStudentGroupAggregateType<T>>

    /**
     * Group by StudentGroup.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {StudentGroupGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends StudentGroupGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: StudentGroupGroupByArgs['orderBy'] }
        : { orderBy?: StudentGroupGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, StudentGroupGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetStudentGroupGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the StudentGroup model
   */
  readonly fields: StudentGroupFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for StudentGroup.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__StudentGroupClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    student<T extends StudentDefaultArgs<ExtArgs> = {}>(args?: Subset<T, StudentDefaultArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    group<T extends GroupDefaultArgs<ExtArgs> = {}>(args?: Subset<T, GroupDefaultArgs<ExtArgs>>): Prisma__GroupClient<$Result.GetResult<Prisma.$GroupPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the StudentGroup model
   */ 
  interface StudentGroupFieldRefs {
    readonly id: FieldRef<"StudentGroup", 'Int'>
    readonly studentId: FieldRef<"StudentGroup", 'Int'>
    readonly groupId: FieldRef<"StudentGroup", 'Int'>
    readonly enrolledAt: FieldRef<"StudentGroup", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * StudentGroup findUnique
   */
  export type StudentGroupFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentGroup
     */
    select?: StudentGroupSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentGroupInclude<ExtArgs> | null
    /**
     * Filter, which StudentGroup to fetch.
     */
    where: StudentGroupWhereUniqueInput
  }

  /**
   * StudentGroup findUniqueOrThrow
   */
  export type StudentGroupFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentGroup
     */
    select?: StudentGroupSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentGroupInclude<ExtArgs> | null
    /**
     * Filter, which StudentGroup to fetch.
     */
    where: StudentGroupWhereUniqueInput
  }

  /**
   * StudentGroup findFirst
   */
  export type StudentGroupFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentGroup
     */
    select?: StudentGroupSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentGroupInclude<ExtArgs> | null
    /**
     * Filter, which StudentGroup to fetch.
     */
    where?: StudentGroupWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of StudentGroups to fetch.
     */
    orderBy?: StudentGroupOrderByWithRelationInput | StudentGroupOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for StudentGroups.
     */
    cursor?: StudentGroupWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` StudentGroups from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` StudentGroups.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of StudentGroups.
     */
    distinct?: StudentGroupScalarFieldEnum | StudentGroupScalarFieldEnum[]
  }

  /**
   * StudentGroup findFirstOrThrow
   */
  export type StudentGroupFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentGroup
     */
    select?: StudentGroupSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentGroupInclude<ExtArgs> | null
    /**
     * Filter, which StudentGroup to fetch.
     */
    where?: StudentGroupWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of StudentGroups to fetch.
     */
    orderBy?: StudentGroupOrderByWithRelationInput | StudentGroupOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for StudentGroups.
     */
    cursor?: StudentGroupWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` StudentGroups from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` StudentGroups.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of StudentGroups.
     */
    distinct?: StudentGroupScalarFieldEnum | StudentGroupScalarFieldEnum[]
  }

  /**
   * StudentGroup findMany
   */
  export type StudentGroupFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentGroup
     */
    select?: StudentGroupSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentGroupInclude<ExtArgs> | null
    /**
     * Filter, which StudentGroups to fetch.
     */
    where?: StudentGroupWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of StudentGroups to fetch.
     */
    orderBy?: StudentGroupOrderByWithRelationInput | StudentGroupOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing StudentGroups.
     */
    cursor?: StudentGroupWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` StudentGroups from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` StudentGroups.
     */
    skip?: number
    distinct?: StudentGroupScalarFieldEnum | StudentGroupScalarFieldEnum[]
  }

  /**
   * StudentGroup create
   */
  export type StudentGroupCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentGroup
     */
    select?: StudentGroupSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentGroupInclude<ExtArgs> | null
    /**
     * The data needed to create a StudentGroup.
     */
    data: XOR<StudentGroupCreateInput, StudentGroupUncheckedCreateInput>
  }

  /**
   * StudentGroup createMany
   */
  export type StudentGroupCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many StudentGroups.
     */
    data: StudentGroupCreateManyInput | StudentGroupCreateManyInput[]
  }

  /**
   * StudentGroup createManyAndReturn
   */
  export type StudentGroupCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentGroup
     */
    select?: StudentGroupSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many StudentGroups.
     */
    data: StudentGroupCreateManyInput | StudentGroupCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentGroupIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * StudentGroup update
   */
  export type StudentGroupUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentGroup
     */
    select?: StudentGroupSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentGroupInclude<ExtArgs> | null
    /**
     * The data needed to update a StudentGroup.
     */
    data: XOR<StudentGroupUpdateInput, StudentGroupUncheckedUpdateInput>
    /**
     * Choose, which StudentGroup to update.
     */
    where: StudentGroupWhereUniqueInput
  }

  /**
   * StudentGroup updateMany
   */
  export type StudentGroupUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update StudentGroups.
     */
    data: XOR<StudentGroupUpdateManyMutationInput, StudentGroupUncheckedUpdateManyInput>
    /**
     * Filter which StudentGroups to update
     */
    where?: StudentGroupWhereInput
  }

  /**
   * StudentGroup upsert
   */
  export type StudentGroupUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentGroup
     */
    select?: StudentGroupSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentGroupInclude<ExtArgs> | null
    /**
     * The filter to search for the StudentGroup to update in case it exists.
     */
    where: StudentGroupWhereUniqueInput
    /**
     * In case the StudentGroup found by the `where` argument doesn't exist, create a new StudentGroup with this data.
     */
    create: XOR<StudentGroupCreateInput, StudentGroupUncheckedCreateInput>
    /**
     * In case the StudentGroup was found with the provided `where` argument, update it with this data.
     */
    update: XOR<StudentGroupUpdateInput, StudentGroupUncheckedUpdateInput>
  }

  /**
   * StudentGroup delete
   */
  export type StudentGroupDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentGroup
     */
    select?: StudentGroupSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentGroupInclude<ExtArgs> | null
    /**
     * Filter which StudentGroup to delete.
     */
    where: StudentGroupWhereUniqueInput
  }

  /**
   * StudentGroup deleteMany
   */
  export type StudentGroupDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which StudentGroups to delete
     */
    where?: StudentGroupWhereInput
  }

  /**
   * StudentGroup without action
   */
  export type StudentGroupDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the StudentGroup
     */
    select?: StudentGroupSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: StudentGroupInclude<ExtArgs> | null
  }


  /**
   * Model Attendance
   */

  export type AggregateAttendance = {
    _count: AttendanceCountAggregateOutputType | null
    _avg: AttendanceAvgAggregateOutputType | null
    _sum: AttendanceSumAggregateOutputType | null
    _min: AttendanceMinAggregateOutputType | null
    _max: AttendanceMaxAggregateOutputType | null
  }

  export type AttendanceAvgAggregateOutputType = {
    id: number | null
    studentId: number | null
  }

  export type AttendanceSumAggregateOutputType = {
    id: number | null
    studentId: number | null
  }

  export type AttendanceMinAggregateOutputType = {
    id: number | null
    date: Date | null
    status: string | null
    reason: string | null
    studentId: number | null
  }

  export type AttendanceMaxAggregateOutputType = {
    id: number | null
    date: Date | null
    status: string | null
    reason: string | null
    studentId: number | null
  }

  export type AttendanceCountAggregateOutputType = {
    id: number
    date: number
    status: number
    reason: number
    studentId: number
    _all: number
  }


  export type AttendanceAvgAggregateInputType = {
    id?: true
    studentId?: true
  }

  export type AttendanceSumAggregateInputType = {
    id?: true
    studentId?: true
  }

  export type AttendanceMinAggregateInputType = {
    id?: true
    date?: true
    status?: true
    reason?: true
    studentId?: true
  }

  export type AttendanceMaxAggregateInputType = {
    id?: true
    date?: true
    status?: true
    reason?: true
    studentId?: true
  }

  export type AttendanceCountAggregateInputType = {
    id?: true
    date?: true
    status?: true
    reason?: true
    studentId?: true
    _all?: true
  }

  export type AttendanceAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Attendance to aggregate.
     */
    where?: AttendanceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Attendances to fetch.
     */
    orderBy?: AttendanceOrderByWithRelationInput | AttendanceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: AttendanceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Attendances from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Attendances.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Attendances
    **/
    _count?: true | AttendanceCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: AttendanceAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: AttendanceSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: AttendanceMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: AttendanceMaxAggregateInputType
  }

  export type GetAttendanceAggregateType<T extends AttendanceAggregateArgs> = {
        [P in keyof T & keyof AggregateAttendance]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateAttendance[P]>
      : GetScalarType<T[P], AggregateAttendance[P]>
  }




  export type AttendanceGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: AttendanceWhereInput
    orderBy?: AttendanceOrderByWithAggregationInput | AttendanceOrderByWithAggregationInput[]
    by: AttendanceScalarFieldEnum[] | AttendanceScalarFieldEnum
    having?: AttendanceScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: AttendanceCountAggregateInputType | true
    _avg?: AttendanceAvgAggregateInputType
    _sum?: AttendanceSumAggregateInputType
    _min?: AttendanceMinAggregateInputType
    _max?: AttendanceMaxAggregateInputType
  }

  export type AttendanceGroupByOutputType = {
    id: number
    date: Date
    status: string
    reason: string | null
    studentId: number
    _count: AttendanceCountAggregateOutputType | null
    _avg: AttendanceAvgAggregateOutputType | null
    _sum: AttendanceSumAggregateOutputType | null
    _min: AttendanceMinAggregateOutputType | null
    _max: AttendanceMaxAggregateOutputType | null
  }

  type GetAttendanceGroupByPayload<T extends AttendanceGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<AttendanceGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof AttendanceGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], AttendanceGroupByOutputType[P]>
            : GetScalarType<T[P], AttendanceGroupByOutputType[P]>
        }
      >
    >


  export type AttendanceSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    date?: boolean
    status?: boolean
    reason?: boolean
    studentId?: boolean
    student?: boolean | StudentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["attendance"]>

  export type AttendanceSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    date?: boolean
    status?: boolean
    reason?: boolean
    studentId?: boolean
    student?: boolean | StudentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["attendance"]>

  export type AttendanceSelectScalar = {
    id?: boolean
    date?: boolean
    status?: boolean
    reason?: boolean
    studentId?: boolean
  }

  export type AttendanceInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    student?: boolean | StudentDefaultArgs<ExtArgs>
  }
  export type AttendanceIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    student?: boolean | StudentDefaultArgs<ExtArgs>
  }

  export type $AttendancePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Attendance"
    objects: {
      student: Prisma.$StudentPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      date: Date
      status: string
      reason: string | null
      studentId: number
    }, ExtArgs["result"]["attendance"]>
    composites: {}
  }

  type AttendanceGetPayload<S extends boolean | null | undefined | AttendanceDefaultArgs> = $Result.GetResult<Prisma.$AttendancePayload, S>

  type AttendanceCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<AttendanceFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: AttendanceCountAggregateInputType | true
    }

  export interface AttendanceDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Attendance'], meta: { name: 'Attendance' } }
    /**
     * Find zero or one Attendance that matches the filter.
     * @param {AttendanceFindUniqueArgs} args - Arguments to find a Attendance
     * @example
     * // Get one Attendance
     * const attendance = await prisma.attendance.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AttendanceFindUniqueArgs>(args: SelectSubset<T, AttendanceFindUniqueArgs<ExtArgs>>): Prisma__AttendanceClient<$Result.GetResult<Prisma.$AttendancePayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Attendance that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {AttendanceFindUniqueOrThrowArgs} args - Arguments to find a Attendance
     * @example
     * // Get one Attendance
     * const attendance = await prisma.attendance.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AttendanceFindUniqueOrThrowArgs>(args: SelectSubset<T, AttendanceFindUniqueOrThrowArgs<ExtArgs>>): Prisma__AttendanceClient<$Result.GetResult<Prisma.$AttendancePayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Attendance that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AttendanceFindFirstArgs} args - Arguments to find a Attendance
     * @example
     * // Get one Attendance
     * const attendance = await prisma.attendance.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AttendanceFindFirstArgs>(args?: SelectSubset<T, AttendanceFindFirstArgs<ExtArgs>>): Prisma__AttendanceClient<$Result.GetResult<Prisma.$AttendancePayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Attendance that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AttendanceFindFirstOrThrowArgs} args - Arguments to find a Attendance
     * @example
     * // Get one Attendance
     * const attendance = await prisma.attendance.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AttendanceFindFirstOrThrowArgs>(args?: SelectSubset<T, AttendanceFindFirstOrThrowArgs<ExtArgs>>): Prisma__AttendanceClient<$Result.GetResult<Prisma.$AttendancePayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Attendances that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AttendanceFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Attendances
     * const attendances = await prisma.attendance.findMany()
     * 
     * // Get first 10 Attendances
     * const attendances = await prisma.attendance.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const attendanceWithIdOnly = await prisma.attendance.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends AttendanceFindManyArgs>(args?: SelectSubset<T, AttendanceFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AttendancePayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Attendance.
     * @param {AttendanceCreateArgs} args - Arguments to create a Attendance.
     * @example
     * // Create one Attendance
     * const Attendance = await prisma.attendance.create({
     *   data: {
     *     // ... data to create a Attendance
     *   }
     * })
     * 
     */
    create<T extends AttendanceCreateArgs>(args: SelectSubset<T, AttendanceCreateArgs<ExtArgs>>): Prisma__AttendanceClient<$Result.GetResult<Prisma.$AttendancePayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Attendances.
     * @param {AttendanceCreateManyArgs} args - Arguments to create many Attendances.
     * @example
     * // Create many Attendances
     * const attendance = await prisma.attendance.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends AttendanceCreateManyArgs>(args?: SelectSubset<T, AttendanceCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Attendances and returns the data saved in the database.
     * @param {AttendanceCreateManyAndReturnArgs} args - Arguments to create many Attendances.
     * @example
     * // Create many Attendances
     * const attendance = await prisma.attendance.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Attendances and only return the `id`
     * const attendanceWithIdOnly = await prisma.attendance.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends AttendanceCreateManyAndReturnArgs>(args?: SelectSubset<T, AttendanceCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$AttendancePayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Attendance.
     * @param {AttendanceDeleteArgs} args - Arguments to delete one Attendance.
     * @example
     * // Delete one Attendance
     * const Attendance = await prisma.attendance.delete({
     *   where: {
     *     // ... filter to delete one Attendance
     *   }
     * })
     * 
     */
    delete<T extends AttendanceDeleteArgs>(args: SelectSubset<T, AttendanceDeleteArgs<ExtArgs>>): Prisma__AttendanceClient<$Result.GetResult<Prisma.$AttendancePayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Attendance.
     * @param {AttendanceUpdateArgs} args - Arguments to update one Attendance.
     * @example
     * // Update one Attendance
     * const attendance = await prisma.attendance.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends AttendanceUpdateArgs>(args: SelectSubset<T, AttendanceUpdateArgs<ExtArgs>>): Prisma__AttendanceClient<$Result.GetResult<Prisma.$AttendancePayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Attendances.
     * @param {AttendanceDeleteManyArgs} args - Arguments to filter Attendances to delete.
     * @example
     * // Delete a few Attendances
     * const { count } = await prisma.attendance.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends AttendanceDeleteManyArgs>(args?: SelectSubset<T, AttendanceDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Attendances.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AttendanceUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Attendances
     * const attendance = await prisma.attendance.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends AttendanceUpdateManyArgs>(args: SelectSubset<T, AttendanceUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Attendance.
     * @param {AttendanceUpsertArgs} args - Arguments to update or create a Attendance.
     * @example
     * // Update or create a Attendance
     * const attendance = await prisma.attendance.upsert({
     *   create: {
     *     // ... data to create a Attendance
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Attendance we want to update
     *   }
     * })
     */
    upsert<T extends AttendanceUpsertArgs>(args: SelectSubset<T, AttendanceUpsertArgs<ExtArgs>>): Prisma__AttendanceClient<$Result.GetResult<Prisma.$AttendancePayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Attendances.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AttendanceCountArgs} args - Arguments to filter Attendances to count.
     * @example
     * // Count the number of Attendances
     * const count = await prisma.attendance.count({
     *   where: {
     *     // ... the filter for the Attendances we want to count
     *   }
     * })
    **/
    count<T extends AttendanceCountArgs>(
      args?: Subset<T, AttendanceCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], AttendanceCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Attendance.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AttendanceAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AttendanceAggregateArgs>(args: Subset<T, AttendanceAggregateArgs>): Prisma.PrismaPromise<GetAttendanceAggregateType<T>>

    /**
     * Group by Attendance.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AttendanceGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends AttendanceGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: AttendanceGroupByArgs['orderBy'] }
        : { orderBy?: AttendanceGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, AttendanceGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAttendanceGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Attendance model
   */
  readonly fields: AttendanceFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Attendance.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__AttendanceClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    student<T extends StudentDefaultArgs<ExtArgs> = {}>(args?: Subset<T, StudentDefaultArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Attendance model
   */ 
  interface AttendanceFieldRefs {
    readonly id: FieldRef<"Attendance", 'Int'>
    readonly date: FieldRef<"Attendance", 'DateTime'>
    readonly status: FieldRef<"Attendance", 'String'>
    readonly reason: FieldRef<"Attendance", 'String'>
    readonly studentId: FieldRef<"Attendance", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Attendance findUnique
   */
  export type AttendanceFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Attendance
     */
    select?: AttendanceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AttendanceInclude<ExtArgs> | null
    /**
     * Filter, which Attendance to fetch.
     */
    where: AttendanceWhereUniqueInput
  }

  /**
   * Attendance findUniqueOrThrow
   */
  export type AttendanceFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Attendance
     */
    select?: AttendanceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AttendanceInclude<ExtArgs> | null
    /**
     * Filter, which Attendance to fetch.
     */
    where: AttendanceWhereUniqueInput
  }

  /**
   * Attendance findFirst
   */
  export type AttendanceFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Attendance
     */
    select?: AttendanceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AttendanceInclude<ExtArgs> | null
    /**
     * Filter, which Attendance to fetch.
     */
    where?: AttendanceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Attendances to fetch.
     */
    orderBy?: AttendanceOrderByWithRelationInput | AttendanceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Attendances.
     */
    cursor?: AttendanceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Attendances from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Attendances.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Attendances.
     */
    distinct?: AttendanceScalarFieldEnum | AttendanceScalarFieldEnum[]
  }

  /**
   * Attendance findFirstOrThrow
   */
  export type AttendanceFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Attendance
     */
    select?: AttendanceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AttendanceInclude<ExtArgs> | null
    /**
     * Filter, which Attendance to fetch.
     */
    where?: AttendanceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Attendances to fetch.
     */
    orderBy?: AttendanceOrderByWithRelationInput | AttendanceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Attendances.
     */
    cursor?: AttendanceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Attendances from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Attendances.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Attendances.
     */
    distinct?: AttendanceScalarFieldEnum | AttendanceScalarFieldEnum[]
  }

  /**
   * Attendance findMany
   */
  export type AttendanceFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Attendance
     */
    select?: AttendanceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AttendanceInclude<ExtArgs> | null
    /**
     * Filter, which Attendances to fetch.
     */
    where?: AttendanceWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Attendances to fetch.
     */
    orderBy?: AttendanceOrderByWithRelationInput | AttendanceOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Attendances.
     */
    cursor?: AttendanceWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Attendances from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Attendances.
     */
    skip?: number
    distinct?: AttendanceScalarFieldEnum | AttendanceScalarFieldEnum[]
  }

  /**
   * Attendance create
   */
  export type AttendanceCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Attendance
     */
    select?: AttendanceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AttendanceInclude<ExtArgs> | null
    /**
     * The data needed to create a Attendance.
     */
    data: XOR<AttendanceCreateInput, AttendanceUncheckedCreateInput>
  }

  /**
   * Attendance createMany
   */
  export type AttendanceCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Attendances.
     */
    data: AttendanceCreateManyInput | AttendanceCreateManyInput[]
  }

  /**
   * Attendance createManyAndReturn
   */
  export type AttendanceCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Attendance
     */
    select?: AttendanceSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Attendances.
     */
    data: AttendanceCreateManyInput | AttendanceCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AttendanceIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Attendance update
   */
  export type AttendanceUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Attendance
     */
    select?: AttendanceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AttendanceInclude<ExtArgs> | null
    /**
     * The data needed to update a Attendance.
     */
    data: XOR<AttendanceUpdateInput, AttendanceUncheckedUpdateInput>
    /**
     * Choose, which Attendance to update.
     */
    where: AttendanceWhereUniqueInput
  }

  /**
   * Attendance updateMany
   */
  export type AttendanceUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Attendances.
     */
    data: XOR<AttendanceUpdateManyMutationInput, AttendanceUncheckedUpdateManyInput>
    /**
     * Filter which Attendances to update
     */
    where?: AttendanceWhereInput
  }

  /**
   * Attendance upsert
   */
  export type AttendanceUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Attendance
     */
    select?: AttendanceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AttendanceInclude<ExtArgs> | null
    /**
     * The filter to search for the Attendance to update in case it exists.
     */
    where: AttendanceWhereUniqueInput
    /**
     * In case the Attendance found by the `where` argument doesn't exist, create a new Attendance with this data.
     */
    create: XOR<AttendanceCreateInput, AttendanceUncheckedCreateInput>
    /**
     * In case the Attendance was found with the provided `where` argument, update it with this data.
     */
    update: XOR<AttendanceUpdateInput, AttendanceUncheckedUpdateInput>
  }

  /**
   * Attendance delete
   */
  export type AttendanceDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Attendance
     */
    select?: AttendanceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AttendanceInclude<ExtArgs> | null
    /**
     * Filter which Attendance to delete.
     */
    where: AttendanceWhereUniqueInput
  }

  /**
   * Attendance deleteMany
   */
  export type AttendanceDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Attendances to delete
     */
    where?: AttendanceWhereInput
  }

  /**
   * Attendance without action
   */
  export type AttendanceDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Attendance
     */
    select?: AttendanceSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: AttendanceInclude<ExtArgs> | null
  }


  /**
   * Model Memorization
   */

  export type AggregateMemorization = {
    _count: MemorizationCountAggregateOutputType | null
    _avg: MemorizationAvgAggregateOutputType | null
    _sum: MemorizationSumAggregateOutputType | null
    _min: MemorizationMinAggregateOutputType | null
    _max: MemorizationMaxAggregateOutputType | null
  }

  export type MemorizationAvgAggregateOutputType = {
    id: number | null
    fromAyah: number | null
    toAyah: number | null
    pages: number | null
    studentId: number | null
  }

  export type MemorizationSumAggregateOutputType = {
    id: number | null
    fromAyah: number | null
    toAyah: number | null
    pages: number | null
    studentId: number | null
  }

  export type MemorizationMinAggregateOutputType = {
    id: number | null
    date: Date | null
    surah: string | null
    toSurah: string | null
    fromAyah: number | null
    toAyah: number | null
    hizb: string | null
    toHizb: string | null
    pages: number | null
    isCompleted: boolean | null
    startDate: Date | null
    endDate: Date | null
    evaluation: string | null
    notes: string | null
    studentId: number | null
    createdAt: Date | null
  }

  export type MemorizationMaxAggregateOutputType = {
    id: number | null
    date: Date | null
    surah: string | null
    toSurah: string | null
    fromAyah: number | null
    toAyah: number | null
    hizb: string | null
    toHizb: string | null
    pages: number | null
    isCompleted: boolean | null
    startDate: Date | null
    endDate: Date | null
    evaluation: string | null
    notes: string | null
    studentId: number | null
    createdAt: Date | null
  }

  export type MemorizationCountAggregateOutputType = {
    id: number
    date: number
    surah: number
    toSurah: number
    fromAyah: number
    toAyah: number
    hizb: number
    toHizb: number
    pages: number
    isCompleted: number
    startDate: number
    endDate: number
    evaluation: number
    notes: number
    studentId: number
    createdAt: number
    _all: number
  }


  export type MemorizationAvgAggregateInputType = {
    id?: true
    fromAyah?: true
    toAyah?: true
    pages?: true
    studentId?: true
  }

  export type MemorizationSumAggregateInputType = {
    id?: true
    fromAyah?: true
    toAyah?: true
    pages?: true
    studentId?: true
  }

  export type MemorizationMinAggregateInputType = {
    id?: true
    date?: true
    surah?: true
    toSurah?: true
    fromAyah?: true
    toAyah?: true
    hizb?: true
    toHizb?: true
    pages?: true
    isCompleted?: true
    startDate?: true
    endDate?: true
    evaluation?: true
    notes?: true
    studentId?: true
    createdAt?: true
  }

  export type MemorizationMaxAggregateInputType = {
    id?: true
    date?: true
    surah?: true
    toSurah?: true
    fromAyah?: true
    toAyah?: true
    hizb?: true
    toHizb?: true
    pages?: true
    isCompleted?: true
    startDate?: true
    endDate?: true
    evaluation?: true
    notes?: true
    studentId?: true
    createdAt?: true
  }

  export type MemorizationCountAggregateInputType = {
    id?: true
    date?: true
    surah?: true
    toSurah?: true
    fromAyah?: true
    toAyah?: true
    hizb?: true
    toHizb?: true
    pages?: true
    isCompleted?: true
    startDate?: true
    endDate?: true
    evaluation?: true
    notes?: true
    studentId?: true
    createdAt?: true
    _all?: true
  }

  export type MemorizationAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Memorization to aggregate.
     */
    where?: MemorizationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Memorizations to fetch.
     */
    orderBy?: MemorizationOrderByWithRelationInput | MemorizationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: MemorizationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Memorizations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Memorizations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Memorizations
    **/
    _count?: true | MemorizationCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: MemorizationAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: MemorizationSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MemorizationMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MemorizationMaxAggregateInputType
  }

  export type GetMemorizationAggregateType<T extends MemorizationAggregateArgs> = {
        [P in keyof T & keyof AggregateMemorization]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMemorization[P]>
      : GetScalarType<T[P], AggregateMemorization[P]>
  }




  export type MemorizationGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MemorizationWhereInput
    orderBy?: MemorizationOrderByWithAggregationInput | MemorizationOrderByWithAggregationInput[]
    by: MemorizationScalarFieldEnum[] | MemorizationScalarFieldEnum
    having?: MemorizationScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MemorizationCountAggregateInputType | true
    _avg?: MemorizationAvgAggregateInputType
    _sum?: MemorizationSumAggregateInputType
    _min?: MemorizationMinAggregateInputType
    _max?: MemorizationMaxAggregateInputType
  }

  export type MemorizationGroupByOutputType = {
    id: number
    date: Date
    surah: string
    toSurah: string | null
    fromAyah: number | null
    toAyah: number | null
    hizb: string | null
    toHizb: string | null
    pages: number | null
    isCompleted: boolean
    startDate: Date | null
    endDate: Date | null
    evaluation: string | null
    notes: string | null
    studentId: number
    createdAt: Date
    _count: MemorizationCountAggregateOutputType | null
    _avg: MemorizationAvgAggregateOutputType | null
    _sum: MemorizationSumAggregateOutputType | null
    _min: MemorizationMinAggregateOutputType | null
    _max: MemorizationMaxAggregateOutputType | null
  }

  type GetMemorizationGroupByPayload<T extends MemorizationGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MemorizationGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MemorizationGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MemorizationGroupByOutputType[P]>
            : GetScalarType<T[P], MemorizationGroupByOutputType[P]>
        }
      >
    >


  export type MemorizationSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    date?: boolean
    surah?: boolean
    toSurah?: boolean
    fromAyah?: boolean
    toAyah?: boolean
    hizb?: boolean
    toHizb?: boolean
    pages?: boolean
    isCompleted?: boolean
    startDate?: boolean
    endDate?: boolean
    evaluation?: boolean
    notes?: boolean
    studentId?: boolean
    createdAt?: boolean
    student?: boolean | StudentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["memorization"]>

  export type MemorizationSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    date?: boolean
    surah?: boolean
    toSurah?: boolean
    fromAyah?: boolean
    toAyah?: boolean
    hizb?: boolean
    toHizb?: boolean
    pages?: boolean
    isCompleted?: boolean
    startDate?: boolean
    endDate?: boolean
    evaluation?: boolean
    notes?: boolean
    studentId?: boolean
    createdAt?: boolean
    student?: boolean | StudentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["memorization"]>

  export type MemorizationSelectScalar = {
    id?: boolean
    date?: boolean
    surah?: boolean
    toSurah?: boolean
    fromAyah?: boolean
    toAyah?: boolean
    hizb?: boolean
    toHizb?: boolean
    pages?: boolean
    isCompleted?: boolean
    startDate?: boolean
    endDate?: boolean
    evaluation?: boolean
    notes?: boolean
    studentId?: boolean
    createdAt?: boolean
  }

  export type MemorizationInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    student?: boolean | StudentDefaultArgs<ExtArgs>
  }
  export type MemorizationIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    student?: boolean | StudentDefaultArgs<ExtArgs>
  }

  export type $MemorizationPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Memorization"
    objects: {
      student: Prisma.$StudentPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      date: Date
      surah: string
      toSurah: string | null
      fromAyah: number | null
      toAyah: number | null
      hizb: string | null
      toHizb: string | null
      pages: number | null
      isCompleted: boolean
      startDate: Date | null
      endDate: Date | null
      evaluation: string | null
      notes: string | null
      studentId: number
      createdAt: Date
    }, ExtArgs["result"]["memorization"]>
    composites: {}
  }

  type MemorizationGetPayload<S extends boolean | null | undefined | MemorizationDefaultArgs> = $Result.GetResult<Prisma.$MemorizationPayload, S>

  type MemorizationCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<MemorizationFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: MemorizationCountAggregateInputType | true
    }

  export interface MemorizationDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Memorization'], meta: { name: 'Memorization' } }
    /**
     * Find zero or one Memorization that matches the filter.
     * @param {MemorizationFindUniqueArgs} args - Arguments to find a Memorization
     * @example
     * // Get one Memorization
     * const memorization = await prisma.memorization.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MemorizationFindUniqueArgs>(args: SelectSubset<T, MemorizationFindUniqueArgs<ExtArgs>>): Prisma__MemorizationClient<$Result.GetResult<Prisma.$MemorizationPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Memorization that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {MemorizationFindUniqueOrThrowArgs} args - Arguments to find a Memorization
     * @example
     * // Get one Memorization
     * const memorization = await prisma.memorization.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MemorizationFindUniqueOrThrowArgs>(args: SelectSubset<T, MemorizationFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MemorizationClient<$Result.GetResult<Prisma.$MemorizationPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Memorization that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MemorizationFindFirstArgs} args - Arguments to find a Memorization
     * @example
     * // Get one Memorization
     * const memorization = await prisma.memorization.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MemorizationFindFirstArgs>(args?: SelectSubset<T, MemorizationFindFirstArgs<ExtArgs>>): Prisma__MemorizationClient<$Result.GetResult<Prisma.$MemorizationPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Memorization that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MemorizationFindFirstOrThrowArgs} args - Arguments to find a Memorization
     * @example
     * // Get one Memorization
     * const memorization = await prisma.memorization.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MemorizationFindFirstOrThrowArgs>(args?: SelectSubset<T, MemorizationFindFirstOrThrowArgs<ExtArgs>>): Prisma__MemorizationClient<$Result.GetResult<Prisma.$MemorizationPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Memorizations that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MemorizationFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Memorizations
     * const memorizations = await prisma.memorization.findMany()
     * 
     * // Get first 10 Memorizations
     * const memorizations = await prisma.memorization.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const memorizationWithIdOnly = await prisma.memorization.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends MemorizationFindManyArgs>(args?: SelectSubset<T, MemorizationFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MemorizationPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Memorization.
     * @param {MemorizationCreateArgs} args - Arguments to create a Memorization.
     * @example
     * // Create one Memorization
     * const Memorization = await prisma.memorization.create({
     *   data: {
     *     // ... data to create a Memorization
     *   }
     * })
     * 
     */
    create<T extends MemorizationCreateArgs>(args: SelectSubset<T, MemorizationCreateArgs<ExtArgs>>): Prisma__MemorizationClient<$Result.GetResult<Prisma.$MemorizationPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Memorizations.
     * @param {MemorizationCreateManyArgs} args - Arguments to create many Memorizations.
     * @example
     * // Create many Memorizations
     * const memorization = await prisma.memorization.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends MemorizationCreateManyArgs>(args?: SelectSubset<T, MemorizationCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Memorizations and returns the data saved in the database.
     * @param {MemorizationCreateManyAndReturnArgs} args - Arguments to create many Memorizations.
     * @example
     * // Create many Memorizations
     * const memorization = await prisma.memorization.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Memorizations and only return the `id`
     * const memorizationWithIdOnly = await prisma.memorization.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends MemorizationCreateManyAndReturnArgs>(args?: SelectSubset<T, MemorizationCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MemorizationPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Memorization.
     * @param {MemorizationDeleteArgs} args - Arguments to delete one Memorization.
     * @example
     * // Delete one Memorization
     * const Memorization = await prisma.memorization.delete({
     *   where: {
     *     // ... filter to delete one Memorization
     *   }
     * })
     * 
     */
    delete<T extends MemorizationDeleteArgs>(args: SelectSubset<T, MemorizationDeleteArgs<ExtArgs>>): Prisma__MemorizationClient<$Result.GetResult<Prisma.$MemorizationPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Memorization.
     * @param {MemorizationUpdateArgs} args - Arguments to update one Memorization.
     * @example
     * // Update one Memorization
     * const memorization = await prisma.memorization.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends MemorizationUpdateArgs>(args: SelectSubset<T, MemorizationUpdateArgs<ExtArgs>>): Prisma__MemorizationClient<$Result.GetResult<Prisma.$MemorizationPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Memorizations.
     * @param {MemorizationDeleteManyArgs} args - Arguments to filter Memorizations to delete.
     * @example
     * // Delete a few Memorizations
     * const { count } = await prisma.memorization.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends MemorizationDeleteManyArgs>(args?: SelectSubset<T, MemorizationDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Memorizations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MemorizationUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Memorizations
     * const memorization = await prisma.memorization.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends MemorizationUpdateManyArgs>(args: SelectSubset<T, MemorizationUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Memorization.
     * @param {MemorizationUpsertArgs} args - Arguments to update or create a Memorization.
     * @example
     * // Update or create a Memorization
     * const memorization = await prisma.memorization.upsert({
     *   create: {
     *     // ... data to create a Memorization
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Memorization we want to update
     *   }
     * })
     */
    upsert<T extends MemorizationUpsertArgs>(args: SelectSubset<T, MemorizationUpsertArgs<ExtArgs>>): Prisma__MemorizationClient<$Result.GetResult<Prisma.$MemorizationPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Memorizations.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MemorizationCountArgs} args - Arguments to filter Memorizations to count.
     * @example
     * // Count the number of Memorizations
     * const count = await prisma.memorization.count({
     *   where: {
     *     // ... the filter for the Memorizations we want to count
     *   }
     * })
    **/
    count<T extends MemorizationCountArgs>(
      args?: Subset<T, MemorizationCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MemorizationCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Memorization.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MemorizationAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends MemorizationAggregateArgs>(args: Subset<T, MemorizationAggregateArgs>): Prisma.PrismaPromise<GetMemorizationAggregateType<T>>

    /**
     * Group by Memorization.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MemorizationGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends MemorizationGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MemorizationGroupByArgs['orderBy'] }
        : { orderBy?: MemorizationGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, MemorizationGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMemorizationGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Memorization model
   */
  readonly fields: MemorizationFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Memorization.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MemorizationClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    student<T extends StudentDefaultArgs<ExtArgs> = {}>(args?: Subset<T, StudentDefaultArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Memorization model
   */ 
  interface MemorizationFieldRefs {
    readonly id: FieldRef<"Memorization", 'Int'>
    readonly date: FieldRef<"Memorization", 'DateTime'>
    readonly surah: FieldRef<"Memorization", 'String'>
    readonly toSurah: FieldRef<"Memorization", 'String'>
    readonly fromAyah: FieldRef<"Memorization", 'Int'>
    readonly toAyah: FieldRef<"Memorization", 'Int'>
    readonly hizb: FieldRef<"Memorization", 'String'>
    readonly toHizb: FieldRef<"Memorization", 'String'>
    readonly pages: FieldRef<"Memorization", 'Int'>
    readonly isCompleted: FieldRef<"Memorization", 'Boolean'>
    readonly startDate: FieldRef<"Memorization", 'DateTime'>
    readonly endDate: FieldRef<"Memorization", 'DateTime'>
    readonly evaluation: FieldRef<"Memorization", 'String'>
    readonly notes: FieldRef<"Memorization", 'String'>
    readonly studentId: FieldRef<"Memorization", 'Int'>
    readonly createdAt: FieldRef<"Memorization", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Memorization findUnique
   */
  export type MemorizationFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Memorization
     */
    select?: MemorizationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MemorizationInclude<ExtArgs> | null
    /**
     * Filter, which Memorization to fetch.
     */
    where: MemorizationWhereUniqueInput
  }

  /**
   * Memorization findUniqueOrThrow
   */
  export type MemorizationFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Memorization
     */
    select?: MemorizationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MemorizationInclude<ExtArgs> | null
    /**
     * Filter, which Memorization to fetch.
     */
    where: MemorizationWhereUniqueInput
  }

  /**
   * Memorization findFirst
   */
  export type MemorizationFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Memorization
     */
    select?: MemorizationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MemorizationInclude<ExtArgs> | null
    /**
     * Filter, which Memorization to fetch.
     */
    where?: MemorizationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Memorizations to fetch.
     */
    orderBy?: MemorizationOrderByWithRelationInput | MemorizationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Memorizations.
     */
    cursor?: MemorizationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Memorizations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Memorizations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Memorizations.
     */
    distinct?: MemorizationScalarFieldEnum | MemorizationScalarFieldEnum[]
  }

  /**
   * Memorization findFirstOrThrow
   */
  export type MemorizationFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Memorization
     */
    select?: MemorizationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MemorizationInclude<ExtArgs> | null
    /**
     * Filter, which Memorization to fetch.
     */
    where?: MemorizationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Memorizations to fetch.
     */
    orderBy?: MemorizationOrderByWithRelationInput | MemorizationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Memorizations.
     */
    cursor?: MemorizationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Memorizations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Memorizations.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Memorizations.
     */
    distinct?: MemorizationScalarFieldEnum | MemorizationScalarFieldEnum[]
  }

  /**
   * Memorization findMany
   */
  export type MemorizationFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Memorization
     */
    select?: MemorizationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MemorizationInclude<ExtArgs> | null
    /**
     * Filter, which Memorizations to fetch.
     */
    where?: MemorizationWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Memorizations to fetch.
     */
    orderBy?: MemorizationOrderByWithRelationInput | MemorizationOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Memorizations.
     */
    cursor?: MemorizationWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Memorizations from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Memorizations.
     */
    skip?: number
    distinct?: MemorizationScalarFieldEnum | MemorizationScalarFieldEnum[]
  }

  /**
   * Memorization create
   */
  export type MemorizationCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Memorization
     */
    select?: MemorizationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MemorizationInclude<ExtArgs> | null
    /**
     * The data needed to create a Memorization.
     */
    data: XOR<MemorizationCreateInput, MemorizationUncheckedCreateInput>
  }

  /**
   * Memorization createMany
   */
  export type MemorizationCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Memorizations.
     */
    data: MemorizationCreateManyInput | MemorizationCreateManyInput[]
  }

  /**
   * Memorization createManyAndReturn
   */
  export type MemorizationCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Memorization
     */
    select?: MemorizationSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Memorizations.
     */
    data: MemorizationCreateManyInput | MemorizationCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MemorizationIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Memorization update
   */
  export type MemorizationUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Memorization
     */
    select?: MemorizationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MemorizationInclude<ExtArgs> | null
    /**
     * The data needed to update a Memorization.
     */
    data: XOR<MemorizationUpdateInput, MemorizationUncheckedUpdateInput>
    /**
     * Choose, which Memorization to update.
     */
    where: MemorizationWhereUniqueInput
  }

  /**
   * Memorization updateMany
   */
  export type MemorizationUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Memorizations.
     */
    data: XOR<MemorizationUpdateManyMutationInput, MemorizationUncheckedUpdateManyInput>
    /**
     * Filter which Memorizations to update
     */
    where?: MemorizationWhereInput
  }

  /**
   * Memorization upsert
   */
  export type MemorizationUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Memorization
     */
    select?: MemorizationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MemorizationInclude<ExtArgs> | null
    /**
     * The filter to search for the Memorization to update in case it exists.
     */
    where: MemorizationWhereUniqueInput
    /**
     * In case the Memorization found by the `where` argument doesn't exist, create a new Memorization with this data.
     */
    create: XOR<MemorizationCreateInput, MemorizationUncheckedCreateInput>
    /**
     * In case the Memorization was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MemorizationUpdateInput, MemorizationUncheckedUpdateInput>
  }

  /**
   * Memorization delete
   */
  export type MemorizationDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Memorization
     */
    select?: MemorizationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MemorizationInclude<ExtArgs> | null
    /**
     * Filter which Memorization to delete.
     */
    where: MemorizationWhereUniqueInput
  }

  /**
   * Memorization deleteMany
   */
  export type MemorizationDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Memorizations to delete
     */
    where?: MemorizationWhereInput
  }

  /**
   * Memorization without action
   */
  export type MemorizationDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Memorization
     */
    select?: MemorizationSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MemorizationInclude<ExtArgs> | null
  }


  /**
   * Model Certificate
   */

  export type AggregateCertificate = {
    _count: CertificateCountAggregateOutputType | null
    _avg: CertificateAvgAggregateOutputType | null
    _sum: CertificateSumAggregateOutputType | null
    _min: CertificateMinAggregateOutputType | null
    _max: CertificateMaxAggregateOutputType | null
  }

  export type CertificateAvgAggregateOutputType = {
    id: number | null
    hizbNumber: number | null
    studentId: number | null
  }

  export type CertificateSumAggregateOutputType = {
    id: number | null
    hizbNumber: number | null
    studentId: number | null
  }

  export type CertificateMinAggregateOutputType = {
    id: number | null
    title: string | null
    description: string | null
    issuedAt: Date | null
    hizbNumber: number | null
    isFullQuran: boolean | null
    showDescription: boolean | null
    showHizb: boolean | null
    showType: boolean | null
    studentId: number | null
  }

  export type CertificateMaxAggregateOutputType = {
    id: number | null
    title: string | null
    description: string | null
    issuedAt: Date | null
    hizbNumber: number | null
    isFullQuran: boolean | null
    showDescription: boolean | null
    showHizb: boolean | null
    showType: boolean | null
    studentId: number | null
  }

  export type CertificateCountAggregateOutputType = {
    id: number
    title: number
    description: number
    issuedAt: number
    hizbNumber: number
    isFullQuran: number
    showDescription: number
    showHizb: number
    showType: number
    studentId: number
    _all: number
  }


  export type CertificateAvgAggregateInputType = {
    id?: true
    hizbNumber?: true
    studentId?: true
  }

  export type CertificateSumAggregateInputType = {
    id?: true
    hizbNumber?: true
    studentId?: true
  }

  export type CertificateMinAggregateInputType = {
    id?: true
    title?: true
    description?: true
    issuedAt?: true
    hizbNumber?: true
    isFullQuran?: true
    showDescription?: true
    showHizb?: true
    showType?: true
    studentId?: true
  }

  export type CertificateMaxAggregateInputType = {
    id?: true
    title?: true
    description?: true
    issuedAt?: true
    hizbNumber?: true
    isFullQuran?: true
    showDescription?: true
    showHizb?: true
    showType?: true
    studentId?: true
  }

  export type CertificateCountAggregateInputType = {
    id?: true
    title?: true
    description?: true
    issuedAt?: true
    hizbNumber?: true
    isFullQuran?: true
    showDescription?: true
    showHizb?: true
    showType?: true
    studentId?: true
    _all?: true
  }

  export type CertificateAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Certificate to aggregate.
     */
    where?: CertificateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Certificates to fetch.
     */
    orderBy?: CertificateOrderByWithRelationInput | CertificateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CertificateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Certificates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Certificates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Certificates
    **/
    _count?: true | CertificateCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CertificateAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CertificateSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CertificateMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CertificateMaxAggregateInputType
  }

  export type GetCertificateAggregateType<T extends CertificateAggregateArgs> = {
        [P in keyof T & keyof AggregateCertificate]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCertificate[P]>
      : GetScalarType<T[P], AggregateCertificate[P]>
  }




  export type CertificateGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CertificateWhereInput
    orderBy?: CertificateOrderByWithAggregationInput | CertificateOrderByWithAggregationInput[]
    by: CertificateScalarFieldEnum[] | CertificateScalarFieldEnum
    having?: CertificateScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CertificateCountAggregateInputType | true
    _avg?: CertificateAvgAggregateInputType
    _sum?: CertificateSumAggregateInputType
    _min?: CertificateMinAggregateInputType
    _max?: CertificateMaxAggregateInputType
  }

  export type CertificateGroupByOutputType = {
    id: number
    title: string
    description: string | null
    issuedAt: Date
    hizbNumber: number | null
    isFullQuran: boolean
    showDescription: boolean
    showHizb: boolean
    showType: boolean
    studentId: number
    _count: CertificateCountAggregateOutputType | null
    _avg: CertificateAvgAggregateOutputType | null
    _sum: CertificateSumAggregateOutputType | null
    _min: CertificateMinAggregateOutputType | null
    _max: CertificateMaxAggregateOutputType | null
  }

  type GetCertificateGroupByPayload<T extends CertificateGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CertificateGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CertificateGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CertificateGroupByOutputType[P]>
            : GetScalarType<T[P], CertificateGroupByOutputType[P]>
        }
      >
    >


  export type CertificateSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    description?: boolean
    issuedAt?: boolean
    hizbNumber?: boolean
    isFullQuran?: boolean
    showDescription?: boolean
    showHizb?: boolean
    showType?: boolean
    studentId?: boolean
    student?: boolean | StudentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["certificate"]>

  export type CertificateSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    description?: boolean
    issuedAt?: boolean
    hizbNumber?: boolean
    isFullQuran?: boolean
    showDescription?: boolean
    showHizb?: boolean
    showType?: boolean
    studentId?: boolean
    student?: boolean | StudentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["certificate"]>

  export type CertificateSelectScalar = {
    id?: boolean
    title?: boolean
    description?: boolean
    issuedAt?: boolean
    hizbNumber?: boolean
    isFullQuran?: boolean
    showDescription?: boolean
    showHizb?: boolean
    showType?: boolean
    studentId?: boolean
  }

  export type CertificateInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    student?: boolean | StudentDefaultArgs<ExtArgs>
  }
  export type CertificateIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    student?: boolean | StudentDefaultArgs<ExtArgs>
  }

  export type $CertificatePayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Certificate"
    objects: {
      student: Prisma.$StudentPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      title: string
      description: string | null
      issuedAt: Date
      hizbNumber: number | null
      isFullQuran: boolean
      showDescription: boolean
      showHizb: boolean
      showType: boolean
      studentId: number
    }, ExtArgs["result"]["certificate"]>
    composites: {}
  }

  type CertificateGetPayload<S extends boolean | null | undefined | CertificateDefaultArgs> = $Result.GetResult<Prisma.$CertificatePayload, S>

  type CertificateCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<CertificateFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: CertificateCountAggregateInputType | true
    }

  export interface CertificateDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Certificate'], meta: { name: 'Certificate' } }
    /**
     * Find zero or one Certificate that matches the filter.
     * @param {CertificateFindUniqueArgs} args - Arguments to find a Certificate
     * @example
     * // Get one Certificate
     * const certificate = await prisma.certificate.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CertificateFindUniqueArgs>(args: SelectSubset<T, CertificateFindUniqueArgs<ExtArgs>>): Prisma__CertificateClient<$Result.GetResult<Prisma.$CertificatePayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Certificate that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {CertificateFindUniqueOrThrowArgs} args - Arguments to find a Certificate
     * @example
     * // Get one Certificate
     * const certificate = await prisma.certificate.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CertificateFindUniqueOrThrowArgs>(args: SelectSubset<T, CertificateFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CertificateClient<$Result.GetResult<Prisma.$CertificatePayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Certificate that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CertificateFindFirstArgs} args - Arguments to find a Certificate
     * @example
     * // Get one Certificate
     * const certificate = await prisma.certificate.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CertificateFindFirstArgs>(args?: SelectSubset<T, CertificateFindFirstArgs<ExtArgs>>): Prisma__CertificateClient<$Result.GetResult<Prisma.$CertificatePayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Certificate that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CertificateFindFirstOrThrowArgs} args - Arguments to find a Certificate
     * @example
     * // Get one Certificate
     * const certificate = await prisma.certificate.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CertificateFindFirstOrThrowArgs>(args?: SelectSubset<T, CertificateFindFirstOrThrowArgs<ExtArgs>>): Prisma__CertificateClient<$Result.GetResult<Prisma.$CertificatePayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Certificates that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CertificateFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Certificates
     * const certificates = await prisma.certificate.findMany()
     * 
     * // Get first 10 Certificates
     * const certificates = await prisma.certificate.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const certificateWithIdOnly = await prisma.certificate.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CertificateFindManyArgs>(args?: SelectSubset<T, CertificateFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CertificatePayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Certificate.
     * @param {CertificateCreateArgs} args - Arguments to create a Certificate.
     * @example
     * // Create one Certificate
     * const Certificate = await prisma.certificate.create({
     *   data: {
     *     // ... data to create a Certificate
     *   }
     * })
     * 
     */
    create<T extends CertificateCreateArgs>(args: SelectSubset<T, CertificateCreateArgs<ExtArgs>>): Prisma__CertificateClient<$Result.GetResult<Prisma.$CertificatePayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Certificates.
     * @param {CertificateCreateManyArgs} args - Arguments to create many Certificates.
     * @example
     * // Create many Certificates
     * const certificate = await prisma.certificate.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CertificateCreateManyArgs>(args?: SelectSubset<T, CertificateCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Certificates and returns the data saved in the database.
     * @param {CertificateCreateManyAndReturnArgs} args - Arguments to create many Certificates.
     * @example
     * // Create many Certificates
     * const certificate = await prisma.certificate.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Certificates and only return the `id`
     * const certificateWithIdOnly = await prisma.certificate.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CertificateCreateManyAndReturnArgs>(args?: SelectSubset<T, CertificateCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CertificatePayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Certificate.
     * @param {CertificateDeleteArgs} args - Arguments to delete one Certificate.
     * @example
     * // Delete one Certificate
     * const Certificate = await prisma.certificate.delete({
     *   where: {
     *     // ... filter to delete one Certificate
     *   }
     * })
     * 
     */
    delete<T extends CertificateDeleteArgs>(args: SelectSubset<T, CertificateDeleteArgs<ExtArgs>>): Prisma__CertificateClient<$Result.GetResult<Prisma.$CertificatePayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Certificate.
     * @param {CertificateUpdateArgs} args - Arguments to update one Certificate.
     * @example
     * // Update one Certificate
     * const certificate = await prisma.certificate.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CertificateUpdateArgs>(args: SelectSubset<T, CertificateUpdateArgs<ExtArgs>>): Prisma__CertificateClient<$Result.GetResult<Prisma.$CertificatePayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Certificates.
     * @param {CertificateDeleteManyArgs} args - Arguments to filter Certificates to delete.
     * @example
     * // Delete a few Certificates
     * const { count } = await prisma.certificate.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CertificateDeleteManyArgs>(args?: SelectSubset<T, CertificateDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Certificates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CertificateUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Certificates
     * const certificate = await prisma.certificate.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CertificateUpdateManyArgs>(args: SelectSubset<T, CertificateUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Certificate.
     * @param {CertificateUpsertArgs} args - Arguments to update or create a Certificate.
     * @example
     * // Update or create a Certificate
     * const certificate = await prisma.certificate.upsert({
     *   create: {
     *     // ... data to create a Certificate
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Certificate we want to update
     *   }
     * })
     */
    upsert<T extends CertificateUpsertArgs>(args: SelectSubset<T, CertificateUpsertArgs<ExtArgs>>): Prisma__CertificateClient<$Result.GetResult<Prisma.$CertificatePayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Certificates.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CertificateCountArgs} args - Arguments to filter Certificates to count.
     * @example
     * // Count the number of Certificates
     * const count = await prisma.certificate.count({
     *   where: {
     *     // ... the filter for the Certificates we want to count
     *   }
     * })
    **/
    count<T extends CertificateCountArgs>(
      args?: Subset<T, CertificateCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CertificateCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Certificate.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CertificateAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CertificateAggregateArgs>(args: Subset<T, CertificateAggregateArgs>): Prisma.PrismaPromise<GetCertificateAggregateType<T>>

    /**
     * Group by Certificate.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CertificateGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CertificateGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CertificateGroupByArgs['orderBy'] }
        : { orderBy?: CertificateGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CertificateGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCertificateGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Certificate model
   */
  readonly fields: CertificateFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Certificate.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CertificateClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    student<T extends StudentDefaultArgs<ExtArgs> = {}>(args?: Subset<T, StudentDefaultArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Certificate model
   */ 
  interface CertificateFieldRefs {
    readonly id: FieldRef<"Certificate", 'Int'>
    readonly title: FieldRef<"Certificate", 'String'>
    readonly description: FieldRef<"Certificate", 'String'>
    readonly issuedAt: FieldRef<"Certificate", 'DateTime'>
    readonly hizbNumber: FieldRef<"Certificate", 'Int'>
    readonly isFullQuran: FieldRef<"Certificate", 'Boolean'>
    readonly showDescription: FieldRef<"Certificate", 'Boolean'>
    readonly showHizb: FieldRef<"Certificate", 'Boolean'>
    readonly showType: FieldRef<"Certificate", 'Boolean'>
    readonly studentId: FieldRef<"Certificate", 'Int'>
  }
    

  // Custom InputTypes
  /**
   * Certificate findUnique
   */
  export type CertificateFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Certificate
     */
    select?: CertificateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CertificateInclude<ExtArgs> | null
    /**
     * Filter, which Certificate to fetch.
     */
    where: CertificateWhereUniqueInput
  }

  /**
   * Certificate findUniqueOrThrow
   */
  export type CertificateFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Certificate
     */
    select?: CertificateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CertificateInclude<ExtArgs> | null
    /**
     * Filter, which Certificate to fetch.
     */
    where: CertificateWhereUniqueInput
  }

  /**
   * Certificate findFirst
   */
  export type CertificateFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Certificate
     */
    select?: CertificateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CertificateInclude<ExtArgs> | null
    /**
     * Filter, which Certificate to fetch.
     */
    where?: CertificateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Certificates to fetch.
     */
    orderBy?: CertificateOrderByWithRelationInput | CertificateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Certificates.
     */
    cursor?: CertificateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Certificates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Certificates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Certificates.
     */
    distinct?: CertificateScalarFieldEnum | CertificateScalarFieldEnum[]
  }

  /**
   * Certificate findFirstOrThrow
   */
  export type CertificateFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Certificate
     */
    select?: CertificateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CertificateInclude<ExtArgs> | null
    /**
     * Filter, which Certificate to fetch.
     */
    where?: CertificateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Certificates to fetch.
     */
    orderBy?: CertificateOrderByWithRelationInput | CertificateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Certificates.
     */
    cursor?: CertificateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Certificates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Certificates.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Certificates.
     */
    distinct?: CertificateScalarFieldEnum | CertificateScalarFieldEnum[]
  }

  /**
   * Certificate findMany
   */
  export type CertificateFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Certificate
     */
    select?: CertificateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CertificateInclude<ExtArgs> | null
    /**
     * Filter, which Certificates to fetch.
     */
    where?: CertificateWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Certificates to fetch.
     */
    orderBy?: CertificateOrderByWithRelationInput | CertificateOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Certificates.
     */
    cursor?: CertificateWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Certificates from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Certificates.
     */
    skip?: number
    distinct?: CertificateScalarFieldEnum | CertificateScalarFieldEnum[]
  }

  /**
   * Certificate create
   */
  export type CertificateCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Certificate
     */
    select?: CertificateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CertificateInclude<ExtArgs> | null
    /**
     * The data needed to create a Certificate.
     */
    data: XOR<CertificateCreateInput, CertificateUncheckedCreateInput>
  }

  /**
   * Certificate createMany
   */
  export type CertificateCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Certificates.
     */
    data: CertificateCreateManyInput | CertificateCreateManyInput[]
  }

  /**
   * Certificate createManyAndReturn
   */
  export type CertificateCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Certificate
     */
    select?: CertificateSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Certificates.
     */
    data: CertificateCreateManyInput | CertificateCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CertificateIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * Certificate update
   */
  export type CertificateUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Certificate
     */
    select?: CertificateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CertificateInclude<ExtArgs> | null
    /**
     * The data needed to update a Certificate.
     */
    data: XOR<CertificateUpdateInput, CertificateUncheckedUpdateInput>
    /**
     * Choose, which Certificate to update.
     */
    where: CertificateWhereUniqueInput
  }

  /**
   * Certificate updateMany
   */
  export type CertificateUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Certificates.
     */
    data: XOR<CertificateUpdateManyMutationInput, CertificateUncheckedUpdateManyInput>
    /**
     * Filter which Certificates to update
     */
    where?: CertificateWhereInput
  }

  /**
   * Certificate upsert
   */
  export type CertificateUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Certificate
     */
    select?: CertificateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CertificateInclude<ExtArgs> | null
    /**
     * The filter to search for the Certificate to update in case it exists.
     */
    where: CertificateWhereUniqueInput
    /**
     * In case the Certificate found by the `where` argument doesn't exist, create a new Certificate with this data.
     */
    create: XOR<CertificateCreateInput, CertificateUncheckedCreateInput>
    /**
     * In case the Certificate was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CertificateUpdateInput, CertificateUncheckedUpdateInput>
  }

  /**
   * Certificate delete
   */
  export type CertificateDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Certificate
     */
    select?: CertificateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CertificateInclude<ExtArgs> | null
    /**
     * Filter which Certificate to delete.
     */
    where: CertificateWhereUniqueInput
  }

  /**
   * Certificate deleteMany
   */
  export type CertificateDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Certificates to delete
     */
    where?: CertificateWhereInput
  }

  /**
   * Certificate without action
   */
  export type CertificateDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Certificate
     */
    select?: CertificateSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: CertificateInclude<ExtArgs> | null
  }


  /**
   * Model LibraryItem
   */

  export type AggregateLibraryItem = {
    _count: LibraryItemCountAggregateOutputType | null
    _avg: LibraryItemAvgAggregateOutputType | null
    _sum: LibraryItemSumAggregateOutputType | null
    _min: LibraryItemMinAggregateOutputType | null
    _max: LibraryItemMaxAggregateOutputType | null
  }

  export type LibraryItemAvgAggregateOutputType = {
    id: number | null
  }

  export type LibraryItemSumAggregateOutputType = {
    id: number | null
  }

  export type LibraryItemMinAggregateOutputType = {
    id: number | null
    title: string | null
    type: string | null
    category: string | null
    filePath: string | null
    createdAt: Date | null
  }

  export type LibraryItemMaxAggregateOutputType = {
    id: number | null
    title: string | null
    type: string | null
    category: string | null
    filePath: string | null
    createdAt: Date | null
  }

  export type LibraryItemCountAggregateOutputType = {
    id: number
    title: number
    type: number
    category: number
    filePath: number
    createdAt: number
    _all: number
  }


  export type LibraryItemAvgAggregateInputType = {
    id?: true
  }

  export type LibraryItemSumAggregateInputType = {
    id?: true
  }

  export type LibraryItemMinAggregateInputType = {
    id?: true
    title?: true
    type?: true
    category?: true
    filePath?: true
    createdAt?: true
  }

  export type LibraryItemMaxAggregateInputType = {
    id?: true
    title?: true
    type?: true
    category?: true
    filePath?: true
    createdAt?: true
  }

  export type LibraryItemCountAggregateInputType = {
    id?: true
    title?: true
    type?: true
    category?: true
    filePath?: true
    createdAt?: true
    _all?: true
  }

  export type LibraryItemAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LibraryItem to aggregate.
     */
    where?: LibraryItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LibraryItems to fetch.
     */
    orderBy?: LibraryItemOrderByWithRelationInput | LibraryItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: LibraryItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LibraryItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LibraryItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned LibraryItems
    **/
    _count?: true | LibraryItemCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: LibraryItemAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: LibraryItemSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: LibraryItemMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: LibraryItemMaxAggregateInputType
  }

  export type GetLibraryItemAggregateType<T extends LibraryItemAggregateArgs> = {
        [P in keyof T & keyof AggregateLibraryItem]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateLibraryItem[P]>
      : GetScalarType<T[P], AggregateLibraryItem[P]>
  }




  export type LibraryItemGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: LibraryItemWhereInput
    orderBy?: LibraryItemOrderByWithAggregationInput | LibraryItemOrderByWithAggregationInput[]
    by: LibraryItemScalarFieldEnum[] | LibraryItemScalarFieldEnum
    having?: LibraryItemScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: LibraryItemCountAggregateInputType | true
    _avg?: LibraryItemAvgAggregateInputType
    _sum?: LibraryItemSumAggregateInputType
    _min?: LibraryItemMinAggregateInputType
    _max?: LibraryItemMaxAggregateInputType
  }

  export type LibraryItemGroupByOutputType = {
    id: number
    title: string
    type: string
    category: string
    filePath: string
    createdAt: Date
    _count: LibraryItemCountAggregateOutputType | null
    _avg: LibraryItemAvgAggregateOutputType | null
    _sum: LibraryItemSumAggregateOutputType | null
    _min: LibraryItemMinAggregateOutputType | null
    _max: LibraryItemMaxAggregateOutputType | null
  }

  type GetLibraryItemGroupByPayload<T extends LibraryItemGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<LibraryItemGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof LibraryItemGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], LibraryItemGroupByOutputType[P]>
            : GetScalarType<T[P], LibraryItemGroupByOutputType[P]>
        }
      >
    >


  export type LibraryItemSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    type?: boolean
    category?: boolean
    filePath?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["libraryItem"]>

  export type LibraryItemSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    type?: boolean
    category?: boolean
    filePath?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["libraryItem"]>

  export type LibraryItemSelectScalar = {
    id?: boolean
    title?: boolean
    type?: boolean
    category?: boolean
    filePath?: boolean
    createdAt?: boolean
  }


  export type $LibraryItemPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "LibraryItem"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      title: string
      type: string
      category: string
      filePath: string
      createdAt: Date
    }, ExtArgs["result"]["libraryItem"]>
    composites: {}
  }

  type LibraryItemGetPayload<S extends boolean | null | undefined | LibraryItemDefaultArgs> = $Result.GetResult<Prisma.$LibraryItemPayload, S>

  type LibraryItemCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<LibraryItemFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: LibraryItemCountAggregateInputType | true
    }

  export interface LibraryItemDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['LibraryItem'], meta: { name: 'LibraryItem' } }
    /**
     * Find zero or one LibraryItem that matches the filter.
     * @param {LibraryItemFindUniqueArgs} args - Arguments to find a LibraryItem
     * @example
     * // Get one LibraryItem
     * const libraryItem = await prisma.libraryItem.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends LibraryItemFindUniqueArgs>(args: SelectSubset<T, LibraryItemFindUniqueArgs<ExtArgs>>): Prisma__LibraryItemClient<$Result.GetResult<Prisma.$LibraryItemPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one LibraryItem that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {LibraryItemFindUniqueOrThrowArgs} args - Arguments to find a LibraryItem
     * @example
     * // Get one LibraryItem
     * const libraryItem = await prisma.libraryItem.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends LibraryItemFindUniqueOrThrowArgs>(args: SelectSubset<T, LibraryItemFindUniqueOrThrowArgs<ExtArgs>>): Prisma__LibraryItemClient<$Result.GetResult<Prisma.$LibraryItemPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first LibraryItem that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LibraryItemFindFirstArgs} args - Arguments to find a LibraryItem
     * @example
     * // Get one LibraryItem
     * const libraryItem = await prisma.libraryItem.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends LibraryItemFindFirstArgs>(args?: SelectSubset<T, LibraryItemFindFirstArgs<ExtArgs>>): Prisma__LibraryItemClient<$Result.GetResult<Prisma.$LibraryItemPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first LibraryItem that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LibraryItemFindFirstOrThrowArgs} args - Arguments to find a LibraryItem
     * @example
     * // Get one LibraryItem
     * const libraryItem = await prisma.libraryItem.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends LibraryItemFindFirstOrThrowArgs>(args?: SelectSubset<T, LibraryItemFindFirstOrThrowArgs<ExtArgs>>): Prisma__LibraryItemClient<$Result.GetResult<Prisma.$LibraryItemPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more LibraryItems that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LibraryItemFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all LibraryItems
     * const libraryItems = await prisma.libraryItem.findMany()
     * 
     * // Get first 10 LibraryItems
     * const libraryItems = await prisma.libraryItem.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const libraryItemWithIdOnly = await prisma.libraryItem.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends LibraryItemFindManyArgs>(args?: SelectSubset<T, LibraryItemFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LibraryItemPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a LibraryItem.
     * @param {LibraryItemCreateArgs} args - Arguments to create a LibraryItem.
     * @example
     * // Create one LibraryItem
     * const LibraryItem = await prisma.libraryItem.create({
     *   data: {
     *     // ... data to create a LibraryItem
     *   }
     * })
     * 
     */
    create<T extends LibraryItemCreateArgs>(args: SelectSubset<T, LibraryItemCreateArgs<ExtArgs>>): Prisma__LibraryItemClient<$Result.GetResult<Prisma.$LibraryItemPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many LibraryItems.
     * @param {LibraryItemCreateManyArgs} args - Arguments to create many LibraryItems.
     * @example
     * // Create many LibraryItems
     * const libraryItem = await prisma.libraryItem.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends LibraryItemCreateManyArgs>(args?: SelectSubset<T, LibraryItemCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many LibraryItems and returns the data saved in the database.
     * @param {LibraryItemCreateManyAndReturnArgs} args - Arguments to create many LibraryItems.
     * @example
     * // Create many LibraryItems
     * const libraryItem = await prisma.libraryItem.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many LibraryItems and only return the `id`
     * const libraryItemWithIdOnly = await prisma.libraryItem.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends LibraryItemCreateManyAndReturnArgs>(args?: SelectSubset<T, LibraryItemCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$LibraryItemPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a LibraryItem.
     * @param {LibraryItemDeleteArgs} args - Arguments to delete one LibraryItem.
     * @example
     * // Delete one LibraryItem
     * const LibraryItem = await prisma.libraryItem.delete({
     *   where: {
     *     // ... filter to delete one LibraryItem
     *   }
     * })
     * 
     */
    delete<T extends LibraryItemDeleteArgs>(args: SelectSubset<T, LibraryItemDeleteArgs<ExtArgs>>): Prisma__LibraryItemClient<$Result.GetResult<Prisma.$LibraryItemPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one LibraryItem.
     * @param {LibraryItemUpdateArgs} args - Arguments to update one LibraryItem.
     * @example
     * // Update one LibraryItem
     * const libraryItem = await prisma.libraryItem.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends LibraryItemUpdateArgs>(args: SelectSubset<T, LibraryItemUpdateArgs<ExtArgs>>): Prisma__LibraryItemClient<$Result.GetResult<Prisma.$LibraryItemPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more LibraryItems.
     * @param {LibraryItemDeleteManyArgs} args - Arguments to filter LibraryItems to delete.
     * @example
     * // Delete a few LibraryItems
     * const { count } = await prisma.libraryItem.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends LibraryItemDeleteManyArgs>(args?: SelectSubset<T, LibraryItemDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more LibraryItems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LibraryItemUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many LibraryItems
     * const libraryItem = await prisma.libraryItem.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends LibraryItemUpdateManyArgs>(args: SelectSubset<T, LibraryItemUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one LibraryItem.
     * @param {LibraryItemUpsertArgs} args - Arguments to update or create a LibraryItem.
     * @example
     * // Update or create a LibraryItem
     * const libraryItem = await prisma.libraryItem.upsert({
     *   create: {
     *     // ... data to create a LibraryItem
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the LibraryItem we want to update
     *   }
     * })
     */
    upsert<T extends LibraryItemUpsertArgs>(args: SelectSubset<T, LibraryItemUpsertArgs<ExtArgs>>): Prisma__LibraryItemClient<$Result.GetResult<Prisma.$LibraryItemPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of LibraryItems.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LibraryItemCountArgs} args - Arguments to filter LibraryItems to count.
     * @example
     * // Count the number of LibraryItems
     * const count = await prisma.libraryItem.count({
     *   where: {
     *     // ... the filter for the LibraryItems we want to count
     *   }
     * })
    **/
    count<T extends LibraryItemCountArgs>(
      args?: Subset<T, LibraryItemCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], LibraryItemCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a LibraryItem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LibraryItemAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends LibraryItemAggregateArgs>(args: Subset<T, LibraryItemAggregateArgs>): Prisma.PrismaPromise<GetLibraryItemAggregateType<T>>

    /**
     * Group by LibraryItem.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {LibraryItemGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends LibraryItemGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: LibraryItemGroupByArgs['orderBy'] }
        : { orderBy?: LibraryItemGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, LibraryItemGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetLibraryItemGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the LibraryItem model
   */
  readonly fields: LibraryItemFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for LibraryItem.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__LibraryItemClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the LibraryItem model
   */ 
  interface LibraryItemFieldRefs {
    readonly id: FieldRef<"LibraryItem", 'Int'>
    readonly title: FieldRef<"LibraryItem", 'String'>
    readonly type: FieldRef<"LibraryItem", 'String'>
    readonly category: FieldRef<"LibraryItem", 'String'>
    readonly filePath: FieldRef<"LibraryItem", 'String'>
    readonly createdAt: FieldRef<"LibraryItem", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * LibraryItem findUnique
   */
  export type LibraryItemFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LibraryItem
     */
    select?: LibraryItemSelect<ExtArgs> | null
    /**
     * Filter, which LibraryItem to fetch.
     */
    where: LibraryItemWhereUniqueInput
  }

  /**
   * LibraryItem findUniqueOrThrow
   */
  export type LibraryItemFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LibraryItem
     */
    select?: LibraryItemSelect<ExtArgs> | null
    /**
     * Filter, which LibraryItem to fetch.
     */
    where: LibraryItemWhereUniqueInput
  }

  /**
   * LibraryItem findFirst
   */
  export type LibraryItemFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LibraryItem
     */
    select?: LibraryItemSelect<ExtArgs> | null
    /**
     * Filter, which LibraryItem to fetch.
     */
    where?: LibraryItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LibraryItems to fetch.
     */
    orderBy?: LibraryItemOrderByWithRelationInput | LibraryItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LibraryItems.
     */
    cursor?: LibraryItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LibraryItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LibraryItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LibraryItems.
     */
    distinct?: LibraryItemScalarFieldEnum | LibraryItemScalarFieldEnum[]
  }

  /**
   * LibraryItem findFirstOrThrow
   */
  export type LibraryItemFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LibraryItem
     */
    select?: LibraryItemSelect<ExtArgs> | null
    /**
     * Filter, which LibraryItem to fetch.
     */
    where?: LibraryItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LibraryItems to fetch.
     */
    orderBy?: LibraryItemOrderByWithRelationInput | LibraryItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for LibraryItems.
     */
    cursor?: LibraryItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LibraryItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LibraryItems.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of LibraryItems.
     */
    distinct?: LibraryItemScalarFieldEnum | LibraryItemScalarFieldEnum[]
  }

  /**
   * LibraryItem findMany
   */
  export type LibraryItemFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LibraryItem
     */
    select?: LibraryItemSelect<ExtArgs> | null
    /**
     * Filter, which LibraryItems to fetch.
     */
    where?: LibraryItemWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of LibraryItems to fetch.
     */
    orderBy?: LibraryItemOrderByWithRelationInput | LibraryItemOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing LibraryItems.
     */
    cursor?: LibraryItemWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` LibraryItems from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` LibraryItems.
     */
    skip?: number
    distinct?: LibraryItemScalarFieldEnum | LibraryItemScalarFieldEnum[]
  }

  /**
   * LibraryItem create
   */
  export type LibraryItemCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LibraryItem
     */
    select?: LibraryItemSelect<ExtArgs> | null
    /**
     * The data needed to create a LibraryItem.
     */
    data: XOR<LibraryItemCreateInput, LibraryItemUncheckedCreateInput>
  }

  /**
   * LibraryItem createMany
   */
  export type LibraryItemCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many LibraryItems.
     */
    data: LibraryItemCreateManyInput | LibraryItemCreateManyInput[]
  }

  /**
   * LibraryItem createManyAndReturn
   */
  export type LibraryItemCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LibraryItem
     */
    select?: LibraryItemSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many LibraryItems.
     */
    data: LibraryItemCreateManyInput | LibraryItemCreateManyInput[]
  }

  /**
   * LibraryItem update
   */
  export type LibraryItemUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LibraryItem
     */
    select?: LibraryItemSelect<ExtArgs> | null
    /**
     * The data needed to update a LibraryItem.
     */
    data: XOR<LibraryItemUpdateInput, LibraryItemUncheckedUpdateInput>
    /**
     * Choose, which LibraryItem to update.
     */
    where: LibraryItemWhereUniqueInput
  }

  /**
   * LibraryItem updateMany
   */
  export type LibraryItemUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update LibraryItems.
     */
    data: XOR<LibraryItemUpdateManyMutationInput, LibraryItemUncheckedUpdateManyInput>
    /**
     * Filter which LibraryItems to update
     */
    where?: LibraryItemWhereInput
  }

  /**
   * LibraryItem upsert
   */
  export type LibraryItemUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LibraryItem
     */
    select?: LibraryItemSelect<ExtArgs> | null
    /**
     * The filter to search for the LibraryItem to update in case it exists.
     */
    where: LibraryItemWhereUniqueInput
    /**
     * In case the LibraryItem found by the `where` argument doesn't exist, create a new LibraryItem with this data.
     */
    create: XOR<LibraryItemCreateInput, LibraryItemUncheckedCreateInput>
    /**
     * In case the LibraryItem was found with the provided `where` argument, update it with this data.
     */
    update: XOR<LibraryItemUpdateInput, LibraryItemUncheckedUpdateInput>
  }

  /**
   * LibraryItem delete
   */
  export type LibraryItemDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LibraryItem
     */
    select?: LibraryItemSelect<ExtArgs> | null
    /**
     * Filter which LibraryItem to delete.
     */
    where: LibraryItemWhereUniqueInput
  }

  /**
   * LibraryItem deleteMany
   */
  export type LibraryItemDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which LibraryItems to delete
     */
    where?: LibraryItemWhereInput
  }

  /**
   * LibraryItem without action
   */
  export type LibraryItemDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the LibraryItem
     */
    select?: LibraryItemSelect<ExtArgs> | null
  }


  /**
   * Model SchoolSettings
   */

  export type AggregateSchoolSettings = {
    _count: SchoolSettingsCountAggregateOutputType | null
    _avg: SchoolSettingsAvgAggregateOutputType | null
    _sum: SchoolSettingsSumAggregateOutputType | null
    _min: SchoolSettingsMinAggregateOutputType | null
    _max: SchoolSettingsMaxAggregateOutputType | null
  }

  export type SchoolSettingsAvgAggregateOutputType = {
    id: number | null
  }

  export type SchoolSettingsSumAggregateOutputType = {
    id: number | null
  }

  export type SchoolSettingsMinAggregateOutputType = {
    id: number | null
    schoolName: string | null
    schoolAddress: string | null
    schoolPhone: string | null
    schoolLogo: string | null
    evaluationSystem: string | null
    certificateRules: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type SchoolSettingsMaxAggregateOutputType = {
    id: number | null
    schoolName: string | null
    schoolAddress: string | null
    schoolPhone: string | null
    schoolLogo: string | null
    evaluationSystem: string | null
    certificateRules: string | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type SchoolSettingsCountAggregateOutputType = {
    id: number
    schoolName: number
    schoolAddress: number
    schoolPhone: number
    schoolLogo: number
    evaluationSystem: number
    certificateRules: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type SchoolSettingsAvgAggregateInputType = {
    id?: true
  }

  export type SchoolSettingsSumAggregateInputType = {
    id?: true
  }

  export type SchoolSettingsMinAggregateInputType = {
    id?: true
    schoolName?: true
    schoolAddress?: true
    schoolPhone?: true
    schoolLogo?: true
    evaluationSystem?: true
    certificateRules?: true
    createdAt?: true
    updatedAt?: true
  }

  export type SchoolSettingsMaxAggregateInputType = {
    id?: true
    schoolName?: true
    schoolAddress?: true
    schoolPhone?: true
    schoolLogo?: true
    evaluationSystem?: true
    certificateRules?: true
    createdAt?: true
    updatedAt?: true
  }

  export type SchoolSettingsCountAggregateInputType = {
    id?: true
    schoolName?: true
    schoolAddress?: true
    schoolPhone?: true
    schoolLogo?: true
    evaluationSystem?: true
    certificateRules?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type SchoolSettingsAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SchoolSettings to aggregate.
     */
    where?: SchoolSettingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SchoolSettings to fetch.
     */
    orderBy?: SchoolSettingsOrderByWithRelationInput | SchoolSettingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: SchoolSettingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SchoolSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SchoolSettings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned SchoolSettings
    **/
    _count?: true | SchoolSettingsCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: SchoolSettingsAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: SchoolSettingsSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: SchoolSettingsMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: SchoolSettingsMaxAggregateInputType
  }

  export type GetSchoolSettingsAggregateType<T extends SchoolSettingsAggregateArgs> = {
        [P in keyof T & keyof AggregateSchoolSettings]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateSchoolSettings[P]>
      : GetScalarType<T[P], AggregateSchoolSettings[P]>
  }




  export type SchoolSettingsGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: SchoolSettingsWhereInput
    orderBy?: SchoolSettingsOrderByWithAggregationInput | SchoolSettingsOrderByWithAggregationInput[]
    by: SchoolSettingsScalarFieldEnum[] | SchoolSettingsScalarFieldEnum
    having?: SchoolSettingsScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: SchoolSettingsCountAggregateInputType | true
    _avg?: SchoolSettingsAvgAggregateInputType
    _sum?: SchoolSettingsSumAggregateInputType
    _min?: SchoolSettingsMinAggregateInputType
    _max?: SchoolSettingsMaxAggregateInputType
  }

  export type SchoolSettingsGroupByOutputType = {
    id: number
    schoolName: string
    schoolAddress: string | null
    schoolPhone: string | null
    schoolLogo: string | null
    evaluationSystem: string
    certificateRules: string | null
    createdAt: Date
    updatedAt: Date
    _count: SchoolSettingsCountAggregateOutputType | null
    _avg: SchoolSettingsAvgAggregateOutputType | null
    _sum: SchoolSettingsSumAggregateOutputType | null
    _min: SchoolSettingsMinAggregateOutputType | null
    _max: SchoolSettingsMaxAggregateOutputType | null
  }

  type GetSchoolSettingsGroupByPayload<T extends SchoolSettingsGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<SchoolSettingsGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof SchoolSettingsGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], SchoolSettingsGroupByOutputType[P]>
            : GetScalarType<T[P], SchoolSettingsGroupByOutputType[P]>
        }
      >
    >


  export type SchoolSettingsSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    schoolName?: boolean
    schoolAddress?: boolean
    schoolPhone?: boolean
    schoolLogo?: boolean
    evaluationSystem?: boolean
    certificateRules?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["schoolSettings"]>

  export type SchoolSettingsSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    schoolName?: boolean
    schoolAddress?: boolean
    schoolPhone?: boolean
    schoolLogo?: boolean
    evaluationSystem?: boolean
    certificateRules?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }, ExtArgs["result"]["schoolSettings"]>

  export type SchoolSettingsSelectScalar = {
    id?: boolean
    schoolName?: boolean
    schoolAddress?: boolean
    schoolPhone?: boolean
    schoolLogo?: boolean
    evaluationSystem?: boolean
    certificateRules?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }


  export type $SchoolSettingsPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "SchoolSettings"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      schoolName: string
      schoolAddress: string | null
      schoolPhone: string | null
      schoolLogo: string | null
      evaluationSystem: string
      certificateRules: string | null
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["schoolSettings"]>
    composites: {}
  }

  type SchoolSettingsGetPayload<S extends boolean | null | undefined | SchoolSettingsDefaultArgs> = $Result.GetResult<Prisma.$SchoolSettingsPayload, S>

  type SchoolSettingsCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<SchoolSettingsFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: SchoolSettingsCountAggregateInputType | true
    }

  export interface SchoolSettingsDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['SchoolSettings'], meta: { name: 'SchoolSettings' } }
    /**
     * Find zero or one SchoolSettings that matches the filter.
     * @param {SchoolSettingsFindUniqueArgs} args - Arguments to find a SchoolSettings
     * @example
     * // Get one SchoolSettings
     * const schoolSettings = await prisma.schoolSettings.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends SchoolSettingsFindUniqueArgs>(args: SelectSubset<T, SchoolSettingsFindUniqueArgs<ExtArgs>>): Prisma__SchoolSettingsClient<$Result.GetResult<Prisma.$SchoolSettingsPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one SchoolSettings that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {SchoolSettingsFindUniqueOrThrowArgs} args - Arguments to find a SchoolSettings
     * @example
     * // Get one SchoolSettings
     * const schoolSettings = await prisma.schoolSettings.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends SchoolSettingsFindUniqueOrThrowArgs>(args: SelectSubset<T, SchoolSettingsFindUniqueOrThrowArgs<ExtArgs>>): Prisma__SchoolSettingsClient<$Result.GetResult<Prisma.$SchoolSettingsPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first SchoolSettings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SchoolSettingsFindFirstArgs} args - Arguments to find a SchoolSettings
     * @example
     * // Get one SchoolSettings
     * const schoolSettings = await prisma.schoolSettings.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends SchoolSettingsFindFirstArgs>(args?: SelectSubset<T, SchoolSettingsFindFirstArgs<ExtArgs>>): Prisma__SchoolSettingsClient<$Result.GetResult<Prisma.$SchoolSettingsPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first SchoolSettings that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SchoolSettingsFindFirstOrThrowArgs} args - Arguments to find a SchoolSettings
     * @example
     * // Get one SchoolSettings
     * const schoolSettings = await prisma.schoolSettings.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends SchoolSettingsFindFirstOrThrowArgs>(args?: SelectSubset<T, SchoolSettingsFindFirstOrThrowArgs<ExtArgs>>): Prisma__SchoolSettingsClient<$Result.GetResult<Prisma.$SchoolSettingsPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more SchoolSettings that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SchoolSettingsFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all SchoolSettings
     * const schoolSettings = await prisma.schoolSettings.findMany()
     * 
     * // Get first 10 SchoolSettings
     * const schoolSettings = await prisma.schoolSettings.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const schoolSettingsWithIdOnly = await prisma.schoolSettings.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends SchoolSettingsFindManyArgs>(args?: SelectSubset<T, SchoolSettingsFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SchoolSettingsPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a SchoolSettings.
     * @param {SchoolSettingsCreateArgs} args - Arguments to create a SchoolSettings.
     * @example
     * // Create one SchoolSettings
     * const SchoolSettings = await prisma.schoolSettings.create({
     *   data: {
     *     // ... data to create a SchoolSettings
     *   }
     * })
     * 
     */
    create<T extends SchoolSettingsCreateArgs>(args: SelectSubset<T, SchoolSettingsCreateArgs<ExtArgs>>): Prisma__SchoolSettingsClient<$Result.GetResult<Prisma.$SchoolSettingsPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many SchoolSettings.
     * @param {SchoolSettingsCreateManyArgs} args - Arguments to create many SchoolSettings.
     * @example
     * // Create many SchoolSettings
     * const schoolSettings = await prisma.schoolSettings.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends SchoolSettingsCreateManyArgs>(args?: SelectSubset<T, SchoolSettingsCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many SchoolSettings and returns the data saved in the database.
     * @param {SchoolSettingsCreateManyAndReturnArgs} args - Arguments to create many SchoolSettings.
     * @example
     * // Create many SchoolSettings
     * const schoolSettings = await prisma.schoolSettings.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many SchoolSettings and only return the `id`
     * const schoolSettingsWithIdOnly = await prisma.schoolSettings.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends SchoolSettingsCreateManyAndReturnArgs>(args?: SelectSubset<T, SchoolSettingsCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$SchoolSettingsPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a SchoolSettings.
     * @param {SchoolSettingsDeleteArgs} args - Arguments to delete one SchoolSettings.
     * @example
     * // Delete one SchoolSettings
     * const SchoolSettings = await prisma.schoolSettings.delete({
     *   where: {
     *     // ... filter to delete one SchoolSettings
     *   }
     * })
     * 
     */
    delete<T extends SchoolSettingsDeleteArgs>(args: SelectSubset<T, SchoolSettingsDeleteArgs<ExtArgs>>): Prisma__SchoolSettingsClient<$Result.GetResult<Prisma.$SchoolSettingsPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one SchoolSettings.
     * @param {SchoolSettingsUpdateArgs} args - Arguments to update one SchoolSettings.
     * @example
     * // Update one SchoolSettings
     * const schoolSettings = await prisma.schoolSettings.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends SchoolSettingsUpdateArgs>(args: SelectSubset<T, SchoolSettingsUpdateArgs<ExtArgs>>): Prisma__SchoolSettingsClient<$Result.GetResult<Prisma.$SchoolSettingsPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more SchoolSettings.
     * @param {SchoolSettingsDeleteManyArgs} args - Arguments to filter SchoolSettings to delete.
     * @example
     * // Delete a few SchoolSettings
     * const { count } = await prisma.schoolSettings.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends SchoolSettingsDeleteManyArgs>(args?: SelectSubset<T, SchoolSettingsDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more SchoolSettings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SchoolSettingsUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many SchoolSettings
     * const schoolSettings = await prisma.schoolSettings.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends SchoolSettingsUpdateManyArgs>(args: SelectSubset<T, SchoolSettingsUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one SchoolSettings.
     * @param {SchoolSettingsUpsertArgs} args - Arguments to update or create a SchoolSettings.
     * @example
     * // Update or create a SchoolSettings
     * const schoolSettings = await prisma.schoolSettings.upsert({
     *   create: {
     *     // ... data to create a SchoolSettings
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the SchoolSettings we want to update
     *   }
     * })
     */
    upsert<T extends SchoolSettingsUpsertArgs>(args: SelectSubset<T, SchoolSettingsUpsertArgs<ExtArgs>>): Prisma__SchoolSettingsClient<$Result.GetResult<Prisma.$SchoolSettingsPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of SchoolSettings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SchoolSettingsCountArgs} args - Arguments to filter SchoolSettings to count.
     * @example
     * // Count the number of SchoolSettings
     * const count = await prisma.schoolSettings.count({
     *   where: {
     *     // ... the filter for the SchoolSettings we want to count
     *   }
     * })
    **/
    count<T extends SchoolSettingsCountArgs>(
      args?: Subset<T, SchoolSettingsCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], SchoolSettingsCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a SchoolSettings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SchoolSettingsAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends SchoolSettingsAggregateArgs>(args: Subset<T, SchoolSettingsAggregateArgs>): Prisma.PrismaPromise<GetSchoolSettingsAggregateType<T>>

    /**
     * Group by SchoolSettings.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {SchoolSettingsGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends SchoolSettingsGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: SchoolSettingsGroupByArgs['orderBy'] }
        : { orderBy?: SchoolSettingsGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, SchoolSettingsGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetSchoolSettingsGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the SchoolSettings model
   */
  readonly fields: SchoolSettingsFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for SchoolSettings.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__SchoolSettingsClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the SchoolSettings model
   */ 
  interface SchoolSettingsFieldRefs {
    readonly id: FieldRef<"SchoolSettings", 'Int'>
    readonly schoolName: FieldRef<"SchoolSettings", 'String'>
    readonly schoolAddress: FieldRef<"SchoolSettings", 'String'>
    readonly schoolPhone: FieldRef<"SchoolSettings", 'String'>
    readonly schoolLogo: FieldRef<"SchoolSettings", 'String'>
    readonly evaluationSystem: FieldRef<"SchoolSettings", 'String'>
    readonly certificateRules: FieldRef<"SchoolSettings", 'String'>
    readonly createdAt: FieldRef<"SchoolSettings", 'DateTime'>
    readonly updatedAt: FieldRef<"SchoolSettings", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * SchoolSettings findUnique
   */
  export type SchoolSettingsFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SchoolSettings
     */
    select?: SchoolSettingsSelect<ExtArgs> | null
    /**
     * Filter, which SchoolSettings to fetch.
     */
    where: SchoolSettingsWhereUniqueInput
  }

  /**
   * SchoolSettings findUniqueOrThrow
   */
  export type SchoolSettingsFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SchoolSettings
     */
    select?: SchoolSettingsSelect<ExtArgs> | null
    /**
     * Filter, which SchoolSettings to fetch.
     */
    where: SchoolSettingsWhereUniqueInput
  }

  /**
   * SchoolSettings findFirst
   */
  export type SchoolSettingsFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SchoolSettings
     */
    select?: SchoolSettingsSelect<ExtArgs> | null
    /**
     * Filter, which SchoolSettings to fetch.
     */
    where?: SchoolSettingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SchoolSettings to fetch.
     */
    orderBy?: SchoolSettingsOrderByWithRelationInput | SchoolSettingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SchoolSettings.
     */
    cursor?: SchoolSettingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SchoolSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SchoolSettings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SchoolSettings.
     */
    distinct?: SchoolSettingsScalarFieldEnum | SchoolSettingsScalarFieldEnum[]
  }

  /**
   * SchoolSettings findFirstOrThrow
   */
  export type SchoolSettingsFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SchoolSettings
     */
    select?: SchoolSettingsSelect<ExtArgs> | null
    /**
     * Filter, which SchoolSettings to fetch.
     */
    where?: SchoolSettingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SchoolSettings to fetch.
     */
    orderBy?: SchoolSettingsOrderByWithRelationInput | SchoolSettingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for SchoolSettings.
     */
    cursor?: SchoolSettingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SchoolSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SchoolSettings.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of SchoolSettings.
     */
    distinct?: SchoolSettingsScalarFieldEnum | SchoolSettingsScalarFieldEnum[]
  }

  /**
   * SchoolSettings findMany
   */
  export type SchoolSettingsFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SchoolSettings
     */
    select?: SchoolSettingsSelect<ExtArgs> | null
    /**
     * Filter, which SchoolSettings to fetch.
     */
    where?: SchoolSettingsWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of SchoolSettings to fetch.
     */
    orderBy?: SchoolSettingsOrderByWithRelationInput | SchoolSettingsOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing SchoolSettings.
     */
    cursor?: SchoolSettingsWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` SchoolSettings from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` SchoolSettings.
     */
    skip?: number
    distinct?: SchoolSettingsScalarFieldEnum | SchoolSettingsScalarFieldEnum[]
  }

  /**
   * SchoolSettings create
   */
  export type SchoolSettingsCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SchoolSettings
     */
    select?: SchoolSettingsSelect<ExtArgs> | null
    /**
     * The data needed to create a SchoolSettings.
     */
    data: XOR<SchoolSettingsCreateInput, SchoolSettingsUncheckedCreateInput>
  }

  /**
   * SchoolSettings createMany
   */
  export type SchoolSettingsCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many SchoolSettings.
     */
    data: SchoolSettingsCreateManyInput | SchoolSettingsCreateManyInput[]
  }

  /**
   * SchoolSettings createManyAndReturn
   */
  export type SchoolSettingsCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SchoolSettings
     */
    select?: SchoolSettingsSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many SchoolSettings.
     */
    data: SchoolSettingsCreateManyInput | SchoolSettingsCreateManyInput[]
  }

  /**
   * SchoolSettings update
   */
  export type SchoolSettingsUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SchoolSettings
     */
    select?: SchoolSettingsSelect<ExtArgs> | null
    /**
     * The data needed to update a SchoolSettings.
     */
    data: XOR<SchoolSettingsUpdateInput, SchoolSettingsUncheckedUpdateInput>
    /**
     * Choose, which SchoolSettings to update.
     */
    where: SchoolSettingsWhereUniqueInput
  }

  /**
   * SchoolSettings updateMany
   */
  export type SchoolSettingsUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update SchoolSettings.
     */
    data: XOR<SchoolSettingsUpdateManyMutationInput, SchoolSettingsUncheckedUpdateManyInput>
    /**
     * Filter which SchoolSettings to update
     */
    where?: SchoolSettingsWhereInput
  }

  /**
   * SchoolSettings upsert
   */
  export type SchoolSettingsUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SchoolSettings
     */
    select?: SchoolSettingsSelect<ExtArgs> | null
    /**
     * The filter to search for the SchoolSettings to update in case it exists.
     */
    where: SchoolSettingsWhereUniqueInput
    /**
     * In case the SchoolSettings found by the `where` argument doesn't exist, create a new SchoolSettings with this data.
     */
    create: XOR<SchoolSettingsCreateInput, SchoolSettingsUncheckedCreateInput>
    /**
     * In case the SchoolSettings was found with the provided `where` argument, update it with this data.
     */
    update: XOR<SchoolSettingsUpdateInput, SchoolSettingsUncheckedUpdateInput>
  }

  /**
   * SchoolSettings delete
   */
  export type SchoolSettingsDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SchoolSettings
     */
    select?: SchoolSettingsSelect<ExtArgs> | null
    /**
     * Filter which SchoolSettings to delete.
     */
    where: SchoolSettingsWhereUniqueInput
  }

  /**
   * SchoolSettings deleteMany
   */
  export type SchoolSettingsDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which SchoolSettings to delete
     */
    where?: SchoolSettingsWhereInput
  }

  /**
   * SchoolSettings without action
   */
  export type SchoolSettingsDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the SchoolSettings
     */
    select?: SchoolSettingsSelect<ExtArgs> | null
  }


  /**
   * Model Category
   */

  export type AggregateCategory = {
    _count: CategoryCountAggregateOutputType | null
    _avg: CategoryAvgAggregateOutputType | null
    _sum: CategorySumAggregateOutputType | null
    _min: CategoryMinAggregateOutputType | null
    _max: CategoryMaxAggregateOutputType | null
  }

  export type CategoryAvgAggregateOutputType = {
    id: number | null
  }

  export type CategorySumAggregateOutputType = {
    id: number | null
  }

  export type CategoryMinAggregateOutputType = {
    id: number | null
    name: string | null
    createdAt: Date | null
  }

  export type CategoryMaxAggregateOutputType = {
    id: number | null
    name: string | null
    createdAt: Date | null
  }

  export type CategoryCountAggregateOutputType = {
    id: number
    name: number
    createdAt: number
    _all: number
  }


  export type CategoryAvgAggregateInputType = {
    id?: true
  }

  export type CategorySumAggregateInputType = {
    id?: true
  }

  export type CategoryMinAggregateInputType = {
    id?: true
    name?: true
    createdAt?: true
  }

  export type CategoryMaxAggregateInputType = {
    id?: true
    name?: true
    createdAt?: true
  }

  export type CategoryCountAggregateInputType = {
    id?: true
    name?: true
    createdAt?: true
    _all?: true
  }

  export type CategoryAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Category to aggregate.
     */
    where?: CategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Categories to fetch.
     */
    orderBy?: CategoryOrderByWithRelationInput | CategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: CategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Categories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Categories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned Categories
    **/
    _count?: true | CategoryCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: CategoryAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: CategorySumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: CategoryMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: CategoryMaxAggregateInputType
  }

  export type GetCategoryAggregateType<T extends CategoryAggregateArgs> = {
        [P in keyof T & keyof AggregateCategory]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateCategory[P]>
      : GetScalarType<T[P], AggregateCategory[P]>
  }




  export type CategoryGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: CategoryWhereInput
    orderBy?: CategoryOrderByWithAggregationInput | CategoryOrderByWithAggregationInput[]
    by: CategoryScalarFieldEnum[] | CategoryScalarFieldEnum
    having?: CategoryScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: CategoryCountAggregateInputType | true
    _avg?: CategoryAvgAggregateInputType
    _sum?: CategorySumAggregateInputType
    _min?: CategoryMinAggregateInputType
    _max?: CategoryMaxAggregateInputType
  }

  export type CategoryGroupByOutputType = {
    id: number
    name: string
    createdAt: Date
    _count: CategoryCountAggregateOutputType | null
    _avg: CategoryAvgAggregateOutputType | null
    _sum: CategorySumAggregateOutputType | null
    _min: CategoryMinAggregateOutputType | null
    _max: CategoryMaxAggregateOutputType | null
  }

  type GetCategoryGroupByPayload<T extends CategoryGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<CategoryGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof CategoryGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], CategoryGroupByOutputType[P]>
            : GetScalarType<T[P], CategoryGroupByOutputType[P]>
        }
      >
    >


  export type CategorySelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["category"]>

  export type CategorySelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    name?: boolean
    createdAt?: boolean
  }, ExtArgs["result"]["category"]>

  export type CategorySelectScalar = {
    id?: boolean
    name?: boolean
    createdAt?: boolean
  }


  export type $CategoryPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "Category"
    objects: {}
    scalars: $Extensions.GetPayloadResult<{
      id: number
      name: string
      createdAt: Date
    }, ExtArgs["result"]["category"]>
    composites: {}
  }

  type CategoryGetPayload<S extends boolean | null | undefined | CategoryDefaultArgs> = $Result.GetResult<Prisma.$CategoryPayload, S>

  type CategoryCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<CategoryFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: CategoryCountAggregateInputType | true
    }

  export interface CategoryDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['Category'], meta: { name: 'Category' } }
    /**
     * Find zero or one Category that matches the filter.
     * @param {CategoryFindUniqueArgs} args - Arguments to find a Category
     * @example
     * // Get one Category
     * const category = await prisma.category.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends CategoryFindUniqueArgs>(args: SelectSubset<T, CategoryFindUniqueArgs<ExtArgs>>): Prisma__CategoryClient<$Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one Category that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {CategoryFindUniqueOrThrowArgs} args - Arguments to find a Category
     * @example
     * // Get one Category
     * const category = await prisma.category.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends CategoryFindUniqueOrThrowArgs>(args: SelectSubset<T, CategoryFindUniqueOrThrowArgs<ExtArgs>>): Prisma__CategoryClient<$Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first Category that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CategoryFindFirstArgs} args - Arguments to find a Category
     * @example
     * // Get one Category
     * const category = await prisma.category.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends CategoryFindFirstArgs>(args?: SelectSubset<T, CategoryFindFirstArgs<ExtArgs>>): Prisma__CategoryClient<$Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first Category that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CategoryFindFirstOrThrowArgs} args - Arguments to find a Category
     * @example
     * // Get one Category
     * const category = await prisma.category.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends CategoryFindFirstOrThrowArgs>(args?: SelectSubset<T, CategoryFindFirstOrThrowArgs<ExtArgs>>): Prisma__CategoryClient<$Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more Categories that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CategoryFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Categories
     * const categories = await prisma.category.findMany()
     * 
     * // Get first 10 Categories
     * const categories = await prisma.category.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const categoryWithIdOnly = await prisma.category.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends CategoryFindManyArgs>(args?: SelectSubset<T, CategoryFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a Category.
     * @param {CategoryCreateArgs} args - Arguments to create a Category.
     * @example
     * // Create one Category
     * const Category = await prisma.category.create({
     *   data: {
     *     // ... data to create a Category
     *   }
     * })
     * 
     */
    create<T extends CategoryCreateArgs>(args: SelectSubset<T, CategoryCreateArgs<ExtArgs>>): Prisma__CategoryClient<$Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many Categories.
     * @param {CategoryCreateManyArgs} args - Arguments to create many Categories.
     * @example
     * // Create many Categories
     * const category = await prisma.category.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends CategoryCreateManyArgs>(args?: SelectSubset<T, CategoryCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many Categories and returns the data saved in the database.
     * @param {CategoryCreateManyAndReturnArgs} args - Arguments to create many Categories.
     * @example
     * // Create many Categories
     * const category = await prisma.category.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many Categories and only return the `id`
     * const categoryWithIdOnly = await prisma.category.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends CategoryCreateManyAndReturnArgs>(args?: SelectSubset<T, CategoryCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a Category.
     * @param {CategoryDeleteArgs} args - Arguments to delete one Category.
     * @example
     * // Delete one Category
     * const Category = await prisma.category.delete({
     *   where: {
     *     // ... filter to delete one Category
     *   }
     * })
     * 
     */
    delete<T extends CategoryDeleteArgs>(args: SelectSubset<T, CategoryDeleteArgs<ExtArgs>>): Prisma__CategoryClient<$Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one Category.
     * @param {CategoryUpdateArgs} args - Arguments to update one Category.
     * @example
     * // Update one Category
     * const category = await prisma.category.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends CategoryUpdateArgs>(args: SelectSubset<T, CategoryUpdateArgs<ExtArgs>>): Prisma__CategoryClient<$Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more Categories.
     * @param {CategoryDeleteManyArgs} args - Arguments to filter Categories to delete.
     * @example
     * // Delete a few Categories
     * const { count } = await prisma.category.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends CategoryDeleteManyArgs>(args?: SelectSubset<T, CategoryDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more Categories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CategoryUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Categories
     * const category = await prisma.category.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends CategoryUpdateManyArgs>(args: SelectSubset<T, CategoryUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one Category.
     * @param {CategoryUpsertArgs} args - Arguments to update or create a Category.
     * @example
     * // Update or create a Category
     * const category = await prisma.category.upsert({
     *   create: {
     *     // ... data to create a Category
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Category we want to update
     *   }
     * })
     */
    upsert<T extends CategoryUpsertArgs>(args: SelectSubset<T, CategoryUpsertArgs<ExtArgs>>): Prisma__CategoryClient<$Result.GetResult<Prisma.$CategoryPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of Categories.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CategoryCountArgs} args - Arguments to filter Categories to count.
     * @example
     * // Count the number of Categories
     * const count = await prisma.category.count({
     *   where: {
     *     // ... the filter for the Categories we want to count
     *   }
     * })
    **/
    count<T extends CategoryCountArgs>(
      args?: Subset<T, CategoryCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], CategoryCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a Category.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CategoryAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends CategoryAggregateArgs>(args: Subset<T, CategoryAggregateArgs>): Prisma.PrismaPromise<GetCategoryAggregateType<T>>

    /**
     * Group by Category.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {CategoryGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends CategoryGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: CategoryGroupByArgs['orderBy'] }
        : { orderBy?: CategoryGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, CategoryGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCategoryGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the Category model
   */
  readonly fields: CategoryFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for Category.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__CategoryClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the Category model
   */ 
  interface CategoryFieldRefs {
    readonly id: FieldRef<"Category", 'Int'>
    readonly name: FieldRef<"Category", 'String'>
    readonly createdAt: FieldRef<"Category", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * Category findUnique
   */
  export type CategoryFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelect<ExtArgs> | null
    /**
     * Filter, which Category to fetch.
     */
    where: CategoryWhereUniqueInput
  }

  /**
   * Category findUniqueOrThrow
   */
  export type CategoryFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelect<ExtArgs> | null
    /**
     * Filter, which Category to fetch.
     */
    where: CategoryWhereUniqueInput
  }

  /**
   * Category findFirst
   */
  export type CategoryFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelect<ExtArgs> | null
    /**
     * Filter, which Category to fetch.
     */
    where?: CategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Categories to fetch.
     */
    orderBy?: CategoryOrderByWithRelationInput | CategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Categories.
     */
    cursor?: CategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Categories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Categories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Categories.
     */
    distinct?: CategoryScalarFieldEnum | CategoryScalarFieldEnum[]
  }

  /**
   * Category findFirstOrThrow
   */
  export type CategoryFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelect<ExtArgs> | null
    /**
     * Filter, which Category to fetch.
     */
    where?: CategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Categories to fetch.
     */
    orderBy?: CategoryOrderByWithRelationInput | CategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for Categories.
     */
    cursor?: CategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Categories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Categories.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of Categories.
     */
    distinct?: CategoryScalarFieldEnum | CategoryScalarFieldEnum[]
  }

  /**
   * Category findMany
   */
  export type CategoryFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelect<ExtArgs> | null
    /**
     * Filter, which Categories to fetch.
     */
    where?: CategoryWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of Categories to fetch.
     */
    orderBy?: CategoryOrderByWithRelationInput | CategoryOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing Categories.
     */
    cursor?: CategoryWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` Categories from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` Categories.
     */
    skip?: number
    distinct?: CategoryScalarFieldEnum | CategoryScalarFieldEnum[]
  }

  /**
   * Category create
   */
  export type CategoryCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelect<ExtArgs> | null
    /**
     * The data needed to create a Category.
     */
    data: XOR<CategoryCreateInput, CategoryUncheckedCreateInput>
  }

  /**
   * Category createMany
   */
  export type CategoryCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many Categories.
     */
    data: CategoryCreateManyInput | CategoryCreateManyInput[]
  }

  /**
   * Category createManyAndReturn
   */
  export type CategoryCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many Categories.
     */
    data: CategoryCreateManyInput | CategoryCreateManyInput[]
  }

  /**
   * Category update
   */
  export type CategoryUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelect<ExtArgs> | null
    /**
     * The data needed to update a Category.
     */
    data: XOR<CategoryUpdateInput, CategoryUncheckedUpdateInput>
    /**
     * Choose, which Category to update.
     */
    where: CategoryWhereUniqueInput
  }

  /**
   * Category updateMany
   */
  export type CategoryUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update Categories.
     */
    data: XOR<CategoryUpdateManyMutationInput, CategoryUncheckedUpdateManyInput>
    /**
     * Filter which Categories to update
     */
    where?: CategoryWhereInput
  }

  /**
   * Category upsert
   */
  export type CategoryUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelect<ExtArgs> | null
    /**
     * The filter to search for the Category to update in case it exists.
     */
    where: CategoryWhereUniqueInput
    /**
     * In case the Category found by the `where` argument doesn't exist, create a new Category with this data.
     */
    create: XOR<CategoryCreateInput, CategoryUncheckedCreateInput>
    /**
     * In case the Category was found with the provided `where` argument, update it with this data.
     */
    update: XOR<CategoryUpdateInput, CategoryUncheckedUpdateInput>
  }

  /**
   * Category delete
   */
  export type CategoryDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelect<ExtArgs> | null
    /**
     * Filter which Category to delete.
     */
    where: CategoryWhereUniqueInput
  }

  /**
   * Category deleteMany
   */
  export type CategoryDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which Categories to delete
     */
    where?: CategoryWhereInput
  }

  /**
   * Category without action
   */
  export type CategoryDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Category
     */
    select?: CategorySelect<ExtArgs> | null
  }


  /**
   * Model MemorizationPlan
   */

  export type AggregateMemorizationPlan = {
    _count: MemorizationPlanCountAggregateOutputType | null
    _avg: MemorizationPlanAvgAggregateOutputType | null
    _sum: MemorizationPlanSumAggregateOutputType | null
    _min: MemorizationPlanMinAggregateOutputType | null
    _max: MemorizationPlanMaxAggregateOutputType | null
  }

  export type MemorizationPlanAvgAggregateOutputType = {
    id: number | null
    targetFromAyah: number | null
    targetToAyah: number | null
    targetPages: number | null
    progress: number | null
    studentId: number | null
  }

  export type MemorizationPlanSumAggregateOutputType = {
    id: number | null
    targetFromAyah: number | null
    targetToAyah: number | null
    targetPages: number | null
    progress: number | null
    studentId: number | null
  }

  export type MemorizationPlanMinAggregateOutputType = {
    id: number | null
    title: string | null
    description: string | null
    targetSurah: string | null
    targetToSurah: string | null
    targetFromAyah: number | null
    targetToAyah: number | null
    targetHizb: string | null
    targetToHizb: string | null
    targetPages: number | null
    startDate: Date | null
    deadline: Date | null
    status: string | null
    progress: number | null
    notes: string | null
    studentId: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type MemorizationPlanMaxAggregateOutputType = {
    id: number | null
    title: string | null
    description: string | null
    targetSurah: string | null
    targetToSurah: string | null
    targetFromAyah: number | null
    targetToAyah: number | null
    targetHizb: string | null
    targetToHizb: string | null
    targetPages: number | null
    startDate: Date | null
    deadline: Date | null
    status: string | null
    progress: number | null
    notes: string | null
    studentId: number | null
    createdAt: Date | null
    updatedAt: Date | null
  }

  export type MemorizationPlanCountAggregateOutputType = {
    id: number
    title: number
    description: number
    targetSurah: number
    targetToSurah: number
    targetFromAyah: number
    targetToAyah: number
    targetHizb: number
    targetToHizb: number
    targetPages: number
    startDate: number
    deadline: number
    status: number
    progress: number
    notes: number
    studentId: number
    createdAt: number
    updatedAt: number
    _all: number
  }


  export type MemorizationPlanAvgAggregateInputType = {
    id?: true
    targetFromAyah?: true
    targetToAyah?: true
    targetPages?: true
    progress?: true
    studentId?: true
  }

  export type MemorizationPlanSumAggregateInputType = {
    id?: true
    targetFromAyah?: true
    targetToAyah?: true
    targetPages?: true
    progress?: true
    studentId?: true
  }

  export type MemorizationPlanMinAggregateInputType = {
    id?: true
    title?: true
    description?: true
    targetSurah?: true
    targetToSurah?: true
    targetFromAyah?: true
    targetToAyah?: true
    targetHizb?: true
    targetToHizb?: true
    targetPages?: true
    startDate?: true
    deadline?: true
    status?: true
    progress?: true
    notes?: true
    studentId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type MemorizationPlanMaxAggregateInputType = {
    id?: true
    title?: true
    description?: true
    targetSurah?: true
    targetToSurah?: true
    targetFromAyah?: true
    targetToAyah?: true
    targetHizb?: true
    targetToHizb?: true
    targetPages?: true
    startDate?: true
    deadline?: true
    status?: true
    progress?: true
    notes?: true
    studentId?: true
    createdAt?: true
    updatedAt?: true
  }

  export type MemorizationPlanCountAggregateInputType = {
    id?: true
    title?: true
    description?: true
    targetSurah?: true
    targetToSurah?: true
    targetFromAyah?: true
    targetToAyah?: true
    targetHizb?: true
    targetToHizb?: true
    targetPages?: true
    startDate?: true
    deadline?: true
    status?: true
    progress?: true
    notes?: true
    studentId?: true
    createdAt?: true
    updatedAt?: true
    _all?: true
  }

  export type MemorizationPlanAggregateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MemorizationPlan to aggregate.
     */
    where?: MemorizationPlanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MemorizationPlans to fetch.
     */
    orderBy?: MemorizationPlanOrderByWithRelationInput | MemorizationPlanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the start position
     */
    cursor?: MemorizationPlanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MemorizationPlans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MemorizationPlans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Count returned MemorizationPlans
    **/
    _count?: true | MemorizationPlanCountAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to average
    **/
    _avg?: MemorizationPlanAvgAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to sum
    **/
    _sum?: MemorizationPlanSumAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the minimum value
    **/
    _min?: MemorizationPlanMinAggregateInputType
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     * 
     * Select which fields to find the maximum value
    **/
    _max?: MemorizationPlanMaxAggregateInputType
  }

  export type GetMemorizationPlanAggregateType<T extends MemorizationPlanAggregateArgs> = {
        [P in keyof T & keyof AggregateMemorizationPlan]: P extends '_count' | 'count'
      ? T[P] extends true
        ? number
        : GetScalarType<T[P], AggregateMemorizationPlan[P]>
      : GetScalarType<T[P], AggregateMemorizationPlan[P]>
  }




  export type MemorizationPlanGroupByArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    where?: MemorizationPlanWhereInput
    orderBy?: MemorizationPlanOrderByWithAggregationInput | MemorizationPlanOrderByWithAggregationInput[]
    by: MemorizationPlanScalarFieldEnum[] | MemorizationPlanScalarFieldEnum
    having?: MemorizationPlanScalarWhereWithAggregatesInput
    take?: number
    skip?: number
    _count?: MemorizationPlanCountAggregateInputType | true
    _avg?: MemorizationPlanAvgAggregateInputType
    _sum?: MemorizationPlanSumAggregateInputType
    _min?: MemorizationPlanMinAggregateInputType
    _max?: MemorizationPlanMaxAggregateInputType
  }

  export type MemorizationPlanGroupByOutputType = {
    id: number
    title: string
    description: string | null
    targetSurah: string | null
    targetToSurah: string | null
    targetFromAyah: number | null
    targetToAyah: number | null
    targetHizb: string | null
    targetToHizb: string | null
    targetPages: number | null
    startDate: Date
    deadline: Date
    status: string
    progress: number
    notes: string | null
    studentId: number
    createdAt: Date
    updatedAt: Date
    _count: MemorizationPlanCountAggregateOutputType | null
    _avg: MemorizationPlanAvgAggregateOutputType | null
    _sum: MemorizationPlanSumAggregateOutputType | null
    _min: MemorizationPlanMinAggregateOutputType | null
    _max: MemorizationPlanMaxAggregateOutputType | null
  }

  type GetMemorizationPlanGroupByPayload<T extends MemorizationPlanGroupByArgs> = Prisma.PrismaPromise<
    Array<
      PickEnumerable<MemorizationPlanGroupByOutputType, T['by']> &
        {
          [P in ((keyof T) & (keyof MemorizationPlanGroupByOutputType))]: P extends '_count'
            ? T[P] extends boolean
              ? number
              : GetScalarType<T[P], MemorizationPlanGroupByOutputType[P]>
            : GetScalarType<T[P], MemorizationPlanGroupByOutputType[P]>
        }
      >
    >


  export type MemorizationPlanSelect<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    description?: boolean
    targetSurah?: boolean
    targetToSurah?: boolean
    targetFromAyah?: boolean
    targetToAyah?: boolean
    targetHizb?: boolean
    targetToHizb?: boolean
    targetPages?: boolean
    startDate?: boolean
    deadline?: boolean
    status?: boolean
    progress?: boolean
    notes?: boolean
    studentId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    student?: boolean | StudentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["memorizationPlan"]>

  export type MemorizationPlanSelectCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = $Extensions.GetSelect<{
    id?: boolean
    title?: boolean
    description?: boolean
    targetSurah?: boolean
    targetToSurah?: boolean
    targetFromAyah?: boolean
    targetToAyah?: boolean
    targetHizb?: boolean
    targetToHizb?: boolean
    targetPages?: boolean
    startDate?: boolean
    deadline?: boolean
    status?: boolean
    progress?: boolean
    notes?: boolean
    studentId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
    student?: boolean | StudentDefaultArgs<ExtArgs>
  }, ExtArgs["result"]["memorizationPlan"]>

  export type MemorizationPlanSelectScalar = {
    id?: boolean
    title?: boolean
    description?: boolean
    targetSurah?: boolean
    targetToSurah?: boolean
    targetFromAyah?: boolean
    targetToAyah?: boolean
    targetHizb?: boolean
    targetToHizb?: boolean
    targetPages?: boolean
    startDate?: boolean
    deadline?: boolean
    status?: boolean
    progress?: boolean
    notes?: boolean
    studentId?: boolean
    createdAt?: boolean
    updatedAt?: boolean
  }

  export type MemorizationPlanInclude<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    student?: boolean | StudentDefaultArgs<ExtArgs>
  }
  export type MemorizationPlanIncludeCreateManyAndReturn<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    student?: boolean | StudentDefaultArgs<ExtArgs>
  }

  export type $MemorizationPlanPayload<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    name: "MemorizationPlan"
    objects: {
      student: Prisma.$StudentPayload<ExtArgs>
    }
    scalars: $Extensions.GetPayloadResult<{
      id: number
      title: string
      description: string | null
      targetSurah: string | null
      targetToSurah: string | null
      targetFromAyah: number | null
      targetToAyah: number | null
      targetHizb: string | null
      targetToHizb: string | null
      targetPages: number | null
      startDate: Date
      deadline: Date
      status: string
      progress: number
      notes: string | null
      studentId: number
      createdAt: Date
      updatedAt: Date
    }, ExtArgs["result"]["memorizationPlan"]>
    composites: {}
  }

  type MemorizationPlanGetPayload<S extends boolean | null | undefined | MemorizationPlanDefaultArgs> = $Result.GetResult<Prisma.$MemorizationPlanPayload, S>

  type MemorizationPlanCountArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = 
    Omit<MemorizationPlanFindManyArgs, 'select' | 'include' | 'distinct'> & {
      select?: MemorizationPlanCountAggregateInputType | true
    }

  export interface MemorizationPlanDelegate<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> {
    [K: symbol]: { types: Prisma.TypeMap<ExtArgs>['model']['MemorizationPlan'], meta: { name: 'MemorizationPlan' } }
    /**
     * Find zero or one MemorizationPlan that matches the filter.
     * @param {MemorizationPlanFindUniqueArgs} args - Arguments to find a MemorizationPlan
     * @example
     * // Get one MemorizationPlan
     * const memorizationPlan = await prisma.memorizationPlan.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends MemorizationPlanFindUniqueArgs>(args: SelectSubset<T, MemorizationPlanFindUniqueArgs<ExtArgs>>): Prisma__MemorizationPlanClient<$Result.GetResult<Prisma.$MemorizationPlanPayload<ExtArgs>, T, "findUnique"> | null, null, ExtArgs>

    /**
     * Find one MemorizationPlan that matches the filter or throw an error with `error.code='P2025'` 
     * if no matches were found.
     * @param {MemorizationPlanFindUniqueOrThrowArgs} args - Arguments to find a MemorizationPlan
     * @example
     * // Get one MemorizationPlan
     * const memorizationPlan = await prisma.memorizationPlan.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends MemorizationPlanFindUniqueOrThrowArgs>(args: SelectSubset<T, MemorizationPlanFindUniqueOrThrowArgs<ExtArgs>>): Prisma__MemorizationPlanClient<$Result.GetResult<Prisma.$MemorizationPlanPayload<ExtArgs>, T, "findUniqueOrThrow">, never, ExtArgs>

    /**
     * Find the first MemorizationPlan that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MemorizationPlanFindFirstArgs} args - Arguments to find a MemorizationPlan
     * @example
     * // Get one MemorizationPlan
     * const memorizationPlan = await prisma.memorizationPlan.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends MemorizationPlanFindFirstArgs>(args?: SelectSubset<T, MemorizationPlanFindFirstArgs<ExtArgs>>): Prisma__MemorizationPlanClient<$Result.GetResult<Prisma.$MemorizationPlanPayload<ExtArgs>, T, "findFirst"> | null, null, ExtArgs>

    /**
     * Find the first MemorizationPlan that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MemorizationPlanFindFirstOrThrowArgs} args - Arguments to find a MemorizationPlan
     * @example
     * // Get one MemorizationPlan
     * const memorizationPlan = await prisma.memorizationPlan.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends MemorizationPlanFindFirstOrThrowArgs>(args?: SelectSubset<T, MemorizationPlanFindFirstOrThrowArgs<ExtArgs>>): Prisma__MemorizationPlanClient<$Result.GetResult<Prisma.$MemorizationPlanPayload<ExtArgs>, T, "findFirstOrThrow">, never, ExtArgs>

    /**
     * Find zero or more MemorizationPlans that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MemorizationPlanFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all MemorizationPlans
     * const memorizationPlans = await prisma.memorizationPlan.findMany()
     * 
     * // Get first 10 MemorizationPlans
     * const memorizationPlans = await prisma.memorizationPlan.findMany({ take: 10 })
     * 
     * // Only select the `id`
     * const memorizationPlanWithIdOnly = await prisma.memorizationPlan.findMany({ select: { id: true } })
     * 
     */
    findMany<T extends MemorizationPlanFindManyArgs>(args?: SelectSubset<T, MemorizationPlanFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MemorizationPlanPayload<ExtArgs>, T, "findMany">>

    /**
     * Create a MemorizationPlan.
     * @param {MemorizationPlanCreateArgs} args - Arguments to create a MemorizationPlan.
     * @example
     * // Create one MemorizationPlan
     * const MemorizationPlan = await prisma.memorizationPlan.create({
     *   data: {
     *     // ... data to create a MemorizationPlan
     *   }
     * })
     * 
     */
    create<T extends MemorizationPlanCreateArgs>(args: SelectSubset<T, MemorizationPlanCreateArgs<ExtArgs>>): Prisma__MemorizationPlanClient<$Result.GetResult<Prisma.$MemorizationPlanPayload<ExtArgs>, T, "create">, never, ExtArgs>

    /**
     * Create many MemorizationPlans.
     * @param {MemorizationPlanCreateManyArgs} args - Arguments to create many MemorizationPlans.
     * @example
     * // Create many MemorizationPlans
     * const memorizationPlan = await prisma.memorizationPlan.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *     
     */
    createMany<T extends MemorizationPlanCreateManyArgs>(args?: SelectSubset<T, MemorizationPlanCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create many MemorizationPlans and returns the data saved in the database.
     * @param {MemorizationPlanCreateManyAndReturnArgs} args - Arguments to create many MemorizationPlans.
     * @example
     * // Create many MemorizationPlans
     * const memorizationPlan = await prisma.memorizationPlan.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * 
     * // Create many MemorizationPlans and only return the `id`
     * const memorizationPlanWithIdOnly = await prisma.memorizationPlan.createManyAndReturn({ 
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * 
     */
    createManyAndReturn<T extends MemorizationPlanCreateManyAndReturnArgs>(args?: SelectSubset<T, MemorizationPlanCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<$Result.GetResult<Prisma.$MemorizationPlanPayload<ExtArgs>, T, "createManyAndReturn">>

    /**
     * Delete a MemorizationPlan.
     * @param {MemorizationPlanDeleteArgs} args - Arguments to delete one MemorizationPlan.
     * @example
     * // Delete one MemorizationPlan
     * const MemorizationPlan = await prisma.memorizationPlan.delete({
     *   where: {
     *     // ... filter to delete one MemorizationPlan
     *   }
     * })
     * 
     */
    delete<T extends MemorizationPlanDeleteArgs>(args: SelectSubset<T, MemorizationPlanDeleteArgs<ExtArgs>>): Prisma__MemorizationPlanClient<$Result.GetResult<Prisma.$MemorizationPlanPayload<ExtArgs>, T, "delete">, never, ExtArgs>

    /**
     * Update one MemorizationPlan.
     * @param {MemorizationPlanUpdateArgs} args - Arguments to update one MemorizationPlan.
     * @example
     * // Update one MemorizationPlan
     * const memorizationPlan = await prisma.memorizationPlan.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    update<T extends MemorizationPlanUpdateArgs>(args: SelectSubset<T, MemorizationPlanUpdateArgs<ExtArgs>>): Prisma__MemorizationPlanClient<$Result.GetResult<Prisma.$MemorizationPlanPayload<ExtArgs>, T, "update">, never, ExtArgs>

    /**
     * Delete zero or more MemorizationPlans.
     * @param {MemorizationPlanDeleteManyArgs} args - Arguments to filter MemorizationPlans to delete.
     * @example
     * // Delete a few MemorizationPlans
     * const { count } = await prisma.memorizationPlan.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     * 
     */
    deleteMany<T extends MemorizationPlanDeleteManyArgs>(args?: SelectSubset<T, MemorizationPlanDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Update zero or more MemorizationPlans.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MemorizationPlanUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many MemorizationPlans
     * const memorizationPlan = await prisma.memorizationPlan.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     * 
     */
    updateMany<T extends MemorizationPlanUpdateManyArgs>(args: SelectSubset<T, MemorizationPlanUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<BatchPayload>

    /**
     * Create or update one MemorizationPlan.
     * @param {MemorizationPlanUpsertArgs} args - Arguments to update or create a MemorizationPlan.
     * @example
     * // Update or create a MemorizationPlan
     * const memorizationPlan = await prisma.memorizationPlan.upsert({
     *   create: {
     *     // ... data to create a MemorizationPlan
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the MemorizationPlan we want to update
     *   }
     * })
     */
    upsert<T extends MemorizationPlanUpsertArgs>(args: SelectSubset<T, MemorizationPlanUpsertArgs<ExtArgs>>): Prisma__MemorizationPlanClient<$Result.GetResult<Prisma.$MemorizationPlanPayload<ExtArgs>, T, "upsert">, never, ExtArgs>


    /**
     * Count the number of MemorizationPlans.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MemorizationPlanCountArgs} args - Arguments to filter MemorizationPlans to count.
     * @example
     * // Count the number of MemorizationPlans
     * const count = await prisma.memorizationPlan.count({
     *   where: {
     *     // ... the filter for the MemorizationPlans we want to count
     *   }
     * })
    **/
    count<T extends MemorizationPlanCountArgs>(
      args?: Subset<T, MemorizationPlanCountArgs>,
    ): Prisma.PrismaPromise<
      T extends $Utils.Record<'select', any>
        ? T['select'] extends true
          ? number
          : GetScalarType<T['select'], MemorizationPlanCountAggregateOutputType>
        : number
    >

    /**
     * Allows you to perform aggregations operations on a MemorizationPlan.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MemorizationPlanAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends MemorizationPlanAggregateArgs>(args: Subset<T, MemorizationPlanAggregateArgs>): Prisma.PrismaPromise<GetMemorizationPlanAggregateType<T>>

    /**
     * Group by MemorizationPlan.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {MemorizationPlanGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     * 
    **/
    groupBy<
      T extends MemorizationPlanGroupByArgs,
      HasSelectOrTake extends Or<
        Extends<'skip', Keys<T>>,
        Extends<'take', Keys<T>>
      >,
      OrderByArg extends True extends HasSelectOrTake
        ? { orderBy: MemorizationPlanGroupByArgs['orderBy'] }
        : { orderBy?: MemorizationPlanGroupByArgs['orderBy'] },
      OrderFields extends ExcludeUnderscoreKeys<Keys<MaybeTupleToUnion<T['orderBy']>>>,
      ByFields extends MaybeTupleToUnion<T['by']>,
      ByValid extends Has<ByFields, OrderFields>,
      HavingFields extends GetHavingFields<T['having']>,
      HavingValid extends Has<ByFields, HavingFields>,
      ByEmpty extends T['by'] extends never[] ? True : False,
      InputErrors extends ByEmpty extends True
      ? `Error: "by" must not be empty.`
      : HavingValid extends False
      ? {
          [P in HavingFields]: P extends ByFields
            ? never
            : P extends string
            ? `Error: Field "${P}" used in "having" needs to be provided in "by".`
            : [
                Error,
                'Field ',
                P,
                ` in "having" needs to be provided in "by"`,
              ]
        }[HavingFields]
      : 'take' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "take", you also need to provide "orderBy"'
      : 'skip' extends Keys<T>
      ? 'orderBy' extends Keys<T>
        ? ByValid extends True
          ? {}
          : {
              [P in OrderFields]: P extends ByFields
                ? never
                : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
            }[OrderFields]
        : 'Error: If you provide "skip", you also need to provide "orderBy"'
      : ByValid extends True
      ? {}
      : {
          [P in OrderFields]: P extends ByFields
            ? never
            : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`
        }[OrderFields]
    >(args: SubsetIntersection<T, MemorizationPlanGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetMemorizationPlanGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>
  /**
   * Fields of the MemorizationPlan model
   */
  readonly fields: MemorizationPlanFieldRefs;
  }

  /**
   * The delegate class that acts as a "Promise-like" for MemorizationPlan.
   * Why is this prefixed with `Prisma__`?
   * Because we want to prevent naming conflicts as mentioned in
   * https://github.com/prisma/prisma-client-js/issues/707
   */
  export interface Prisma__MemorizationPlanClient<T, Null = never, ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise"
    student<T extends StudentDefaultArgs<ExtArgs> = {}>(args?: Subset<T, StudentDefaultArgs<ExtArgs>>): Prisma__StudentClient<$Result.GetResult<Prisma.$StudentPayload<ExtArgs>, T, "findUniqueOrThrow"> | Null, Null, ExtArgs>
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): $Utils.JsPromise<TResult1 | TResult2>
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): $Utils.JsPromise<T | TResult>
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): $Utils.JsPromise<T>
  }




  /**
   * Fields of the MemorizationPlan model
   */ 
  interface MemorizationPlanFieldRefs {
    readonly id: FieldRef<"MemorizationPlan", 'Int'>
    readonly title: FieldRef<"MemorizationPlan", 'String'>
    readonly description: FieldRef<"MemorizationPlan", 'String'>
    readonly targetSurah: FieldRef<"MemorizationPlan", 'String'>
    readonly targetToSurah: FieldRef<"MemorizationPlan", 'String'>
    readonly targetFromAyah: FieldRef<"MemorizationPlan", 'Int'>
    readonly targetToAyah: FieldRef<"MemorizationPlan", 'Int'>
    readonly targetHizb: FieldRef<"MemorizationPlan", 'String'>
    readonly targetToHizb: FieldRef<"MemorizationPlan", 'String'>
    readonly targetPages: FieldRef<"MemorizationPlan", 'Int'>
    readonly startDate: FieldRef<"MemorizationPlan", 'DateTime'>
    readonly deadline: FieldRef<"MemorizationPlan", 'DateTime'>
    readonly status: FieldRef<"MemorizationPlan", 'String'>
    readonly progress: FieldRef<"MemorizationPlan", 'Int'>
    readonly notes: FieldRef<"MemorizationPlan", 'String'>
    readonly studentId: FieldRef<"MemorizationPlan", 'Int'>
    readonly createdAt: FieldRef<"MemorizationPlan", 'DateTime'>
    readonly updatedAt: FieldRef<"MemorizationPlan", 'DateTime'>
  }
    

  // Custom InputTypes
  /**
   * MemorizationPlan findUnique
   */
  export type MemorizationPlanFindUniqueArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MemorizationPlan
     */
    select?: MemorizationPlanSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MemorizationPlanInclude<ExtArgs> | null
    /**
     * Filter, which MemorizationPlan to fetch.
     */
    where: MemorizationPlanWhereUniqueInput
  }

  /**
   * MemorizationPlan findUniqueOrThrow
   */
  export type MemorizationPlanFindUniqueOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MemorizationPlan
     */
    select?: MemorizationPlanSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MemorizationPlanInclude<ExtArgs> | null
    /**
     * Filter, which MemorizationPlan to fetch.
     */
    where: MemorizationPlanWhereUniqueInput
  }

  /**
   * MemorizationPlan findFirst
   */
  export type MemorizationPlanFindFirstArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MemorizationPlan
     */
    select?: MemorizationPlanSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MemorizationPlanInclude<ExtArgs> | null
    /**
     * Filter, which MemorizationPlan to fetch.
     */
    where?: MemorizationPlanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MemorizationPlans to fetch.
     */
    orderBy?: MemorizationPlanOrderByWithRelationInput | MemorizationPlanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MemorizationPlans.
     */
    cursor?: MemorizationPlanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MemorizationPlans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MemorizationPlans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MemorizationPlans.
     */
    distinct?: MemorizationPlanScalarFieldEnum | MemorizationPlanScalarFieldEnum[]
  }

  /**
   * MemorizationPlan findFirstOrThrow
   */
  export type MemorizationPlanFindFirstOrThrowArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MemorizationPlan
     */
    select?: MemorizationPlanSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MemorizationPlanInclude<ExtArgs> | null
    /**
     * Filter, which MemorizationPlan to fetch.
     */
    where?: MemorizationPlanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MemorizationPlans to fetch.
     */
    orderBy?: MemorizationPlanOrderByWithRelationInput | MemorizationPlanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for searching for MemorizationPlans.
     */
    cursor?: MemorizationPlanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MemorizationPlans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MemorizationPlans.
     */
    skip?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     * 
     * Filter by unique combinations of MemorizationPlans.
     */
    distinct?: MemorizationPlanScalarFieldEnum | MemorizationPlanScalarFieldEnum[]
  }

  /**
   * MemorizationPlan findMany
   */
  export type MemorizationPlanFindManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MemorizationPlan
     */
    select?: MemorizationPlanSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MemorizationPlanInclude<ExtArgs> | null
    /**
     * Filter, which MemorizationPlans to fetch.
     */
    where?: MemorizationPlanWhereInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     * 
     * Determine the order of MemorizationPlans to fetch.
     */
    orderBy?: MemorizationPlanOrderByWithRelationInput | MemorizationPlanOrderByWithRelationInput[]
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     * 
     * Sets the position for listing MemorizationPlans.
     */
    cursor?: MemorizationPlanWhereUniqueInput
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Take `±n` MemorizationPlans from the position of the cursor.
     */
    take?: number
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     * 
     * Skip the first `n` MemorizationPlans.
     */
    skip?: number
    distinct?: MemorizationPlanScalarFieldEnum | MemorizationPlanScalarFieldEnum[]
  }

  /**
   * MemorizationPlan create
   */
  export type MemorizationPlanCreateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MemorizationPlan
     */
    select?: MemorizationPlanSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MemorizationPlanInclude<ExtArgs> | null
    /**
     * The data needed to create a MemorizationPlan.
     */
    data: XOR<MemorizationPlanCreateInput, MemorizationPlanUncheckedCreateInput>
  }

  /**
   * MemorizationPlan createMany
   */
  export type MemorizationPlanCreateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to create many MemorizationPlans.
     */
    data: MemorizationPlanCreateManyInput | MemorizationPlanCreateManyInput[]
  }

  /**
   * MemorizationPlan createManyAndReturn
   */
  export type MemorizationPlanCreateManyAndReturnArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MemorizationPlan
     */
    select?: MemorizationPlanSelectCreateManyAndReturn<ExtArgs> | null
    /**
     * The data used to create many MemorizationPlans.
     */
    data: MemorizationPlanCreateManyInput | MemorizationPlanCreateManyInput[]
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MemorizationPlanIncludeCreateManyAndReturn<ExtArgs> | null
  }

  /**
   * MemorizationPlan update
   */
  export type MemorizationPlanUpdateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MemorizationPlan
     */
    select?: MemorizationPlanSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MemorizationPlanInclude<ExtArgs> | null
    /**
     * The data needed to update a MemorizationPlan.
     */
    data: XOR<MemorizationPlanUpdateInput, MemorizationPlanUncheckedUpdateInput>
    /**
     * Choose, which MemorizationPlan to update.
     */
    where: MemorizationPlanWhereUniqueInput
  }

  /**
   * MemorizationPlan updateMany
   */
  export type MemorizationPlanUpdateManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * The data used to update MemorizationPlans.
     */
    data: XOR<MemorizationPlanUpdateManyMutationInput, MemorizationPlanUncheckedUpdateManyInput>
    /**
     * Filter which MemorizationPlans to update
     */
    where?: MemorizationPlanWhereInput
  }

  /**
   * MemorizationPlan upsert
   */
  export type MemorizationPlanUpsertArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MemorizationPlan
     */
    select?: MemorizationPlanSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MemorizationPlanInclude<ExtArgs> | null
    /**
     * The filter to search for the MemorizationPlan to update in case it exists.
     */
    where: MemorizationPlanWhereUniqueInput
    /**
     * In case the MemorizationPlan found by the `where` argument doesn't exist, create a new MemorizationPlan with this data.
     */
    create: XOR<MemorizationPlanCreateInput, MemorizationPlanUncheckedCreateInput>
    /**
     * In case the MemorizationPlan was found with the provided `where` argument, update it with this data.
     */
    update: XOR<MemorizationPlanUpdateInput, MemorizationPlanUncheckedUpdateInput>
  }

  /**
   * MemorizationPlan delete
   */
  export type MemorizationPlanDeleteArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MemorizationPlan
     */
    select?: MemorizationPlanSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MemorizationPlanInclude<ExtArgs> | null
    /**
     * Filter which MemorizationPlan to delete.
     */
    where: MemorizationPlanWhereUniqueInput
  }

  /**
   * MemorizationPlan deleteMany
   */
  export type MemorizationPlanDeleteManyArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Filter which MemorizationPlans to delete
     */
    where?: MemorizationPlanWhereInput
  }

  /**
   * MemorizationPlan without action
   */
  export type MemorizationPlanDefaultArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the MemorizationPlan
     */
    select?: MemorizationPlanSelect<ExtArgs> | null
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: MemorizationPlanInclude<ExtArgs> | null
  }


  /**
   * Enums
   */

  export const TransactionIsolationLevel: {
    Serializable: 'Serializable'
  };

  export type TransactionIsolationLevel = (typeof TransactionIsolationLevel)[keyof typeof TransactionIsolationLevel]


  export const StudentScalarFieldEnum: {
    id: 'id',
    uid: 'uid',
    firstName: 'firstName',
    lastName: 'lastName',
    birthDate: 'birthDate',
    phone: 'phone',
    address: 'address',
    guardian: 'guardian',
    photo: 'photo',
    enrolledAt: 'enrolledAt',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type StudentScalarFieldEnum = (typeof StudentScalarFieldEnum)[keyof typeof StudentScalarFieldEnum]


  export const StudentDocumentScalarFieldEnum: {
    id: 'id',
    title: 'title',
    filePath: 'filePath',
    fileType: 'fileType',
    studentId: 'studentId',
    createdAt: 'createdAt'
  };

  export type StudentDocumentScalarFieldEnum = (typeof StudentDocumentScalarFieldEnum)[keyof typeof StudentDocumentScalarFieldEnum]


  export const TeacherScalarFieldEnum: {
    id: 'id',
    name: 'name',
    phone: 'phone',
    specialty: 'specialty',
    createdAt: 'createdAt'
  };

  export type TeacherScalarFieldEnum = (typeof TeacherScalarFieldEnum)[keyof typeof TeacherScalarFieldEnum]


  export const GroupScalarFieldEnum: {
    id: 'id',
    name: 'name',
    subject: 'subject',
    schedule: 'schedule',
    teacherId: 'teacherId',
    createdAt: 'createdAt'
  };

  export type GroupScalarFieldEnum = (typeof GroupScalarFieldEnum)[keyof typeof GroupScalarFieldEnum]


  export const StudentGroupScalarFieldEnum: {
    id: 'id',
    studentId: 'studentId',
    groupId: 'groupId',
    enrolledAt: 'enrolledAt'
  };

  export type StudentGroupScalarFieldEnum = (typeof StudentGroupScalarFieldEnum)[keyof typeof StudentGroupScalarFieldEnum]


  export const AttendanceScalarFieldEnum: {
    id: 'id',
    date: 'date',
    status: 'status',
    reason: 'reason',
    studentId: 'studentId'
  };

  export type AttendanceScalarFieldEnum = (typeof AttendanceScalarFieldEnum)[keyof typeof AttendanceScalarFieldEnum]


  export const MemorizationScalarFieldEnum: {
    id: 'id',
    date: 'date',
    surah: 'surah',
    toSurah: 'toSurah',
    fromAyah: 'fromAyah',
    toAyah: 'toAyah',
    hizb: 'hizb',
    toHizb: 'toHizb',
    pages: 'pages',
    isCompleted: 'isCompleted',
    startDate: 'startDate',
    endDate: 'endDate',
    evaluation: 'evaluation',
    notes: 'notes',
    studentId: 'studentId',
    createdAt: 'createdAt'
  };

  export type MemorizationScalarFieldEnum = (typeof MemorizationScalarFieldEnum)[keyof typeof MemorizationScalarFieldEnum]


  export const CertificateScalarFieldEnum: {
    id: 'id',
    title: 'title',
    description: 'description',
    issuedAt: 'issuedAt',
    hizbNumber: 'hizbNumber',
    isFullQuran: 'isFullQuran',
    showDescription: 'showDescription',
    showHizb: 'showHizb',
    showType: 'showType',
    studentId: 'studentId'
  };

  export type CertificateScalarFieldEnum = (typeof CertificateScalarFieldEnum)[keyof typeof CertificateScalarFieldEnum]


  export const LibraryItemScalarFieldEnum: {
    id: 'id',
    title: 'title',
    type: 'type',
    category: 'category',
    filePath: 'filePath',
    createdAt: 'createdAt'
  };

  export type LibraryItemScalarFieldEnum = (typeof LibraryItemScalarFieldEnum)[keyof typeof LibraryItemScalarFieldEnum]


  export const SchoolSettingsScalarFieldEnum: {
    id: 'id',
    schoolName: 'schoolName',
    schoolAddress: 'schoolAddress',
    schoolPhone: 'schoolPhone',
    schoolLogo: 'schoolLogo',
    evaluationSystem: 'evaluationSystem',
    certificateRules: 'certificateRules',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type SchoolSettingsScalarFieldEnum = (typeof SchoolSettingsScalarFieldEnum)[keyof typeof SchoolSettingsScalarFieldEnum]


  export const CategoryScalarFieldEnum: {
    id: 'id',
    name: 'name',
    createdAt: 'createdAt'
  };

  export type CategoryScalarFieldEnum = (typeof CategoryScalarFieldEnum)[keyof typeof CategoryScalarFieldEnum]


  export const MemorizationPlanScalarFieldEnum: {
    id: 'id',
    title: 'title',
    description: 'description',
    targetSurah: 'targetSurah',
    targetToSurah: 'targetToSurah',
    targetFromAyah: 'targetFromAyah',
    targetToAyah: 'targetToAyah',
    targetHizb: 'targetHizb',
    targetToHizb: 'targetToHizb',
    targetPages: 'targetPages',
    startDate: 'startDate',
    deadline: 'deadline',
    status: 'status',
    progress: 'progress',
    notes: 'notes',
    studentId: 'studentId',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
  };

  export type MemorizationPlanScalarFieldEnum = (typeof MemorizationPlanScalarFieldEnum)[keyof typeof MemorizationPlanScalarFieldEnum]


  export const SortOrder: {
    asc: 'asc',
    desc: 'desc'
  };

  export type SortOrder = (typeof SortOrder)[keyof typeof SortOrder]


  export const NullsOrder: {
    first: 'first',
    last: 'last'
  };

  export type NullsOrder = (typeof NullsOrder)[keyof typeof NullsOrder]


  /**
   * Field references 
   */


  /**
   * Reference to a field of type 'Int'
   */
  export type IntFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Int'>
    


  /**
   * Reference to a field of type 'String'
   */
  export type StringFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'String'>
    


  /**
   * Reference to a field of type 'DateTime'
   */
  export type DateTimeFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'DateTime'>
    


  /**
   * Reference to a field of type 'Boolean'
   */
  export type BooleanFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Boolean'>
    


  /**
   * Reference to a field of type 'Float'
   */
  export type FloatFieldRefInput<$PrismaModel> = FieldRefInputType<$PrismaModel, 'Float'>
    
  /**
   * Deep Input Types
   */


  export type StudentWhereInput = {
    AND?: StudentWhereInput | StudentWhereInput[]
    OR?: StudentWhereInput[]
    NOT?: StudentWhereInput | StudentWhereInput[]
    id?: IntFilter<"Student"> | number
    uid?: StringNullableFilter<"Student"> | string | null
    firstName?: StringFilter<"Student"> | string
    lastName?: StringFilter<"Student"> | string
    birthDate?: DateTimeNullableFilter<"Student"> | Date | string | null
    phone?: StringNullableFilter<"Student"> | string | null
    address?: StringNullableFilter<"Student"> | string | null
    guardian?: StringNullableFilter<"Student"> | string | null
    photo?: StringNullableFilter<"Student"> | string | null
    enrolledAt?: DateTimeFilter<"Student"> | Date | string
    createdAt?: DateTimeFilter<"Student"> | Date | string
    updatedAt?: DateTimeFilter<"Student"> | Date | string
    groups?: StudentGroupListRelationFilter
    attendances?: AttendanceListRelationFilter
    memorization?: MemorizationListRelationFilter
    certificates?: CertificateListRelationFilter
    memorizationPlans?: MemorizationPlanListRelationFilter
    documents?: StudentDocumentListRelationFilter
  }

  export type StudentOrderByWithRelationInput = {
    id?: SortOrder
    uid?: SortOrderInput | SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    birthDate?: SortOrderInput | SortOrder
    phone?: SortOrderInput | SortOrder
    address?: SortOrderInput | SortOrder
    guardian?: SortOrderInput | SortOrder
    photo?: SortOrderInput | SortOrder
    enrolledAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    groups?: StudentGroupOrderByRelationAggregateInput
    attendances?: AttendanceOrderByRelationAggregateInput
    memorization?: MemorizationOrderByRelationAggregateInput
    certificates?: CertificateOrderByRelationAggregateInput
    memorizationPlans?: MemorizationPlanOrderByRelationAggregateInput
    documents?: StudentDocumentOrderByRelationAggregateInput
  }

  export type StudentWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    uid?: string
    AND?: StudentWhereInput | StudentWhereInput[]
    OR?: StudentWhereInput[]
    NOT?: StudentWhereInput | StudentWhereInput[]
    firstName?: StringFilter<"Student"> | string
    lastName?: StringFilter<"Student"> | string
    birthDate?: DateTimeNullableFilter<"Student"> | Date | string | null
    phone?: StringNullableFilter<"Student"> | string | null
    address?: StringNullableFilter<"Student"> | string | null
    guardian?: StringNullableFilter<"Student"> | string | null
    photo?: StringNullableFilter<"Student"> | string | null
    enrolledAt?: DateTimeFilter<"Student"> | Date | string
    createdAt?: DateTimeFilter<"Student"> | Date | string
    updatedAt?: DateTimeFilter<"Student"> | Date | string
    groups?: StudentGroupListRelationFilter
    attendances?: AttendanceListRelationFilter
    memorization?: MemorizationListRelationFilter
    certificates?: CertificateListRelationFilter
    memorizationPlans?: MemorizationPlanListRelationFilter
    documents?: StudentDocumentListRelationFilter
  }, "id" | "uid">

  export type StudentOrderByWithAggregationInput = {
    id?: SortOrder
    uid?: SortOrderInput | SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    birthDate?: SortOrderInput | SortOrder
    phone?: SortOrderInput | SortOrder
    address?: SortOrderInput | SortOrder
    guardian?: SortOrderInput | SortOrder
    photo?: SortOrderInput | SortOrder
    enrolledAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: StudentCountOrderByAggregateInput
    _avg?: StudentAvgOrderByAggregateInput
    _max?: StudentMaxOrderByAggregateInput
    _min?: StudentMinOrderByAggregateInput
    _sum?: StudentSumOrderByAggregateInput
  }

  export type StudentScalarWhereWithAggregatesInput = {
    AND?: StudentScalarWhereWithAggregatesInput | StudentScalarWhereWithAggregatesInput[]
    OR?: StudentScalarWhereWithAggregatesInput[]
    NOT?: StudentScalarWhereWithAggregatesInput | StudentScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Student"> | number
    uid?: StringNullableWithAggregatesFilter<"Student"> | string | null
    firstName?: StringWithAggregatesFilter<"Student"> | string
    lastName?: StringWithAggregatesFilter<"Student"> | string
    birthDate?: DateTimeNullableWithAggregatesFilter<"Student"> | Date | string | null
    phone?: StringNullableWithAggregatesFilter<"Student"> | string | null
    address?: StringNullableWithAggregatesFilter<"Student"> | string | null
    guardian?: StringNullableWithAggregatesFilter<"Student"> | string | null
    photo?: StringNullableWithAggregatesFilter<"Student"> | string | null
    enrolledAt?: DateTimeWithAggregatesFilter<"Student"> | Date | string
    createdAt?: DateTimeWithAggregatesFilter<"Student"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"Student"> | Date | string
  }

  export type StudentDocumentWhereInput = {
    AND?: StudentDocumentWhereInput | StudentDocumentWhereInput[]
    OR?: StudentDocumentWhereInput[]
    NOT?: StudentDocumentWhereInput | StudentDocumentWhereInput[]
    id?: IntFilter<"StudentDocument"> | number
    title?: StringFilter<"StudentDocument"> | string
    filePath?: StringFilter<"StudentDocument"> | string
    fileType?: StringFilter<"StudentDocument"> | string
    studentId?: IntFilter<"StudentDocument"> | number
    createdAt?: DateTimeFilter<"StudentDocument"> | Date | string
    student?: XOR<StudentRelationFilter, StudentWhereInput>
  }

  export type StudentDocumentOrderByWithRelationInput = {
    id?: SortOrder
    title?: SortOrder
    filePath?: SortOrder
    fileType?: SortOrder
    studentId?: SortOrder
    createdAt?: SortOrder
    student?: StudentOrderByWithRelationInput
  }

  export type StudentDocumentWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: StudentDocumentWhereInput | StudentDocumentWhereInput[]
    OR?: StudentDocumentWhereInput[]
    NOT?: StudentDocumentWhereInput | StudentDocumentWhereInput[]
    title?: StringFilter<"StudentDocument"> | string
    filePath?: StringFilter<"StudentDocument"> | string
    fileType?: StringFilter<"StudentDocument"> | string
    studentId?: IntFilter<"StudentDocument"> | number
    createdAt?: DateTimeFilter<"StudentDocument"> | Date | string
    student?: XOR<StudentRelationFilter, StudentWhereInput>
  }, "id">

  export type StudentDocumentOrderByWithAggregationInput = {
    id?: SortOrder
    title?: SortOrder
    filePath?: SortOrder
    fileType?: SortOrder
    studentId?: SortOrder
    createdAt?: SortOrder
    _count?: StudentDocumentCountOrderByAggregateInput
    _avg?: StudentDocumentAvgOrderByAggregateInput
    _max?: StudentDocumentMaxOrderByAggregateInput
    _min?: StudentDocumentMinOrderByAggregateInput
    _sum?: StudentDocumentSumOrderByAggregateInput
  }

  export type StudentDocumentScalarWhereWithAggregatesInput = {
    AND?: StudentDocumentScalarWhereWithAggregatesInput | StudentDocumentScalarWhereWithAggregatesInput[]
    OR?: StudentDocumentScalarWhereWithAggregatesInput[]
    NOT?: StudentDocumentScalarWhereWithAggregatesInput | StudentDocumentScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"StudentDocument"> | number
    title?: StringWithAggregatesFilter<"StudentDocument"> | string
    filePath?: StringWithAggregatesFilter<"StudentDocument"> | string
    fileType?: StringWithAggregatesFilter<"StudentDocument"> | string
    studentId?: IntWithAggregatesFilter<"StudentDocument"> | number
    createdAt?: DateTimeWithAggregatesFilter<"StudentDocument"> | Date | string
  }

  export type TeacherWhereInput = {
    AND?: TeacherWhereInput | TeacherWhereInput[]
    OR?: TeacherWhereInput[]
    NOT?: TeacherWhereInput | TeacherWhereInput[]
    id?: IntFilter<"Teacher"> | number
    name?: StringFilter<"Teacher"> | string
    phone?: StringNullableFilter<"Teacher"> | string | null
    specialty?: StringNullableFilter<"Teacher"> | string | null
    createdAt?: DateTimeFilter<"Teacher"> | Date | string
    groups?: GroupListRelationFilter
  }

  export type TeacherOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    phone?: SortOrderInput | SortOrder
    specialty?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    groups?: GroupOrderByRelationAggregateInput
  }

  export type TeacherWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: TeacherWhereInput | TeacherWhereInput[]
    OR?: TeacherWhereInput[]
    NOT?: TeacherWhereInput | TeacherWhereInput[]
    name?: StringFilter<"Teacher"> | string
    phone?: StringNullableFilter<"Teacher"> | string | null
    specialty?: StringNullableFilter<"Teacher"> | string | null
    createdAt?: DateTimeFilter<"Teacher"> | Date | string
    groups?: GroupListRelationFilter
  }, "id">

  export type TeacherOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    phone?: SortOrderInput | SortOrder
    specialty?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: TeacherCountOrderByAggregateInput
    _avg?: TeacherAvgOrderByAggregateInput
    _max?: TeacherMaxOrderByAggregateInput
    _min?: TeacherMinOrderByAggregateInput
    _sum?: TeacherSumOrderByAggregateInput
  }

  export type TeacherScalarWhereWithAggregatesInput = {
    AND?: TeacherScalarWhereWithAggregatesInput | TeacherScalarWhereWithAggregatesInput[]
    OR?: TeacherScalarWhereWithAggregatesInput[]
    NOT?: TeacherScalarWhereWithAggregatesInput | TeacherScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Teacher"> | number
    name?: StringWithAggregatesFilter<"Teacher"> | string
    phone?: StringNullableWithAggregatesFilter<"Teacher"> | string | null
    specialty?: StringNullableWithAggregatesFilter<"Teacher"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"Teacher"> | Date | string
  }

  export type GroupWhereInput = {
    AND?: GroupWhereInput | GroupWhereInput[]
    OR?: GroupWhereInput[]
    NOT?: GroupWhereInput | GroupWhereInput[]
    id?: IntFilter<"Group"> | number
    name?: StringFilter<"Group"> | string
    subject?: StringNullableFilter<"Group"> | string | null
    schedule?: StringNullableFilter<"Group"> | string | null
    teacherId?: IntNullableFilter<"Group"> | number | null
    createdAt?: DateTimeFilter<"Group"> | Date | string
    teacher?: XOR<TeacherNullableRelationFilter, TeacherWhereInput> | null
    students?: StudentGroupListRelationFilter
  }

  export type GroupOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    subject?: SortOrderInput | SortOrder
    schedule?: SortOrderInput | SortOrder
    teacherId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    teacher?: TeacherOrderByWithRelationInput
    students?: StudentGroupOrderByRelationAggregateInput
  }

  export type GroupWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: GroupWhereInput | GroupWhereInput[]
    OR?: GroupWhereInput[]
    NOT?: GroupWhereInput | GroupWhereInput[]
    name?: StringFilter<"Group"> | string
    subject?: StringNullableFilter<"Group"> | string | null
    schedule?: StringNullableFilter<"Group"> | string | null
    teacherId?: IntNullableFilter<"Group"> | number | null
    createdAt?: DateTimeFilter<"Group"> | Date | string
    teacher?: XOR<TeacherNullableRelationFilter, TeacherWhereInput> | null
    students?: StudentGroupListRelationFilter
  }, "id">

  export type GroupOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    subject?: SortOrderInput | SortOrder
    schedule?: SortOrderInput | SortOrder
    teacherId?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    _count?: GroupCountOrderByAggregateInput
    _avg?: GroupAvgOrderByAggregateInput
    _max?: GroupMaxOrderByAggregateInput
    _min?: GroupMinOrderByAggregateInput
    _sum?: GroupSumOrderByAggregateInput
  }

  export type GroupScalarWhereWithAggregatesInput = {
    AND?: GroupScalarWhereWithAggregatesInput | GroupScalarWhereWithAggregatesInput[]
    OR?: GroupScalarWhereWithAggregatesInput[]
    NOT?: GroupScalarWhereWithAggregatesInput | GroupScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Group"> | number
    name?: StringWithAggregatesFilter<"Group"> | string
    subject?: StringNullableWithAggregatesFilter<"Group"> | string | null
    schedule?: StringNullableWithAggregatesFilter<"Group"> | string | null
    teacherId?: IntNullableWithAggregatesFilter<"Group"> | number | null
    createdAt?: DateTimeWithAggregatesFilter<"Group"> | Date | string
  }

  export type StudentGroupWhereInput = {
    AND?: StudentGroupWhereInput | StudentGroupWhereInput[]
    OR?: StudentGroupWhereInput[]
    NOT?: StudentGroupWhereInput | StudentGroupWhereInput[]
    id?: IntFilter<"StudentGroup"> | number
    studentId?: IntFilter<"StudentGroup"> | number
    groupId?: IntFilter<"StudentGroup"> | number
    enrolledAt?: DateTimeFilter<"StudentGroup"> | Date | string
    student?: XOR<StudentRelationFilter, StudentWhereInput>
    group?: XOR<GroupRelationFilter, GroupWhereInput>
  }

  export type StudentGroupOrderByWithRelationInput = {
    id?: SortOrder
    studentId?: SortOrder
    groupId?: SortOrder
    enrolledAt?: SortOrder
    student?: StudentOrderByWithRelationInput
    group?: GroupOrderByWithRelationInput
  }

  export type StudentGroupWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    studentId_groupId?: StudentGroupStudentIdGroupIdCompoundUniqueInput
    AND?: StudentGroupWhereInput | StudentGroupWhereInput[]
    OR?: StudentGroupWhereInput[]
    NOT?: StudentGroupWhereInput | StudentGroupWhereInput[]
    studentId?: IntFilter<"StudentGroup"> | number
    groupId?: IntFilter<"StudentGroup"> | number
    enrolledAt?: DateTimeFilter<"StudentGroup"> | Date | string
    student?: XOR<StudentRelationFilter, StudentWhereInput>
    group?: XOR<GroupRelationFilter, GroupWhereInput>
  }, "id" | "studentId_groupId">

  export type StudentGroupOrderByWithAggregationInput = {
    id?: SortOrder
    studentId?: SortOrder
    groupId?: SortOrder
    enrolledAt?: SortOrder
    _count?: StudentGroupCountOrderByAggregateInput
    _avg?: StudentGroupAvgOrderByAggregateInput
    _max?: StudentGroupMaxOrderByAggregateInput
    _min?: StudentGroupMinOrderByAggregateInput
    _sum?: StudentGroupSumOrderByAggregateInput
  }

  export type StudentGroupScalarWhereWithAggregatesInput = {
    AND?: StudentGroupScalarWhereWithAggregatesInput | StudentGroupScalarWhereWithAggregatesInput[]
    OR?: StudentGroupScalarWhereWithAggregatesInput[]
    NOT?: StudentGroupScalarWhereWithAggregatesInput | StudentGroupScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"StudentGroup"> | number
    studentId?: IntWithAggregatesFilter<"StudentGroup"> | number
    groupId?: IntWithAggregatesFilter<"StudentGroup"> | number
    enrolledAt?: DateTimeWithAggregatesFilter<"StudentGroup"> | Date | string
  }

  export type AttendanceWhereInput = {
    AND?: AttendanceWhereInput | AttendanceWhereInput[]
    OR?: AttendanceWhereInput[]
    NOT?: AttendanceWhereInput | AttendanceWhereInput[]
    id?: IntFilter<"Attendance"> | number
    date?: DateTimeFilter<"Attendance"> | Date | string
    status?: StringFilter<"Attendance"> | string
    reason?: StringNullableFilter<"Attendance"> | string | null
    studentId?: IntFilter<"Attendance"> | number
    student?: XOR<StudentRelationFilter, StudentWhereInput>
  }

  export type AttendanceOrderByWithRelationInput = {
    id?: SortOrder
    date?: SortOrder
    status?: SortOrder
    reason?: SortOrderInput | SortOrder
    studentId?: SortOrder
    student?: StudentOrderByWithRelationInput
  }

  export type AttendanceWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: AttendanceWhereInput | AttendanceWhereInput[]
    OR?: AttendanceWhereInput[]
    NOT?: AttendanceWhereInput | AttendanceWhereInput[]
    date?: DateTimeFilter<"Attendance"> | Date | string
    status?: StringFilter<"Attendance"> | string
    reason?: StringNullableFilter<"Attendance"> | string | null
    studentId?: IntFilter<"Attendance"> | number
    student?: XOR<StudentRelationFilter, StudentWhereInput>
  }, "id">

  export type AttendanceOrderByWithAggregationInput = {
    id?: SortOrder
    date?: SortOrder
    status?: SortOrder
    reason?: SortOrderInput | SortOrder
    studentId?: SortOrder
    _count?: AttendanceCountOrderByAggregateInput
    _avg?: AttendanceAvgOrderByAggregateInput
    _max?: AttendanceMaxOrderByAggregateInput
    _min?: AttendanceMinOrderByAggregateInput
    _sum?: AttendanceSumOrderByAggregateInput
  }

  export type AttendanceScalarWhereWithAggregatesInput = {
    AND?: AttendanceScalarWhereWithAggregatesInput | AttendanceScalarWhereWithAggregatesInput[]
    OR?: AttendanceScalarWhereWithAggregatesInput[]
    NOT?: AttendanceScalarWhereWithAggregatesInput | AttendanceScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Attendance"> | number
    date?: DateTimeWithAggregatesFilter<"Attendance"> | Date | string
    status?: StringWithAggregatesFilter<"Attendance"> | string
    reason?: StringNullableWithAggregatesFilter<"Attendance"> | string | null
    studentId?: IntWithAggregatesFilter<"Attendance"> | number
  }

  export type MemorizationWhereInput = {
    AND?: MemorizationWhereInput | MemorizationWhereInput[]
    OR?: MemorizationWhereInput[]
    NOT?: MemorizationWhereInput | MemorizationWhereInput[]
    id?: IntFilter<"Memorization"> | number
    date?: DateTimeFilter<"Memorization"> | Date | string
    surah?: StringFilter<"Memorization"> | string
    toSurah?: StringNullableFilter<"Memorization"> | string | null
    fromAyah?: IntNullableFilter<"Memorization"> | number | null
    toAyah?: IntNullableFilter<"Memorization"> | number | null
    hizb?: StringNullableFilter<"Memorization"> | string | null
    toHizb?: StringNullableFilter<"Memorization"> | string | null
    pages?: IntNullableFilter<"Memorization"> | number | null
    isCompleted?: BoolFilter<"Memorization"> | boolean
    startDate?: DateTimeNullableFilter<"Memorization"> | Date | string | null
    endDate?: DateTimeNullableFilter<"Memorization"> | Date | string | null
    evaluation?: StringNullableFilter<"Memorization"> | string | null
    notes?: StringNullableFilter<"Memorization"> | string | null
    studentId?: IntFilter<"Memorization"> | number
    createdAt?: DateTimeFilter<"Memorization"> | Date | string
    student?: XOR<StudentRelationFilter, StudentWhereInput>
  }

  export type MemorizationOrderByWithRelationInput = {
    id?: SortOrder
    date?: SortOrder
    surah?: SortOrder
    toSurah?: SortOrderInput | SortOrder
    fromAyah?: SortOrderInput | SortOrder
    toAyah?: SortOrderInput | SortOrder
    hizb?: SortOrderInput | SortOrder
    toHizb?: SortOrderInput | SortOrder
    pages?: SortOrderInput | SortOrder
    isCompleted?: SortOrder
    startDate?: SortOrderInput | SortOrder
    endDate?: SortOrderInput | SortOrder
    evaluation?: SortOrderInput | SortOrder
    notes?: SortOrderInput | SortOrder
    studentId?: SortOrder
    createdAt?: SortOrder
    student?: StudentOrderByWithRelationInput
  }

  export type MemorizationWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: MemorizationWhereInput | MemorizationWhereInput[]
    OR?: MemorizationWhereInput[]
    NOT?: MemorizationWhereInput | MemorizationWhereInput[]
    date?: DateTimeFilter<"Memorization"> | Date | string
    surah?: StringFilter<"Memorization"> | string
    toSurah?: StringNullableFilter<"Memorization"> | string | null
    fromAyah?: IntNullableFilter<"Memorization"> | number | null
    toAyah?: IntNullableFilter<"Memorization"> | number | null
    hizb?: StringNullableFilter<"Memorization"> | string | null
    toHizb?: StringNullableFilter<"Memorization"> | string | null
    pages?: IntNullableFilter<"Memorization"> | number | null
    isCompleted?: BoolFilter<"Memorization"> | boolean
    startDate?: DateTimeNullableFilter<"Memorization"> | Date | string | null
    endDate?: DateTimeNullableFilter<"Memorization"> | Date | string | null
    evaluation?: StringNullableFilter<"Memorization"> | string | null
    notes?: StringNullableFilter<"Memorization"> | string | null
    studentId?: IntFilter<"Memorization"> | number
    createdAt?: DateTimeFilter<"Memorization"> | Date | string
    student?: XOR<StudentRelationFilter, StudentWhereInput>
  }, "id">

  export type MemorizationOrderByWithAggregationInput = {
    id?: SortOrder
    date?: SortOrder
    surah?: SortOrder
    toSurah?: SortOrderInput | SortOrder
    fromAyah?: SortOrderInput | SortOrder
    toAyah?: SortOrderInput | SortOrder
    hizb?: SortOrderInput | SortOrder
    toHizb?: SortOrderInput | SortOrder
    pages?: SortOrderInput | SortOrder
    isCompleted?: SortOrder
    startDate?: SortOrderInput | SortOrder
    endDate?: SortOrderInput | SortOrder
    evaluation?: SortOrderInput | SortOrder
    notes?: SortOrderInput | SortOrder
    studentId?: SortOrder
    createdAt?: SortOrder
    _count?: MemorizationCountOrderByAggregateInput
    _avg?: MemorizationAvgOrderByAggregateInput
    _max?: MemorizationMaxOrderByAggregateInput
    _min?: MemorizationMinOrderByAggregateInput
    _sum?: MemorizationSumOrderByAggregateInput
  }

  export type MemorizationScalarWhereWithAggregatesInput = {
    AND?: MemorizationScalarWhereWithAggregatesInput | MemorizationScalarWhereWithAggregatesInput[]
    OR?: MemorizationScalarWhereWithAggregatesInput[]
    NOT?: MemorizationScalarWhereWithAggregatesInput | MemorizationScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Memorization"> | number
    date?: DateTimeWithAggregatesFilter<"Memorization"> | Date | string
    surah?: StringWithAggregatesFilter<"Memorization"> | string
    toSurah?: StringNullableWithAggregatesFilter<"Memorization"> | string | null
    fromAyah?: IntNullableWithAggregatesFilter<"Memorization"> | number | null
    toAyah?: IntNullableWithAggregatesFilter<"Memorization"> | number | null
    hizb?: StringNullableWithAggregatesFilter<"Memorization"> | string | null
    toHizb?: StringNullableWithAggregatesFilter<"Memorization"> | string | null
    pages?: IntNullableWithAggregatesFilter<"Memorization"> | number | null
    isCompleted?: BoolWithAggregatesFilter<"Memorization"> | boolean
    startDate?: DateTimeNullableWithAggregatesFilter<"Memorization"> | Date | string | null
    endDate?: DateTimeNullableWithAggregatesFilter<"Memorization"> | Date | string | null
    evaluation?: StringNullableWithAggregatesFilter<"Memorization"> | string | null
    notes?: StringNullableWithAggregatesFilter<"Memorization"> | string | null
    studentId?: IntWithAggregatesFilter<"Memorization"> | number
    createdAt?: DateTimeWithAggregatesFilter<"Memorization"> | Date | string
  }

  export type CertificateWhereInput = {
    AND?: CertificateWhereInput | CertificateWhereInput[]
    OR?: CertificateWhereInput[]
    NOT?: CertificateWhereInput | CertificateWhereInput[]
    id?: IntFilter<"Certificate"> | number
    title?: StringFilter<"Certificate"> | string
    description?: StringNullableFilter<"Certificate"> | string | null
    issuedAt?: DateTimeFilter<"Certificate"> | Date | string
    hizbNumber?: IntNullableFilter<"Certificate"> | number | null
    isFullQuran?: BoolFilter<"Certificate"> | boolean
    showDescription?: BoolFilter<"Certificate"> | boolean
    showHizb?: BoolFilter<"Certificate"> | boolean
    showType?: BoolFilter<"Certificate"> | boolean
    studentId?: IntFilter<"Certificate"> | number
    student?: XOR<StudentRelationFilter, StudentWhereInput>
  }

  export type CertificateOrderByWithRelationInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrderInput | SortOrder
    issuedAt?: SortOrder
    hizbNumber?: SortOrderInput | SortOrder
    isFullQuran?: SortOrder
    showDescription?: SortOrder
    showHizb?: SortOrder
    showType?: SortOrder
    studentId?: SortOrder
    student?: StudentOrderByWithRelationInput
  }

  export type CertificateWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: CertificateWhereInput | CertificateWhereInput[]
    OR?: CertificateWhereInput[]
    NOT?: CertificateWhereInput | CertificateWhereInput[]
    title?: StringFilter<"Certificate"> | string
    description?: StringNullableFilter<"Certificate"> | string | null
    issuedAt?: DateTimeFilter<"Certificate"> | Date | string
    hizbNumber?: IntNullableFilter<"Certificate"> | number | null
    isFullQuran?: BoolFilter<"Certificate"> | boolean
    showDescription?: BoolFilter<"Certificate"> | boolean
    showHizb?: BoolFilter<"Certificate"> | boolean
    showType?: BoolFilter<"Certificate"> | boolean
    studentId?: IntFilter<"Certificate"> | number
    student?: XOR<StudentRelationFilter, StudentWhereInput>
  }, "id">

  export type CertificateOrderByWithAggregationInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrderInput | SortOrder
    issuedAt?: SortOrder
    hizbNumber?: SortOrderInput | SortOrder
    isFullQuran?: SortOrder
    showDescription?: SortOrder
    showHizb?: SortOrder
    showType?: SortOrder
    studentId?: SortOrder
    _count?: CertificateCountOrderByAggregateInput
    _avg?: CertificateAvgOrderByAggregateInput
    _max?: CertificateMaxOrderByAggregateInput
    _min?: CertificateMinOrderByAggregateInput
    _sum?: CertificateSumOrderByAggregateInput
  }

  export type CertificateScalarWhereWithAggregatesInput = {
    AND?: CertificateScalarWhereWithAggregatesInput | CertificateScalarWhereWithAggregatesInput[]
    OR?: CertificateScalarWhereWithAggregatesInput[]
    NOT?: CertificateScalarWhereWithAggregatesInput | CertificateScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Certificate"> | number
    title?: StringWithAggregatesFilter<"Certificate"> | string
    description?: StringNullableWithAggregatesFilter<"Certificate"> | string | null
    issuedAt?: DateTimeWithAggregatesFilter<"Certificate"> | Date | string
    hizbNumber?: IntNullableWithAggregatesFilter<"Certificate"> | number | null
    isFullQuran?: BoolWithAggregatesFilter<"Certificate"> | boolean
    showDescription?: BoolWithAggregatesFilter<"Certificate"> | boolean
    showHizb?: BoolWithAggregatesFilter<"Certificate"> | boolean
    showType?: BoolWithAggregatesFilter<"Certificate"> | boolean
    studentId?: IntWithAggregatesFilter<"Certificate"> | number
  }

  export type LibraryItemWhereInput = {
    AND?: LibraryItemWhereInput | LibraryItemWhereInput[]
    OR?: LibraryItemWhereInput[]
    NOT?: LibraryItemWhereInput | LibraryItemWhereInput[]
    id?: IntFilter<"LibraryItem"> | number
    title?: StringFilter<"LibraryItem"> | string
    type?: StringFilter<"LibraryItem"> | string
    category?: StringFilter<"LibraryItem"> | string
    filePath?: StringFilter<"LibraryItem"> | string
    createdAt?: DateTimeFilter<"LibraryItem"> | Date | string
  }

  export type LibraryItemOrderByWithRelationInput = {
    id?: SortOrder
    title?: SortOrder
    type?: SortOrder
    category?: SortOrder
    filePath?: SortOrder
    createdAt?: SortOrder
  }

  export type LibraryItemWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: LibraryItemWhereInput | LibraryItemWhereInput[]
    OR?: LibraryItemWhereInput[]
    NOT?: LibraryItemWhereInput | LibraryItemWhereInput[]
    title?: StringFilter<"LibraryItem"> | string
    type?: StringFilter<"LibraryItem"> | string
    category?: StringFilter<"LibraryItem"> | string
    filePath?: StringFilter<"LibraryItem"> | string
    createdAt?: DateTimeFilter<"LibraryItem"> | Date | string
  }, "id">

  export type LibraryItemOrderByWithAggregationInput = {
    id?: SortOrder
    title?: SortOrder
    type?: SortOrder
    category?: SortOrder
    filePath?: SortOrder
    createdAt?: SortOrder
    _count?: LibraryItemCountOrderByAggregateInput
    _avg?: LibraryItemAvgOrderByAggregateInput
    _max?: LibraryItemMaxOrderByAggregateInput
    _min?: LibraryItemMinOrderByAggregateInput
    _sum?: LibraryItemSumOrderByAggregateInput
  }

  export type LibraryItemScalarWhereWithAggregatesInput = {
    AND?: LibraryItemScalarWhereWithAggregatesInput | LibraryItemScalarWhereWithAggregatesInput[]
    OR?: LibraryItemScalarWhereWithAggregatesInput[]
    NOT?: LibraryItemScalarWhereWithAggregatesInput | LibraryItemScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"LibraryItem"> | number
    title?: StringWithAggregatesFilter<"LibraryItem"> | string
    type?: StringWithAggregatesFilter<"LibraryItem"> | string
    category?: StringWithAggregatesFilter<"LibraryItem"> | string
    filePath?: StringWithAggregatesFilter<"LibraryItem"> | string
    createdAt?: DateTimeWithAggregatesFilter<"LibraryItem"> | Date | string
  }

  export type SchoolSettingsWhereInput = {
    AND?: SchoolSettingsWhereInput | SchoolSettingsWhereInput[]
    OR?: SchoolSettingsWhereInput[]
    NOT?: SchoolSettingsWhereInput | SchoolSettingsWhereInput[]
    id?: IntFilter<"SchoolSettings"> | number
    schoolName?: StringFilter<"SchoolSettings"> | string
    schoolAddress?: StringNullableFilter<"SchoolSettings"> | string | null
    schoolPhone?: StringNullableFilter<"SchoolSettings"> | string | null
    schoolLogo?: StringNullableFilter<"SchoolSettings"> | string | null
    evaluationSystem?: StringFilter<"SchoolSettings"> | string
    certificateRules?: StringNullableFilter<"SchoolSettings"> | string | null
    createdAt?: DateTimeFilter<"SchoolSettings"> | Date | string
    updatedAt?: DateTimeFilter<"SchoolSettings"> | Date | string
  }

  export type SchoolSettingsOrderByWithRelationInput = {
    id?: SortOrder
    schoolName?: SortOrder
    schoolAddress?: SortOrderInput | SortOrder
    schoolPhone?: SortOrderInput | SortOrder
    schoolLogo?: SortOrderInput | SortOrder
    evaluationSystem?: SortOrder
    certificateRules?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SchoolSettingsWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: SchoolSettingsWhereInput | SchoolSettingsWhereInput[]
    OR?: SchoolSettingsWhereInput[]
    NOT?: SchoolSettingsWhereInput | SchoolSettingsWhereInput[]
    schoolName?: StringFilter<"SchoolSettings"> | string
    schoolAddress?: StringNullableFilter<"SchoolSettings"> | string | null
    schoolPhone?: StringNullableFilter<"SchoolSettings"> | string | null
    schoolLogo?: StringNullableFilter<"SchoolSettings"> | string | null
    evaluationSystem?: StringFilter<"SchoolSettings"> | string
    certificateRules?: StringNullableFilter<"SchoolSettings"> | string | null
    createdAt?: DateTimeFilter<"SchoolSettings"> | Date | string
    updatedAt?: DateTimeFilter<"SchoolSettings"> | Date | string
  }, "id">

  export type SchoolSettingsOrderByWithAggregationInput = {
    id?: SortOrder
    schoolName?: SortOrder
    schoolAddress?: SortOrderInput | SortOrder
    schoolPhone?: SortOrderInput | SortOrder
    schoolLogo?: SortOrderInput | SortOrder
    evaluationSystem?: SortOrder
    certificateRules?: SortOrderInput | SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: SchoolSettingsCountOrderByAggregateInput
    _avg?: SchoolSettingsAvgOrderByAggregateInput
    _max?: SchoolSettingsMaxOrderByAggregateInput
    _min?: SchoolSettingsMinOrderByAggregateInput
    _sum?: SchoolSettingsSumOrderByAggregateInput
  }

  export type SchoolSettingsScalarWhereWithAggregatesInput = {
    AND?: SchoolSettingsScalarWhereWithAggregatesInput | SchoolSettingsScalarWhereWithAggregatesInput[]
    OR?: SchoolSettingsScalarWhereWithAggregatesInput[]
    NOT?: SchoolSettingsScalarWhereWithAggregatesInput | SchoolSettingsScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"SchoolSettings"> | number
    schoolName?: StringWithAggregatesFilter<"SchoolSettings"> | string
    schoolAddress?: StringNullableWithAggregatesFilter<"SchoolSettings"> | string | null
    schoolPhone?: StringNullableWithAggregatesFilter<"SchoolSettings"> | string | null
    schoolLogo?: StringNullableWithAggregatesFilter<"SchoolSettings"> | string | null
    evaluationSystem?: StringWithAggregatesFilter<"SchoolSettings"> | string
    certificateRules?: StringNullableWithAggregatesFilter<"SchoolSettings"> | string | null
    createdAt?: DateTimeWithAggregatesFilter<"SchoolSettings"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"SchoolSettings"> | Date | string
  }

  export type CategoryWhereInput = {
    AND?: CategoryWhereInput | CategoryWhereInput[]
    OR?: CategoryWhereInput[]
    NOT?: CategoryWhereInput | CategoryWhereInput[]
    id?: IntFilter<"Category"> | number
    name?: StringFilter<"Category"> | string
    createdAt?: DateTimeFilter<"Category"> | Date | string
  }

  export type CategoryOrderByWithRelationInput = {
    id?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
  }

  export type CategoryWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    name?: string
    AND?: CategoryWhereInput | CategoryWhereInput[]
    OR?: CategoryWhereInput[]
    NOT?: CategoryWhereInput | CategoryWhereInput[]
    createdAt?: DateTimeFilter<"Category"> | Date | string
  }, "id" | "name">

  export type CategoryOrderByWithAggregationInput = {
    id?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
    _count?: CategoryCountOrderByAggregateInput
    _avg?: CategoryAvgOrderByAggregateInput
    _max?: CategoryMaxOrderByAggregateInput
    _min?: CategoryMinOrderByAggregateInput
    _sum?: CategorySumOrderByAggregateInput
  }

  export type CategoryScalarWhereWithAggregatesInput = {
    AND?: CategoryScalarWhereWithAggregatesInput | CategoryScalarWhereWithAggregatesInput[]
    OR?: CategoryScalarWhereWithAggregatesInput[]
    NOT?: CategoryScalarWhereWithAggregatesInput | CategoryScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"Category"> | number
    name?: StringWithAggregatesFilter<"Category"> | string
    createdAt?: DateTimeWithAggregatesFilter<"Category"> | Date | string
  }

  export type MemorizationPlanWhereInput = {
    AND?: MemorizationPlanWhereInput | MemorizationPlanWhereInput[]
    OR?: MemorizationPlanWhereInput[]
    NOT?: MemorizationPlanWhereInput | MemorizationPlanWhereInput[]
    id?: IntFilter<"MemorizationPlan"> | number
    title?: StringFilter<"MemorizationPlan"> | string
    description?: StringNullableFilter<"MemorizationPlan"> | string | null
    targetSurah?: StringNullableFilter<"MemorizationPlan"> | string | null
    targetToSurah?: StringNullableFilter<"MemorizationPlan"> | string | null
    targetFromAyah?: IntNullableFilter<"MemorizationPlan"> | number | null
    targetToAyah?: IntNullableFilter<"MemorizationPlan"> | number | null
    targetHizb?: StringNullableFilter<"MemorizationPlan"> | string | null
    targetToHizb?: StringNullableFilter<"MemorizationPlan"> | string | null
    targetPages?: IntNullableFilter<"MemorizationPlan"> | number | null
    startDate?: DateTimeFilter<"MemorizationPlan"> | Date | string
    deadline?: DateTimeFilter<"MemorizationPlan"> | Date | string
    status?: StringFilter<"MemorizationPlan"> | string
    progress?: IntFilter<"MemorizationPlan"> | number
    notes?: StringNullableFilter<"MemorizationPlan"> | string | null
    studentId?: IntFilter<"MemorizationPlan"> | number
    createdAt?: DateTimeFilter<"MemorizationPlan"> | Date | string
    updatedAt?: DateTimeFilter<"MemorizationPlan"> | Date | string
    student?: XOR<StudentRelationFilter, StudentWhereInput>
  }

  export type MemorizationPlanOrderByWithRelationInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrderInput | SortOrder
    targetSurah?: SortOrderInput | SortOrder
    targetToSurah?: SortOrderInput | SortOrder
    targetFromAyah?: SortOrderInput | SortOrder
    targetToAyah?: SortOrderInput | SortOrder
    targetHizb?: SortOrderInput | SortOrder
    targetToHizb?: SortOrderInput | SortOrder
    targetPages?: SortOrderInput | SortOrder
    startDate?: SortOrder
    deadline?: SortOrder
    status?: SortOrder
    progress?: SortOrder
    notes?: SortOrderInput | SortOrder
    studentId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    student?: StudentOrderByWithRelationInput
  }

  export type MemorizationPlanWhereUniqueInput = Prisma.AtLeast<{
    id?: number
    AND?: MemorizationPlanWhereInput | MemorizationPlanWhereInput[]
    OR?: MemorizationPlanWhereInput[]
    NOT?: MemorizationPlanWhereInput | MemorizationPlanWhereInput[]
    title?: StringFilter<"MemorizationPlan"> | string
    description?: StringNullableFilter<"MemorizationPlan"> | string | null
    targetSurah?: StringNullableFilter<"MemorizationPlan"> | string | null
    targetToSurah?: StringNullableFilter<"MemorizationPlan"> | string | null
    targetFromAyah?: IntNullableFilter<"MemorizationPlan"> | number | null
    targetToAyah?: IntNullableFilter<"MemorizationPlan"> | number | null
    targetHizb?: StringNullableFilter<"MemorizationPlan"> | string | null
    targetToHizb?: StringNullableFilter<"MemorizationPlan"> | string | null
    targetPages?: IntNullableFilter<"MemorizationPlan"> | number | null
    startDate?: DateTimeFilter<"MemorizationPlan"> | Date | string
    deadline?: DateTimeFilter<"MemorizationPlan"> | Date | string
    status?: StringFilter<"MemorizationPlan"> | string
    progress?: IntFilter<"MemorizationPlan"> | number
    notes?: StringNullableFilter<"MemorizationPlan"> | string | null
    studentId?: IntFilter<"MemorizationPlan"> | number
    createdAt?: DateTimeFilter<"MemorizationPlan"> | Date | string
    updatedAt?: DateTimeFilter<"MemorizationPlan"> | Date | string
    student?: XOR<StudentRelationFilter, StudentWhereInput>
  }, "id">

  export type MemorizationPlanOrderByWithAggregationInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrderInput | SortOrder
    targetSurah?: SortOrderInput | SortOrder
    targetToSurah?: SortOrderInput | SortOrder
    targetFromAyah?: SortOrderInput | SortOrder
    targetToAyah?: SortOrderInput | SortOrder
    targetHizb?: SortOrderInput | SortOrder
    targetToHizb?: SortOrderInput | SortOrder
    targetPages?: SortOrderInput | SortOrder
    startDate?: SortOrder
    deadline?: SortOrder
    status?: SortOrder
    progress?: SortOrder
    notes?: SortOrderInput | SortOrder
    studentId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
    _count?: MemorizationPlanCountOrderByAggregateInput
    _avg?: MemorizationPlanAvgOrderByAggregateInput
    _max?: MemorizationPlanMaxOrderByAggregateInput
    _min?: MemorizationPlanMinOrderByAggregateInput
    _sum?: MemorizationPlanSumOrderByAggregateInput
  }

  export type MemorizationPlanScalarWhereWithAggregatesInput = {
    AND?: MemorizationPlanScalarWhereWithAggregatesInput | MemorizationPlanScalarWhereWithAggregatesInput[]
    OR?: MemorizationPlanScalarWhereWithAggregatesInput[]
    NOT?: MemorizationPlanScalarWhereWithAggregatesInput | MemorizationPlanScalarWhereWithAggregatesInput[]
    id?: IntWithAggregatesFilter<"MemorizationPlan"> | number
    title?: StringWithAggregatesFilter<"MemorizationPlan"> | string
    description?: StringNullableWithAggregatesFilter<"MemorizationPlan"> | string | null
    targetSurah?: StringNullableWithAggregatesFilter<"MemorizationPlan"> | string | null
    targetToSurah?: StringNullableWithAggregatesFilter<"MemorizationPlan"> | string | null
    targetFromAyah?: IntNullableWithAggregatesFilter<"MemorizationPlan"> | number | null
    targetToAyah?: IntNullableWithAggregatesFilter<"MemorizationPlan"> | number | null
    targetHizb?: StringNullableWithAggregatesFilter<"MemorizationPlan"> | string | null
    targetToHizb?: StringNullableWithAggregatesFilter<"MemorizationPlan"> | string | null
    targetPages?: IntNullableWithAggregatesFilter<"MemorizationPlan"> | number | null
    startDate?: DateTimeWithAggregatesFilter<"MemorizationPlan"> | Date | string
    deadline?: DateTimeWithAggregatesFilter<"MemorizationPlan"> | Date | string
    status?: StringWithAggregatesFilter<"MemorizationPlan"> | string
    progress?: IntWithAggregatesFilter<"MemorizationPlan"> | number
    notes?: StringNullableWithAggregatesFilter<"MemorizationPlan"> | string | null
    studentId?: IntWithAggregatesFilter<"MemorizationPlan"> | number
    createdAt?: DateTimeWithAggregatesFilter<"MemorizationPlan"> | Date | string
    updatedAt?: DateTimeWithAggregatesFilter<"MemorizationPlan"> | Date | string
  }

  export type StudentCreateInput = {
    uid?: string | null
    firstName: string
    lastName: string
    birthDate?: Date | string | null
    phone?: string | null
    address?: string | null
    guardian?: string | null
    photo?: string | null
    enrolledAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    groups?: StudentGroupCreateNestedManyWithoutStudentInput
    attendances?: AttendanceCreateNestedManyWithoutStudentInput
    memorization?: MemorizationCreateNestedManyWithoutStudentInput
    certificates?: CertificateCreateNestedManyWithoutStudentInput
    memorizationPlans?: MemorizationPlanCreateNestedManyWithoutStudentInput
    documents?: StudentDocumentCreateNestedManyWithoutStudentInput
  }

  export type StudentUncheckedCreateInput = {
    id?: number
    uid?: string | null
    firstName: string
    lastName: string
    birthDate?: Date | string | null
    phone?: string | null
    address?: string | null
    guardian?: string | null
    photo?: string | null
    enrolledAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    groups?: StudentGroupUncheckedCreateNestedManyWithoutStudentInput
    attendances?: AttendanceUncheckedCreateNestedManyWithoutStudentInput
    memorization?: MemorizationUncheckedCreateNestedManyWithoutStudentInput
    certificates?: CertificateUncheckedCreateNestedManyWithoutStudentInput
    memorizationPlans?: MemorizationPlanUncheckedCreateNestedManyWithoutStudentInput
    documents?: StudentDocumentUncheckedCreateNestedManyWithoutStudentInput
  }

  export type StudentUpdateInput = {
    uid?: NullableStringFieldUpdateOperationsInput | string | null
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    birthDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    guardian?: NullableStringFieldUpdateOperationsInput | string | null
    photo?: NullableStringFieldUpdateOperationsInput | string | null
    enrolledAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    groups?: StudentGroupUpdateManyWithoutStudentNestedInput
    attendances?: AttendanceUpdateManyWithoutStudentNestedInput
    memorization?: MemorizationUpdateManyWithoutStudentNestedInput
    certificates?: CertificateUpdateManyWithoutStudentNestedInput
    memorizationPlans?: MemorizationPlanUpdateManyWithoutStudentNestedInput
    documents?: StudentDocumentUpdateManyWithoutStudentNestedInput
  }

  export type StudentUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    uid?: NullableStringFieldUpdateOperationsInput | string | null
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    birthDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    guardian?: NullableStringFieldUpdateOperationsInput | string | null
    photo?: NullableStringFieldUpdateOperationsInput | string | null
    enrolledAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    groups?: StudentGroupUncheckedUpdateManyWithoutStudentNestedInput
    attendances?: AttendanceUncheckedUpdateManyWithoutStudentNestedInput
    memorization?: MemorizationUncheckedUpdateManyWithoutStudentNestedInput
    certificates?: CertificateUncheckedUpdateManyWithoutStudentNestedInput
    memorizationPlans?: MemorizationPlanUncheckedUpdateManyWithoutStudentNestedInput
    documents?: StudentDocumentUncheckedUpdateManyWithoutStudentNestedInput
  }

  export type StudentCreateManyInput = {
    id?: number
    uid?: string | null
    firstName: string
    lastName: string
    birthDate?: Date | string | null
    phone?: string | null
    address?: string | null
    guardian?: string | null
    photo?: string | null
    enrolledAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type StudentUpdateManyMutationInput = {
    uid?: NullableStringFieldUpdateOperationsInput | string | null
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    birthDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    guardian?: NullableStringFieldUpdateOperationsInput | string | null
    photo?: NullableStringFieldUpdateOperationsInput | string | null
    enrolledAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StudentUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    uid?: NullableStringFieldUpdateOperationsInput | string | null
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    birthDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    guardian?: NullableStringFieldUpdateOperationsInput | string | null
    photo?: NullableStringFieldUpdateOperationsInput | string | null
    enrolledAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StudentDocumentCreateInput = {
    title: string
    filePath: string
    fileType: string
    createdAt?: Date | string
    student: StudentCreateNestedOneWithoutDocumentsInput
  }

  export type StudentDocumentUncheckedCreateInput = {
    id?: number
    title: string
    filePath: string
    fileType: string
    studentId: number
    createdAt?: Date | string
  }

  export type StudentDocumentUpdateInput = {
    title?: StringFieldUpdateOperationsInput | string
    filePath?: StringFieldUpdateOperationsInput | string
    fileType?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    student?: StudentUpdateOneRequiredWithoutDocumentsNestedInput
  }

  export type StudentDocumentUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    filePath?: StringFieldUpdateOperationsInput | string
    fileType?: StringFieldUpdateOperationsInput | string
    studentId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StudentDocumentCreateManyInput = {
    id?: number
    title: string
    filePath: string
    fileType: string
    studentId: number
    createdAt?: Date | string
  }

  export type StudentDocumentUpdateManyMutationInput = {
    title?: StringFieldUpdateOperationsInput | string
    filePath?: StringFieldUpdateOperationsInput | string
    fileType?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StudentDocumentUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    filePath?: StringFieldUpdateOperationsInput | string
    fileType?: StringFieldUpdateOperationsInput | string
    studentId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TeacherCreateInput = {
    name: string
    phone?: string | null
    specialty?: string | null
    createdAt?: Date | string
    groups?: GroupCreateNestedManyWithoutTeacherInput
  }

  export type TeacherUncheckedCreateInput = {
    id?: number
    name: string
    phone?: string | null
    specialty?: string | null
    createdAt?: Date | string
    groups?: GroupUncheckedCreateNestedManyWithoutTeacherInput
  }

  export type TeacherUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    specialty?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    groups?: GroupUpdateManyWithoutTeacherNestedInput
  }

  export type TeacherUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    specialty?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    groups?: GroupUncheckedUpdateManyWithoutTeacherNestedInput
  }

  export type TeacherCreateManyInput = {
    id?: number
    name: string
    phone?: string | null
    specialty?: string | null
    createdAt?: Date | string
  }

  export type TeacherUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    specialty?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TeacherUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    specialty?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GroupCreateInput = {
    name: string
    subject?: string | null
    schedule?: string | null
    createdAt?: Date | string
    teacher?: TeacherCreateNestedOneWithoutGroupsInput
    students?: StudentGroupCreateNestedManyWithoutGroupInput
  }

  export type GroupUncheckedCreateInput = {
    id?: number
    name: string
    subject?: string | null
    schedule?: string | null
    teacherId?: number | null
    createdAt?: Date | string
    students?: StudentGroupUncheckedCreateNestedManyWithoutGroupInput
  }

  export type GroupUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    subject?: NullableStringFieldUpdateOperationsInput | string | null
    schedule?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    teacher?: TeacherUpdateOneWithoutGroupsNestedInput
    students?: StudentGroupUpdateManyWithoutGroupNestedInput
  }

  export type GroupUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    subject?: NullableStringFieldUpdateOperationsInput | string | null
    schedule?: NullableStringFieldUpdateOperationsInput | string | null
    teacherId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    students?: StudentGroupUncheckedUpdateManyWithoutGroupNestedInput
  }

  export type GroupCreateManyInput = {
    id?: number
    name: string
    subject?: string | null
    schedule?: string | null
    teacherId?: number | null
    createdAt?: Date | string
  }

  export type GroupUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    subject?: NullableStringFieldUpdateOperationsInput | string | null
    schedule?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GroupUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    subject?: NullableStringFieldUpdateOperationsInput | string | null
    schedule?: NullableStringFieldUpdateOperationsInput | string | null
    teacherId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StudentGroupCreateInput = {
    enrolledAt?: Date | string
    student: StudentCreateNestedOneWithoutGroupsInput
    group: GroupCreateNestedOneWithoutStudentsInput
  }

  export type StudentGroupUncheckedCreateInput = {
    id?: number
    studentId: number
    groupId: number
    enrolledAt?: Date | string
  }

  export type StudentGroupUpdateInput = {
    enrolledAt?: DateTimeFieldUpdateOperationsInput | Date | string
    student?: StudentUpdateOneRequiredWithoutGroupsNestedInput
    group?: GroupUpdateOneRequiredWithoutStudentsNestedInput
  }

  export type StudentGroupUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    studentId?: IntFieldUpdateOperationsInput | number
    groupId?: IntFieldUpdateOperationsInput | number
    enrolledAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StudentGroupCreateManyInput = {
    id?: number
    studentId: number
    groupId: number
    enrolledAt?: Date | string
  }

  export type StudentGroupUpdateManyMutationInput = {
    enrolledAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StudentGroupUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    studentId?: IntFieldUpdateOperationsInput | number
    groupId?: IntFieldUpdateOperationsInput | number
    enrolledAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AttendanceCreateInput = {
    date: Date | string
    status: string
    reason?: string | null
    student: StudentCreateNestedOneWithoutAttendancesInput
  }

  export type AttendanceUncheckedCreateInput = {
    id?: number
    date: Date | string
    status: string
    reason?: string | null
    studentId: number
  }

  export type AttendanceUpdateInput = {
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    student?: StudentUpdateOneRequiredWithoutAttendancesNestedInput
  }

  export type AttendanceUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    studentId?: IntFieldUpdateOperationsInput | number
  }

  export type AttendanceCreateManyInput = {
    id?: number
    date: Date | string
    status: string
    reason?: string | null
    studentId: number
  }

  export type AttendanceUpdateManyMutationInput = {
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    reason?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type AttendanceUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    reason?: NullableStringFieldUpdateOperationsInput | string | null
    studentId?: IntFieldUpdateOperationsInput | number
  }

  export type MemorizationCreateInput = {
    date?: Date | string
    surah: string
    toSurah?: string | null
    fromAyah?: number | null
    toAyah?: number | null
    hizb?: string | null
    toHizb?: string | null
    pages?: number | null
    isCompleted?: boolean
    startDate?: Date | string | null
    endDate?: Date | string | null
    evaluation?: string | null
    notes?: string | null
    createdAt?: Date | string
    student: StudentCreateNestedOneWithoutMemorizationInput
  }

  export type MemorizationUncheckedCreateInput = {
    id?: number
    date?: Date | string
    surah: string
    toSurah?: string | null
    fromAyah?: number | null
    toAyah?: number | null
    hizb?: string | null
    toHizb?: string | null
    pages?: number | null
    isCompleted?: boolean
    startDate?: Date | string | null
    endDate?: Date | string | null
    evaluation?: string | null
    notes?: string | null
    studentId: number
    createdAt?: Date | string
  }

  export type MemorizationUpdateInput = {
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    surah?: StringFieldUpdateOperationsInput | string
    toSurah?: NullableStringFieldUpdateOperationsInput | string | null
    fromAyah?: NullableIntFieldUpdateOperationsInput | number | null
    toAyah?: NullableIntFieldUpdateOperationsInput | number | null
    hizb?: NullableStringFieldUpdateOperationsInput | string | null
    toHizb?: NullableStringFieldUpdateOperationsInput | string | null
    pages?: NullableIntFieldUpdateOperationsInput | number | null
    isCompleted?: BoolFieldUpdateOperationsInput | boolean
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    evaluation?: NullableStringFieldUpdateOperationsInput | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    student?: StudentUpdateOneRequiredWithoutMemorizationNestedInput
  }

  export type MemorizationUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    surah?: StringFieldUpdateOperationsInput | string
    toSurah?: NullableStringFieldUpdateOperationsInput | string | null
    fromAyah?: NullableIntFieldUpdateOperationsInput | number | null
    toAyah?: NullableIntFieldUpdateOperationsInput | number | null
    hizb?: NullableStringFieldUpdateOperationsInput | string | null
    toHizb?: NullableStringFieldUpdateOperationsInput | string | null
    pages?: NullableIntFieldUpdateOperationsInput | number | null
    isCompleted?: BoolFieldUpdateOperationsInput | boolean
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    evaluation?: NullableStringFieldUpdateOperationsInput | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    studentId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MemorizationCreateManyInput = {
    id?: number
    date?: Date | string
    surah: string
    toSurah?: string | null
    fromAyah?: number | null
    toAyah?: number | null
    hizb?: string | null
    toHizb?: string | null
    pages?: number | null
    isCompleted?: boolean
    startDate?: Date | string | null
    endDate?: Date | string | null
    evaluation?: string | null
    notes?: string | null
    studentId: number
    createdAt?: Date | string
  }

  export type MemorizationUpdateManyMutationInput = {
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    surah?: StringFieldUpdateOperationsInput | string
    toSurah?: NullableStringFieldUpdateOperationsInput | string | null
    fromAyah?: NullableIntFieldUpdateOperationsInput | number | null
    toAyah?: NullableIntFieldUpdateOperationsInput | number | null
    hizb?: NullableStringFieldUpdateOperationsInput | string | null
    toHizb?: NullableStringFieldUpdateOperationsInput | string | null
    pages?: NullableIntFieldUpdateOperationsInput | number | null
    isCompleted?: BoolFieldUpdateOperationsInput | boolean
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    evaluation?: NullableStringFieldUpdateOperationsInput | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MemorizationUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    surah?: StringFieldUpdateOperationsInput | string
    toSurah?: NullableStringFieldUpdateOperationsInput | string | null
    fromAyah?: NullableIntFieldUpdateOperationsInput | number | null
    toAyah?: NullableIntFieldUpdateOperationsInput | number | null
    hizb?: NullableStringFieldUpdateOperationsInput | string | null
    toHizb?: NullableStringFieldUpdateOperationsInput | string | null
    pages?: NullableIntFieldUpdateOperationsInput | number | null
    isCompleted?: BoolFieldUpdateOperationsInput | boolean
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    evaluation?: NullableStringFieldUpdateOperationsInput | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    studentId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CertificateCreateInput = {
    title: string
    description?: string | null
    issuedAt?: Date | string
    hizbNumber?: number | null
    isFullQuran?: boolean
    showDescription?: boolean
    showHizb?: boolean
    showType?: boolean
    student: StudentCreateNestedOneWithoutCertificatesInput
  }

  export type CertificateUncheckedCreateInput = {
    id?: number
    title: string
    description?: string | null
    issuedAt?: Date | string
    hizbNumber?: number | null
    isFullQuran?: boolean
    showDescription?: boolean
    showHizb?: boolean
    showType?: boolean
    studentId: number
  }

  export type CertificateUpdateInput = {
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    issuedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    hizbNumber?: NullableIntFieldUpdateOperationsInput | number | null
    isFullQuran?: BoolFieldUpdateOperationsInput | boolean
    showDescription?: BoolFieldUpdateOperationsInput | boolean
    showHizb?: BoolFieldUpdateOperationsInput | boolean
    showType?: BoolFieldUpdateOperationsInput | boolean
    student?: StudentUpdateOneRequiredWithoutCertificatesNestedInput
  }

  export type CertificateUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    issuedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    hizbNumber?: NullableIntFieldUpdateOperationsInput | number | null
    isFullQuran?: BoolFieldUpdateOperationsInput | boolean
    showDescription?: BoolFieldUpdateOperationsInput | boolean
    showHizb?: BoolFieldUpdateOperationsInput | boolean
    showType?: BoolFieldUpdateOperationsInput | boolean
    studentId?: IntFieldUpdateOperationsInput | number
  }

  export type CertificateCreateManyInput = {
    id?: number
    title: string
    description?: string | null
    issuedAt?: Date | string
    hizbNumber?: number | null
    isFullQuran?: boolean
    showDescription?: boolean
    showHizb?: boolean
    showType?: boolean
    studentId: number
  }

  export type CertificateUpdateManyMutationInput = {
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    issuedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    hizbNumber?: NullableIntFieldUpdateOperationsInput | number | null
    isFullQuran?: BoolFieldUpdateOperationsInput | boolean
    showDescription?: BoolFieldUpdateOperationsInput | boolean
    showHizb?: BoolFieldUpdateOperationsInput | boolean
    showType?: BoolFieldUpdateOperationsInput | boolean
  }

  export type CertificateUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    issuedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    hizbNumber?: NullableIntFieldUpdateOperationsInput | number | null
    isFullQuran?: BoolFieldUpdateOperationsInput | boolean
    showDescription?: BoolFieldUpdateOperationsInput | boolean
    showHizb?: BoolFieldUpdateOperationsInput | boolean
    showType?: BoolFieldUpdateOperationsInput | boolean
    studentId?: IntFieldUpdateOperationsInput | number
  }

  export type LibraryItemCreateInput = {
    title: string
    type: string
    category: string
    filePath: string
    createdAt?: Date | string
  }

  export type LibraryItemUncheckedCreateInput = {
    id?: number
    title: string
    type: string
    category: string
    filePath: string
    createdAt?: Date | string
  }

  export type LibraryItemUpdateInput = {
    title?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    filePath?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LibraryItemUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    filePath?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LibraryItemCreateManyInput = {
    id?: number
    title: string
    type: string
    category: string
    filePath: string
    createdAt?: Date | string
  }

  export type LibraryItemUpdateManyMutationInput = {
    title?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    filePath?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type LibraryItemUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    type?: StringFieldUpdateOperationsInput | string
    category?: StringFieldUpdateOperationsInput | string
    filePath?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SchoolSettingsCreateInput = {
    schoolName?: string
    schoolAddress?: string | null
    schoolPhone?: string | null
    schoolLogo?: string | null
    evaluationSystem?: string
    certificateRules?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SchoolSettingsUncheckedCreateInput = {
    id?: number
    schoolName?: string
    schoolAddress?: string | null
    schoolPhone?: string | null
    schoolLogo?: string | null
    evaluationSystem?: string
    certificateRules?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SchoolSettingsUpdateInput = {
    schoolName?: StringFieldUpdateOperationsInput | string
    schoolAddress?: NullableStringFieldUpdateOperationsInput | string | null
    schoolPhone?: NullableStringFieldUpdateOperationsInput | string | null
    schoolLogo?: NullableStringFieldUpdateOperationsInput | string | null
    evaluationSystem?: StringFieldUpdateOperationsInput | string
    certificateRules?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SchoolSettingsUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    schoolName?: StringFieldUpdateOperationsInput | string
    schoolAddress?: NullableStringFieldUpdateOperationsInput | string | null
    schoolPhone?: NullableStringFieldUpdateOperationsInput | string | null
    schoolLogo?: NullableStringFieldUpdateOperationsInput | string | null
    evaluationSystem?: StringFieldUpdateOperationsInput | string
    certificateRules?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SchoolSettingsCreateManyInput = {
    id?: number
    schoolName?: string
    schoolAddress?: string | null
    schoolPhone?: string | null
    schoolLogo?: string | null
    evaluationSystem?: string
    certificateRules?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type SchoolSettingsUpdateManyMutationInput = {
    schoolName?: StringFieldUpdateOperationsInput | string
    schoolAddress?: NullableStringFieldUpdateOperationsInput | string | null
    schoolPhone?: NullableStringFieldUpdateOperationsInput | string | null
    schoolLogo?: NullableStringFieldUpdateOperationsInput | string | null
    evaluationSystem?: StringFieldUpdateOperationsInput | string
    certificateRules?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type SchoolSettingsUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    schoolName?: StringFieldUpdateOperationsInput | string
    schoolAddress?: NullableStringFieldUpdateOperationsInput | string | null
    schoolPhone?: NullableStringFieldUpdateOperationsInput | string | null
    schoolLogo?: NullableStringFieldUpdateOperationsInput | string | null
    evaluationSystem?: StringFieldUpdateOperationsInput | string
    certificateRules?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CategoryCreateInput = {
    name: string
    createdAt?: Date | string
  }

  export type CategoryUncheckedCreateInput = {
    id?: number
    name: string
    createdAt?: Date | string
  }

  export type CategoryUpdateInput = {
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CategoryUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CategoryCreateManyInput = {
    id?: number
    name: string
    createdAt?: Date | string
  }

  export type CategoryUpdateManyMutationInput = {
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CategoryUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MemorizationPlanCreateInput = {
    title: string
    description?: string | null
    targetSurah?: string | null
    targetToSurah?: string | null
    targetFromAyah?: number | null
    targetToAyah?: number | null
    targetHizb?: string | null
    targetToHizb?: string | null
    targetPages?: number | null
    startDate: Date | string
    deadline: Date | string
    status?: string
    progress?: number
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
    student: StudentCreateNestedOneWithoutMemorizationPlansInput
  }

  export type MemorizationPlanUncheckedCreateInput = {
    id?: number
    title: string
    description?: string | null
    targetSurah?: string | null
    targetToSurah?: string | null
    targetFromAyah?: number | null
    targetToAyah?: number | null
    targetHizb?: string | null
    targetToHizb?: string | null
    targetPages?: number | null
    startDate: Date | string
    deadline: Date | string
    status?: string
    progress?: number
    notes?: string | null
    studentId: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MemorizationPlanUpdateInput = {
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    targetSurah?: NullableStringFieldUpdateOperationsInput | string | null
    targetToSurah?: NullableStringFieldUpdateOperationsInput | string | null
    targetFromAyah?: NullableIntFieldUpdateOperationsInput | number | null
    targetToAyah?: NullableIntFieldUpdateOperationsInput | number | null
    targetHizb?: NullableStringFieldUpdateOperationsInput | string | null
    targetToHizb?: NullableStringFieldUpdateOperationsInput | string | null
    targetPages?: NullableIntFieldUpdateOperationsInput | number | null
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    deadline?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    progress?: IntFieldUpdateOperationsInput | number
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    student?: StudentUpdateOneRequiredWithoutMemorizationPlansNestedInput
  }

  export type MemorizationPlanUncheckedUpdateInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    targetSurah?: NullableStringFieldUpdateOperationsInput | string | null
    targetToSurah?: NullableStringFieldUpdateOperationsInput | string | null
    targetFromAyah?: NullableIntFieldUpdateOperationsInput | number | null
    targetToAyah?: NullableIntFieldUpdateOperationsInput | number | null
    targetHizb?: NullableStringFieldUpdateOperationsInput | string | null
    targetToHizb?: NullableStringFieldUpdateOperationsInput | string | null
    targetPages?: NullableIntFieldUpdateOperationsInput | number | null
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    deadline?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    progress?: IntFieldUpdateOperationsInput | number
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    studentId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MemorizationPlanCreateManyInput = {
    id?: number
    title: string
    description?: string | null
    targetSurah?: string | null
    targetToSurah?: string | null
    targetFromAyah?: number | null
    targetToAyah?: number | null
    targetHizb?: string | null
    targetToHizb?: string | null
    targetPages?: number | null
    startDate: Date | string
    deadline: Date | string
    status?: string
    progress?: number
    notes?: string | null
    studentId: number
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MemorizationPlanUpdateManyMutationInput = {
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    targetSurah?: NullableStringFieldUpdateOperationsInput | string | null
    targetToSurah?: NullableStringFieldUpdateOperationsInput | string | null
    targetFromAyah?: NullableIntFieldUpdateOperationsInput | number | null
    targetToAyah?: NullableIntFieldUpdateOperationsInput | number | null
    targetHizb?: NullableStringFieldUpdateOperationsInput | string | null
    targetToHizb?: NullableStringFieldUpdateOperationsInput | string | null
    targetPages?: NullableIntFieldUpdateOperationsInput | number | null
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    deadline?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    progress?: IntFieldUpdateOperationsInput | number
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MemorizationPlanUncheckedUpdateManyInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    targetSurah?: NullableStringFieldUpdateOperationsInput | string | null
    targetToSurah?: NullableStringFieldUpdateOperationsInput | string | null
    targetFromAyah?: NullableIntFieldUpdateOperationsInput | number | null
    targetToAyah?: NullableIntFieldUpdateOperationsInput | number | null
    targetHizb?: NullableStringFieldUpdateOperationsInput | string | null
    targetToHizb?: NullableStringFieldUpdateOperationsInput | string | null
    targetPages?: NullableIntFieldUpdateOperationsInput | number | null
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    deadline?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    progress?: IntFieldUpdateOperationsInput | number
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    studentId?: IntFieldUpdateOperationsInput | number
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type IntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type StringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type StringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type DateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type DateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type StudentGroupListRelationFilter = {
    every?: StudentGroupWhereInput
    some?: StudentGroupWhereInput
    none?: StudentGroupWhereInput
  }

  export type AttendanceListRelationFilter = {
    every?: AttendanceWhereInput
    some?: AttendanceWhereInput
    none?: AttendanceWhereInput
  }

  export type MemorizationListRelationFilter = {
    every?: MemorizationWhereInput
    some?: MemorizationWhereInput
    none?: MemorizationWhereInput
  }

  export type CertificateListRelationFilter = {
    every?: CertificateWhereInput
    some?: CertificateWhereInput
    none?: CertificateWhereInput
  }

  export type MemorizationPlanListRelationFilter = {
    every?: MemorizationPlanWhereInput
    some?: MemorizationPlanWhereInput
    none?: MemorizationPlanWhereInput
  }

  export type StudentDocumentListRelationFilter = {
    every?: StudentDocumentWhereInput
    some?: StudentDocumentWhereInput
    none?: StudentDocumentWhereInput
  }

  export type SortOrderInput = {
    sort: SortOrder
    nulls?: NullsOrder
  }

  export type StudentGroupOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type AttendanceOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type MemorizationOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type CertificateOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type MemorizationPlanOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type StudentDocumentOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type StudentCountOrderByAggregateInput = {
    id?: SortOrder
    uid?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    birthDate?: SortOrder
    phone?: SortOrder
    address?: SortOrder
    guardian?: SortOrder
    photo?: SortOrder
    enrolledAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type StudentAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type StudentMaxOrderByAggregateInput = {
    id?: SortOrder
    uid?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    birthDate?: SortOrder
    phone?: SortOrder
    address?: SortOrder
    guardian?: SortOrder
    photo?: SortOrder
    enrolledAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type StudentMinOrderByAggregateInput = {
    id?: SortOrder
    uid?: SortOrder
    firstName?: SortOrder
    lastName?: SortOrder
    birthDate?: SortOrder
    phone?: SortOrder
    address?: SortOrder
    guardian?: SortOrder
    photo?: SortOrder
    enrolledAt?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type StudentSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type IntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type StringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type StringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type DateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type DateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type StudentRelationFilter = {
    is?: StudentWhereInput
    isNot?: StudentWhereInput
  }

  export type StudentDocumentCountOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    filePath?: SortOrder
    fileType?: SortOrder
    studentId?: SortOrder
    createdAt?: SortOrder
  }

  export type StudentDocumentAvgOrderByAggregateInput = {
    id?: SortOrder
    studentId?: SortOrder
  }

  export type StudentDocumentMaxOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    filePath?: SortOrder
    fileType?: SortOrder
    studentId?: SortOrder
    createdAt?: SortOrder
  }

  export type StudentDocumentMinOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    filePath?: SortOrder
    fileType?: SortOrder
    studentId?: SortOrder
    createdAt?: SortOrder
  }

  export type StudentDocumentSumOrderByAggregateInput = {
    id?: SortOrder
    studentId?: SortOrder
  }

  export type GroupListRelationFilter = {
    every?: GroupWhereInput
    some?: GroupWhereInput
    none?: GroupWhereInput
  }

  export type GroupOrderByRelationAggregateInput = {
    _count?: SortOrder
  }

  export type TeacherCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    phone?: SortOrder
    specialty?: SortOrder
    createdAt?: SortOrder
  }

  export type TeacherAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type TeacherMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    phone?: SortOrder
    specialty?: SortOrder
    createdAt?: SortOrder
  }

  export type TeacherMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    phone?: SortOrder
    specialty?: SortOrder
    createdAt?: SortOrder
  }

  export type TeacherSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type IntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type TeacherNullableRelationFilter = {
    is?: TeacherWhereInput | null
    isNot?: TeacherWhereInput | null
  }

  export type GroupCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    subject?: SortOrder
    schedule?: SortOrder
    teacherId?: SortOrder
    createdAt?: SortOrder
  }

  export type GroupAvgOrderByAggregateInput = {
    id?: SortOrder
    teacherId?: SortOrder
  }

  export type GroupMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    subject?: SortOrder
    schedule?: SortOrder
    teacherId?: SortOrder
    createdAt?: SortOrder
  }

  export type GroupMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    subject?: SortOrder
    schedule?: SortOrder
    teacherId?: SortOrder
    createdAt?: SortOrder
  }

  export type GroupSumOrderByAggregateInput = {
    id?: SortOrder
    teacherId?: SortOrder
  }

  export type IntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type GroupRelationFilter = {
    is?: GroupWhereInput
    isNot?: GroupWhereInput
  }

  export type StudentGroupStudentIdGroupIdCompoundUniqueInput = {
    studentId: number
    groupId: number
  }

  export type StudentGroupCountOrderByAggregateInput = {
    id?: SortOrder
    studentId?: SortOrder
    groupId?: SortOrder
    enrolledAt?: SortOrder
  }

  export type StudentGroupAvgOrderByAggregateInput = {
    id?: SortOrder
    studentId?: SortOrder
    groupId?: SortOrder
  }

  export type StudentGroupMaxOrderByAggregateInput = {
    id?: SortOrder
    studentId?: SortOrder
    groupId?: SortOrder
    enrolledAt?: SortOrder
  }

  export type StudentGroupMinOrderByAggregateInput = {
    id?: SortOrder
    studentId?: SortOrder
    groupId?: SortOrder
    enrolledAt?: SortOrder
  }

  export type StudentGroupSumOrderByAggregateInput = {
    id?: SortOrder
    studentId?: SortOrder
    groupId?: SortOrder
  }

  export type AttendanceCountOrderByAggregateInput = {
    id?: SortOrder
    date?: SortOrder
    status?: SortOrder
    reason?: SortOrder
    studentId?: SortOrder
  }

  export type AttendanceAvgOrderByAggregateInput = {
    id?: SortOrder
    studentId?: SortOrder
  }

  export type AttendanceMaxOrderByAggregateInput = {
    id?: SortOrder
    date?: SortOrder
    status?: SortOrder
    reason?: SortOrder
    studentId?: SortOrder
  }

  export type AttendanceMinOrderByAggregateInput = {
    id?: SortOrder
    date?: SortOrder
    status?: SortOrder
    reason?: SortOrder
    studentId?: SortOrder
  }

  export type AttendanceSumOrderByAggregateInput = {
    id?: SortOrder
    studentId?: SortOrder
  }

  export type BoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type MemorizationCountOrderByAggregateInput = {
    id?: SortOrder
    date?: SortOrder
    surah?: SortOrder
    toSurah?: SortOrder
    fromAyah?: SortOrder
    toAyah?: SortOrder
    hizb?: SortOrder
    toHizb?: SortOrder
    pages?: SortOrder
    isCompleted?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    evaluation?: SortOrder
    notes?: SortOrder
    studentId?: SortOrder
    createdAt?: SortOrder
  }

  export type MemorizationAvgOrderByAggregateInput = {
    id?: SortOrder
    fromAyah?: SortOrder
    toAyah?: SortOrder
    pages?: SortOrder
    studentId?: SortOrder
  }

  export type MemorizationMaxOrderByAggregateInput = {
    id?: SortOrder
    date?: SortOrder
    surah?: SortOrder
    toSurah?: SortOrder
    fromAyah?: SortOrder
    toAyah?: SortOrder
    hizb?: SortOrder
    toHizb?: SortOrder
    pages?: SortOrder
    isCompleted?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    evaluation?: SortOrder
    notes?: SortOrder
    studentId?: SortOrder
    createdAt?: SortOrder
  }

  export type MemorizationMinOrderByAggregateInput = {
    id?: SortOrder
    date?: SortOrder
    surah?: SortOrder
    toSurah?: SortOrder
    fromAyah?: SortOrder
    toAyah?: SortOrder
    hizb?: SortOrder
    toHizb?: SortOrder
    pages?: SortOrder
    isCompleted?: SortOrder
    startDate?: SortOrder
    endDate?: SortOrder
    evaluation?: SortOrder
    notes?: SortOrder
    studentId?: SortOrder
    createdAt?: SortOrder
  }

  export type MemorizationSumOrderByAggregateInput = {
    id?: SortOrder
    fromAyah?: SortOrder
    toAyah?: SortOrder
    pages?: SortOrder
    studentId?: SortOrder
  }

  export type BoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type CertificateCountOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrder
    issuedAt?: SortOrder
    hizbNumber?: SortOrder
    isFullQuran?: SortOrder
    showDescription?: SortOrder
    showHizb?: SortOrder
    showType?: SortOrder
    studentId?: SortOrder
  }

  export type CertificateAvgOrderByAggregateInput = {
    id?: SortOrder
    hizbNumber?: SortOrder
    studentId?: SortOrder
  }

  export type CertificateMaxOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrder
    issuedAt?: SortOrder
    hizbNumber?: SortOrder
    isFullQuran?: SortOrder
    showDescription?: SortOrder
    showHizb?: SortOrder
    showType?: SortOrder
    studentId?: SortOrder
  }

  export type CertificateMinOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrder
    issuedAt?: SortOrder
    hizbNumber?: SortOrder
    isFullQuran?: SortOrder
    showDescription?: SortOrder
    showHizb?: SortOrder
    showType?: SortOrder
    studentId?: SortOrder
  }

  export type CertificateSumOrderByAggregateInput = {
    id?: SortOrder
    hizbNumber?: SortOrder
    studentId?: SortOrder
  }

  export type LibraryItemCountOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    type?: SortOrder
    category?: SortOrder
    filePath?: SortOrder
    createdAt?: SortOrder
  }

  export type LibraryItemAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type LibraryItemMaxOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    type?: SortOrder
    category?: SortOrder
    filePath?: SortOrder
    createdAt?: SortOrder
  }

  export type LibraryItemMinOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    type?: SortOrder
    category?: SortOrder
    filePath?: SortOrder
    createdAt?: SortOrder
  }

  export type LibraryItemSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type SchoolSettingsCountOrderByAggregateInput = {
    id?: SortOrder
    schoolName?: SortOrder
    schoolAddress?: SortOrder
    schoolPhone?: SortOrder
    schoolLogo?: SortOrder
    evaluationSystem?: SortOrder
    certificateRules?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SchoolSettingsAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type SchoolSettingsMaxOrderByAggregateInput = {
    id?: SortOrder
    schoolName?: SortOrder
    schoolAddress?: SortOrder
    schoolPhone?: SortOrder
    schoolLogo?: SortOrder
    evaluationSystem?: SortOrder
    certificateRules?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SchoolSettingsMinOrderByAggregateInput = {
    id?: SortOrder
    schoolName?: SortOrder
    schoolAddress?: SortOrder
    schoolPhone?: SortOrder
    schoolLogo?: SortOrder
    evaluationSystem?: SortOrder
    certificateRules?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type SchoolSettingsSumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type CategoryCountOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
  }

  export type CategoryAvgOrderByAggregateInput = {
    id?: SortOrder
  }

  export type CategoryMaxOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
  }

  export type CategoryMinOrderByAggregateInput = {
    id?: SortOrder
    name?: SortOrder
    createdAt?: SortOrder
  }

  export type CategorySumOrderByAggregateInput = {
    id?: SortOrder
  }

  export type MemorizationPlanCountOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrder
    targetSurah?: SortOrder
    targetToSurah?: SortOrder
    targetFromAyah?: SortOrder
    targetToAyah?: SortOrder
    targetHizb?: SortOrder
    targetToHizb?: SortOrder
    targetPages?: SortOrder
    startDate?: SortOrder
    deadline?: SortOrder
    status?: SortOrder
    progress?: SortOrder
    notes?: SortOrder
    studentId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MemorizationPlanAvgOrderByAggregateInput = {
    id?: SortOrder
    targetFromAyah?: SortOrder
    targetToAyah?: SortOrder
    targetPages?: SortOrder
    progress?: SortOrder
    studentId?: SortOrder
  }

  export type MemorizationPlanMaxOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrder
    targetSurah?: SortOrder
    targetToSurah?: SortOrder
    targetFromAyah?: SortOrder
    targetToAyah?: SortOrder
    targetHizb?: SortOrder
    targetToHizb?: SortOrder
    targetPages?: SortOrder
    startDate?: SortOrder
    deadline?: SortOrder
    status?: SortOrder
    progress?: SortOrder
    notes?: SortOrder
    studentId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MemorizationPlanMinOrderByAggregateInput = {
    id?: SortOrder
    title?: SortOrder
    description?: SortOrder
    targetSurah?: SortOrder
    targetToSurah?: SortOrder
    targetFromAyah?: SortOrder
    targetToAyah?: SortOrder
    targetHizb?: SortOrder
    targetToHizb?: SortOrder
    targetPages?: SortOrder
    startDate?: SortOrder
    deadline?: SortOrder
    status?: SortOrder
    progress?: SortOrder
    notes?: SortOrder
    studentId?: SortOrder
    createdAt?: SortOrder
    updatedAt?: SortOrder
  }

  export type MemorizationPlanSumOrderByAggregateInput = {
    id?: SortOrder
    targetFromAyah?: SortOrder
    targetToAyah?: SortOrder
    targetPages?: SortOrder
    progress?: SortOrder
    studentId?: SortOrder
  }

  export type StudentGroupCreateNestedManyWithoutStudentInput = {
    create?: XOR<StudentGroupCreateWithoutStudentInput, StudentGroupUncheckedCreateWithoutStudentInput> | StudentGroupCreateWithoutStudentInput[] | StudentGroupUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: StudentGroupCreateOrConnectWithoutStudentInput | StudentGroupCreateOrConnectWithoutStudentInput[]
    createMany?: StudentGroupCreateManyStudentInputEnvelope
    connect?: StudentGroupWhereUniqueInput | StudentGroupWhereUniqueInput[]
  }

  export type AttendanceCreateNestedManyWithoutStudentInput = {
    create?: XOR<AttendanceCreateWithoutStudentInput, AttendanceUncheckedCreateWithoutStudentInput> | AttendanceCreateWithoutStudentInput[] | AttendanceUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: AttendanceCreateOrConnectWithoutStudentInput | AttendanceCreateOrConnectWithoutStudentInput[]
    createMany?: AttendanceCreateManyStudentInputEnvelope
    connect?: AttendanceWhereUniqueInput | AttendanceWhereUniqueInput[]
  }

  export type MemorizationCreateNestedManyWithoutStudentInput = {
    create?: XOR<MemorizationCreateWithoutStudentInput, MemorizationUncheckedCreateWithoutStudentInput> | MemorizationCreateWithoutStudentInput[] | MemorizationUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: MemorizationCreateOrConnectWithoutStudentInput | MemorizationCreateOrConnectWithoutStudentInput[]
    createMany?: MemorizationCreateManyStudentInputEnvelope
    connect?: MemorizationWhereUniqueInput | MemorizationWhereUniqueInput[]
  }

  export type CertificateCreateNestedManyWithoutStudentInput = {
    create?: XOR<CertificateCreateWithoutStudentInput, CertificateUncheckedCreateWithoutStudentInput> | CertificateCreateWithoutStudentInput[] | CertificateUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: CertificateCreateOrConnectWithoutStudentInput | CertificateCreateOrConnectWithoutStudentInput[]
    createMany?: CertificateCreateManyStudentInputEnvelope
    connect?: CertificateWhereUniqueInput | CertificateWhereUniqueInput[]
  }

  export type MemorizationPlanCreateNestedManyWithoutStudentInput = {
    create?: XOR<MemorizationPlanCreateWithoutStudentInput, MemorizationPlanUncheckedCreateWithoutStudentInput> | MemorizationPlanCreateWithoutStudentInput[] | MemorizationPlanUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: MemorizationPlanCreateOrConnectWithoutStudentInput | MemorizationPlanCreateOrConnectWithoutStudentInput[]
    createMany?: MemorizationPlanCreateManyStudentInputEnvelope
    connect?: MemorizationPlanWhereUniqueInput | MemorizationPlanWhereUniqueInput[]
  }

  export type StudentDocumentCreateNestedManyWithoutStudentInput = {
    create?: XOR<StudentDocumentCreateWithoutStudentInput, StudentDocumentUncheckedCreateWithoutStudentInput> | StudentDocumentCreateWithoutStudentInput[] | StudentDocumentUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: StudentDocumentCreateOrConnectWithoutStudentInput | StudentDocumentCreateOrConnectWithoutStudentInput[]
    createMany?: StudentDocumentCreateManyStudentInputEnvelope
    connect?: StudentDocumentWhereUniqueInput | StudentDocumentWhereUniqueInput[]
  }

  export type StudentGroupUncheckedCreateNestedManyWithoutStudentInput = {
    create?: XOR<StudentGroupCreateWithoutStudentInput, StudentGroupUncheckedCreateWithoutStudentInput> | StudentGroupCreateWithoutStudentInput[] | StudentGroupUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: StudentGroupCreateOrConnectWithoutStudentInput | StudentGroupCreateOrConnectWithoutStudentInput[]
    createMany?: StudentGroupCreateManyStudentInputEnvelope
    connect?: StudentGroupWhereUniqueInput | StudentGroupWhereUniqueInput[]
  }

  export type AttendanceUncheckedCreateNestedManyWithoutStudentInput = {
    create?: XOR<AttendanceCreateWithoutStudentInput, AttendanceUncheckedCreateWithoutStudentInput> | AttendanceCreateWithoutStudentInput[] | AttendanceUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: AttendanceCreateOrConnectWithoutStudentInput | AttendanceCreateOrConnectWithoutStudentInput[]
    createMany?: AttendanceCreateManyStudentInputEnvelope
    connect?: AttendanceWhereUniqueInput | AttendanceWhereUniqueInput[]
  }

  export type MemorizationUncheckedCreateNestedManyWithoutStudentInput = {
    create?: XOR<MemorizationCreateWithoutStudentInput, MemorizationUncheckedCreateWithoutStudentInput> | MemorizationCreateWithoutStudentInput[] | MemorizationUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: MemorizationCreateOrConnectWithoutStudentInput | MemorizationCreateOrConnectWithoutStudentInput[]
    createMany?: MemorizationCreateManyStudentInputEnvelope
    connect?: MemorizationWhereUniqueInput | MemorizationWhereUniqueInput[]
  }

  export type CertificateUncheckedCreateNestedManyWithoutStudentInput = {
    create?: XOR<CertificateCreateWithoutStudentInput, CertificateUncheckedCreateWithoutStudentInput> | CertificateCreateWithoutStudentInput[] | CertificateUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: CertificateCreateOrConnectWithoutStudentInput | CertificateCreateOrConnectWithoutStudentInput[]
    createMany?: CertificateCreateManyStudentInputEnvelope
    connect?: CertificateWhereUniqueInput | CertificateWhereUniqueInput[]
  }

  export type MemorizationPlanUncheckedCreateNestedManyWithoutStudentInput = {
    create?: XOR<MemorizationPlanCreateWithoutStudentInput, MemorizationPlanUncheckedCreateWithoutStudentInput> | MemorizationPlanCreateWithoutStudentInput[] | MemorizationPlanUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: MemorizationPlanCreateOrConnectWithoutStudentInput | MemorizationPlanCreateOrConnectWithoutStudentInput[]
    createMany?: MemorizationPlanCreateManyStudentInputEnvelope
    connect?: MemorizationPlanWhereUniqueInput | MemorizationPlanWhereUniqueInput[]
  }

  export type StudentDocumentUncheckedCreateNestedManyWithoutStudentInput = {
    create?: XOR<StudentDocumentCreateWithoutStudentInput, StudentDocumentUncheckedCreateWithoutStudentInput> | StudentDocumentCreateWithoutStudentInput[] | StudentDocumentUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: StudentDocumentCreateOrConnectWithoutStudentInput | StudentDocumentCreateOrConnectWithoutStudentInput[]
    createMany?: StudentDocumentCreateManyStudentInputEnvelope
    connect?: StudentDocumentWhereUniqueInput | StudentDocumentWhereUniqueInput[]
  }

  export type NullableStringFieldUpdateOperationsInput = {
    set?: string | null
  }

  export type StringFieldUpdateOperationsInput = {
    set?: string
  }

  export type NullableDateTimeFieldUpdateOperationsInput = {
    set?: Date | string | null
  }

  export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string
  }

  export type StudentGroupUpdateManyWithoutStudentNestedInput = {
    create?: XOR<StudentGroupCreateWithoutStudentInput, StudentGroupUncheckedCreateWithoutStudentInput> | StudentGroupCreateWithoutStudentInput[] | StudentGroupUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: StudentGroupCreateOrConnectWithoutStudentInput | StudentGroupCreateOrConnectWithoutStudentInput[]
    upsert?: StudentGroupUpsertWithWhereUniqueWithoutStudentInput | StudentGroupUpsertWithWhereUniqueWithoutStudentInput[]
    createMany?: StudentGroupCreateManyStudentInputEnvelope
    set?: StudentGroupWhereUniqueInput | StudentGroupWhereUniqueInput[]
    disconnect?: StudentGroupWhereUniqueInput | StudentGroupWhereUniqueInput[]
    delete?: StudentGroupWhereUniqueInput | StudentGroupWhereUniqueInput[]
    connect?: StudentGroupWhereUniqueInput | StudentGroupWhereUniqueInput[]
    update?: StudentGroupUpdateWithWhereUniqueWithoutStudentInput | StudentGroupUpdateWithWhereUniqueWithoutStudentInput[]
    updateMany?: StudentGroupUpdateManyWithWhereWithoutStudentInput | StudentGroupUpdateManyWithWhereWithoutStudentInput[]
    deleteMany?: StudentGroupScalarWhereInput | StudentGroupScalarWhereInput[]
  }

  export type AttendanceUpdateManyWithoutStudentNestedInput = {
    create?: XOR<AttendanceCreateWithoutStudentInput, AttendanceUncheckedCreateWithoutStudentInput> | AttendanceCreateWithoutStudentInput[] | AttendanceUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: AttendanceCreateOrConnectWithoutStudentInput | AttendanceCreateOrConnectWithoutStudentInput[]
    upsert?: AttendanceUpsertWithWhereUniqueWithoutStudentInput | AttendanceUpsertWithWhereUniqueWithoutStudentInput[]
    createMany?: AttendanceCreateManyStudentInputEnvelope
    set?: AttendanceWhereUniqueInput | AttendanceWhereUniqueInput[]
    disconnect?: AttendanceWhereUniqueInput | AttendanceWhereUniqueInput[]
    delete?: AttendanceWhereUniqueInput | AttendanceWhereUniqueInput[]
    connect?: AttendanceWhereUniqueInput | AttendanceWhereUniqueInput[]
    update?: AttendanceUpdateWithWhereUniqueWithoutStudentInput | AttendanceUpdateWithWhereUniqueWithoutStudentInput[]
    updateMany?: AttendanceUpdateManyWithWhereWithoutStudentInput | AttendanceUpdateManyWithWhereWithoutStudentInput[]
    deleteMany?: AttendanceScalarWhereInput | AttendanceScalarWhereInput[]
  }

  export type MemorizationUpdateManyWithoutStudentNestedInput = {
    create?: XOR<MemorizationCreateWithoutStudentInput, MemorizationUncheckedCreateWithoutStudentInput> | MemorizationCreateWithoutStudentInput[] | MemorizationUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: MemorizationCreateOrConnectWithoutStudentInput | MemorizationCreateOrConnectWithoutStudentInput[]
    upsert?: MemorizationUpsertWithWhereUniqueWithoutStudentInput | MemorizationUpsertWithWhereUniqueWithoutStudentInput[]
    createMany?: MemorizationCreateManyStudentInputEnvelope
    set?: MemorizationWhereUniqueInput | MemorizationWhereUniqueInput[]
    disconnect?: MemorizationWhereUniqueInput | MemorizationWhereUniqueInput[]
    delete?: MemorizationWhereUniqueInput | MemorizationWhereUniqueInput[]
    connect?: MemorizationWhereUniqueInput | MemorizationWhereUniqueInput[]
    update?: MemorizationUpdateWithWhereUniqueWithoutStudentInput | MemorizationUpdateWithWhereUniqueWithoutStudentInput[]
    updateMany?: MemorizationUpdateManyWithWhereWithoutStudentInput | MemorizationUpdateManyWithWhereWithoutStudentInput[]
    deleteMany?: MemorizationScalarWhereInput | MemorizationScalarWhereInput[]
  }

  export type CertificateUpdateManyWithoutStudentNestedInput = {
    create?: XOR<CertificateCreateWithoutStudentInput, CertificateUncheckedCreateWithoutStudentInput> | CertificateCreateWithoutStudentInput[] | CertificateUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: CertificateCreateOrConnectWithoutStudentInput | CertificateCreateOrConnectWithoutStudentInput[]
    upsert?: CertificateUpsertWithWhereUniqueWithoutStudentInput | CertificateUpsertWithWhereUniqueWithoutStudentInput[]
    createMany?: CertificateCreateManyStudentInputEnvelope
    set?: CertificateWhereUniqueInput | CertificateWhereUniqueInput[]
    disconnect?: CertificateWhereUniqueInput | CertificateWhereUniqueInput[]
    delete?: CertificateWhereUniqueInput | CertificateWhereUniqueInput[]
    connect?: CertificateWhereUniqueInput | CertificateWhereUniqueInput[]
    update?: CertificateUpdateWithWhereUniqueWithoutStudentInput | CertificateUpdateWithWhereUniqueWithoutStudentInput[]
    updateMany?: CertificateUpdateManyWithWhereWithoutStudentInput | CertificateUpdateManyWithWhereWithoutStudentInput[]
    deleteMany?: CertificateScalarWhereInput | CertificateScalarWhereInput[]
  }

  export type MemorizationPlanUpdateManyWithoutStudentNestedInput = {
    create?: XOR<MemorizationPlanCreateWithoutStudentInput, MemorizationPlanUncheckedCreateWithoutStudentInput> | MemorizationPlanCreateWithoutStudentInput[] | MemorizationPlanUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: MemorizationPlanCreateOrConnectWithoutStudentInput | MemorizationPlanCreateOrConnectWithoutStudentInput[]
    upsert?: MemorizationPlanUpsertWithWhereUniqueWithoutStudentInput | MemorizationPlanUpsertWithWhereUniqueWithoutStudentInput[]
    createMany?: MemorizationPlanCreateManyStudentInputEnvelope
    set?: MemorizationPlanWhereUniqueInput | MemorizationPlanWhereUniqueInput[]
    disconnect?: MemorizationPlanWhereUniqueInput | MemorizationPlanWhereUniqueInput[]
    delete?: MemorizationPlanWhereUniqueInput | MemorizationPlanWhereUniqueInput[]
    connect?: MemorizationPlanWhereUniqueInput | MemorizationPlanWhereUniqueInput[]
    update?: MemorizationPlanUpdateWithWhereUniqueWithoutStudentInput | MemorizationPlanUpdateWithWhereUniqueWithoutStudentInput[]
    updateMany?: MemorizationPlanUpdateManyWithWhereWithoutStudentInput | MemorizationPlanUpdateManyWithWhereWithoutStudentInput[]
    deleteMany?: MemorizationPlanScalarWhereInput | MemorizationPlanScalarWhereInput[]
  }

  export type StudentDocumentUpdateManyWithoutStudentNestedInput = {
    create?: XOR<StudentDocumentCreateWithoutStudentInput, StudentDocumentUncheckedCreateWithoutStudentInput> | StudentDocumentCreateWithoutStudentInput[] | StudentDocumentUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: StudentDocumentCreateOrConnectWithoutStudentInput | StudentDocumentCreateOrConnectWithoutStudentInput[]
    upsert?: StudentDocumentUpsertWithWhereUniqueWithoutStudentInput | StudentDocumentUpsertWithWhereUniqueWithoutStudentInput[]
    createMany?: StudentDocumentCreateManyStudentInputEnvelope
    set?: StudentDocumentWhereUniqueInput | StudentDocumentWhereUniqueInput[]
    disconnect?: StudentDocumentWhereUniqueInput | StudentDocumentWhereUniqueInput[]
    delete?: StudentDocumentWhereUniqueInput | StudentDocumentWhereUniqueInput[]
    connect?: StudentDocumentWhereUniqueInput | StudentDocumentWhereUniqueInput[]
    update?: StudentDocumentUpdateWithWhereUniqueWithoutStudentInput | StudentDocumentUpdateWithWhereUniqueWithoutStudentInput[]
    updateMany?: StudentDocumentUpdateManyWithWhereWithoutStudentInput | StudentDocumentUpdateManyWithWhereWithoutStudentInput[]
    deleteMany?: StudentDocumentScalarWhereInput | StudentDocumentScalarWhereInput[]
  }

  export type IntFieldUpdateOperationsInput = {
    set?: number
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type StudentGroupUncheckedUpdateManyWithoutStudentNestedInput = {
    create?: XOR<StudentGroupCreateWithoutStudentInput, StudentGroupUncheckedCreateWithoutStudentInput> | StudentGroupCreateWithoutStudentInput[] | StudentGroupUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: StudentGroupCreateOrConnectWithoutStudentInput | StudentGroupCreateOrConnectWithoutStudentInput[]
    upsert?: StudentGroupUpsertWithWhereUniqueWithoutStudentInput | StudentGroupUpsertWithWhereUniqueWithoutStudentInput[]
    createMany?: StudentGroupCreateManyStudentInputEnvelope
    set?: StudentGroupWhereUniqueInput | StudentGroupWhereUniqueInput[]
    disconnect?: StudentGroupWhereUniqueInput | StudentGroupWhereUniqueInput[]
    delete?: StudentGroupWhereUniqueInput | StudentGroupWhereUniqueInput[]
    connect?: StudentGroupWhereUniqueInput | StudentGroupWhereUniqueInput[]
    update?: StudentGroupUpdateWithWhereUniqueWithoutStudentInput | StudentGroupUpdateWithWhereUniqueWithoutStudentInput[]
    updateMany?: StudentGroupUpdateManyWithWhereWithoutStudentInput | StudentGroupUpdateManyWithWhereWithoutStudentInput[]
    deleteMany?: StudentGroupScalarWhereInput | StudentGroupScalarWhereInput[]
  }

  export type AttendanceUncheckedUpdateManyWithoutStudentNestedInput = {
    create?: XOR<AttendanceCreateWithoutStudentInput, AttendanceUncheckedCreateWithoutStudentInput> | AttendanceCreateWithoutStudentInput[] | AttendanceUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: AttendanceCreateOrConnectWithoutStudentInput | AttendanceCreateOrConnectWithoutStudentInput[]
    upsert?: AttendanceUpsertWithWhereUniqueWithoutStudentInput | AttendanceUpsertWithWhereUniqueWithoutStudentInput[]
    createMany?: AttendanceCreateManyStudentInputEnvelope
    set?: AttendanceWhereUniqueInput | AttendanceWhereUniqueInput[]
    disconnect?: AttendanceWhereUniqueInput | AttendanceWhereUniqueInput[]
    delete?: AttendanceWhereUniqueInput | AttendanceWhereUniqueInput[]
    connect?: AttendanceWhereUniqueInput | AttendanceWhereUniqueInput[]
    update?: AttendanceUpdateWithWhereUniqueWithoutStudentInput | AttendanceUpdateWithWhereUniqueWithoutStudentInput[]
    updateMany?: AttendanceUpdateManyWithWhereWithoutStudentInput | AttendanceUpdateManyWithWhereWithoutStudentInput[]
    deleteMany?: AttendanceScalarWhereInput | AttendanceScalarWhereInput[]
  }

  export type MemorizationUncheckedUpdateManyWithoutStudentNestedInput = {
    create?: XOR<MemorizationCreateWithoutStudentInput, MemorizationUncheckedCreateWithoutStudentInput> | MemorizationCreateWithoutStudentInput[] | MemorizationUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: MemorizationCreateOrConnectWithoutStudentInput | MemorizationCreateOrConnectWithoutStudentInput[]
    upsert?: MemorizationUpsertWithWhereUniqueWithoutStudentInput | MemorizationUpsertWithWhereUniqueWithoutStudentInput[]
    createMany?: MemorizationCreateManyStudentInputEnvelope
    set?: MemorizationWhereUniqueInput | MemorizationWhereUniqueInput[]
    disconnect?: MemorizationWhereUniqueInput | MemorizationWhereUniqueInput[]
    delete?: MemorizationWhereUniqueInput | MemorizationWhereUniqueInput[]
    connect?: MemorizationWhereUniqueInput | MemorizationWhereUniqueInput[]
    update?: MemorizationUpdateWithWhereUniqueWithoutStudentInput | MemorizationUpdateWithWhereUniqueWithoutStudentInput[]
    updateMany?: MemorizationUpdateManyWithWhereWithoutStudentInput | MemorizationUpdateManyWithWhereWithoutStudentInput[]
    deleteMany?: MemorizationScalarWhereInput | MemorizationScalarWhereInput[]
  }

  export type CertificateUncheckedUpdateManyWithoutStudentNestedInput = {
    create?: XOR<CertificateCreateWithoutStudentInput, CertificateUncheckedCreateWithoutStudentInput> | CertificateCreateWithoutStudentInput[] | CertificateUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: CertificateCreateOrConnectWithoutStudentInput | CertificateCreateOrConnectWithoutStudentInput[]
    upsert?: CertificateUpsertWithWhereUniqueWithoutStudentInput | CertificateUpsertWithWhereUniqueWithoutStudentInput[]
    createMany?: CertificateCreateManyStudentInputEnvelope
    set?: CertificateWhereUniqueInput | CertificateWhereUniqueInput[]
    disconnect?: CertificateWhereUniqueInput | CertificateWhereUniqueInput[]
    delete?: CertificateWhereUniqueInput | CertificateWhereUniqueInput[]
    connect?: CertificateWhereUniqueInput | CertificateWhereUniqueInput[]
    update?: CertificateUpdateWithWhereUniqueWithoutStudentInput | CertificateUpdateWithWhereUniqueWithoutStudentInput[]
    updateMany?: CertificateUpdateManyWithWhereWithoutStudentInput | CertificateUpdateManyWithWhereWithoutStudentInput[]
    deleteMany?: CertificateScalarWhereInput | CertificateScalarWhereInput[]
  }

  export type MemorizationPlanUncheckedUpdateManyWithoutStudentNestedInput = {
    create?: XOR<MemorizationPlanCreateWithoutStudentInput, MemorizationPlanUncheckedCreateWithoutStudentInput> | MemorizationPlanCreateWithoutStudentInput[] | MemorizationPlanUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: MemorizationPlanCreateOrConnectWithoutStudentInput | MemorizationPlanCreateOrConnectWithoutStudentInput[]
    upsert?: MemorizationPlanUpsertWithWhereUniqueWithoutStudentInput | MemorizationPlanUpsertWithWhereUniqueWithoutStudentInput[]
    createMany?: MemorizationPlanCreateManyStudentInputEnvelope
    set?: MemorizationPlanWhereUniqueInput | MemorizationPlanWhereUniqueInput[]
    disconnect?: MemorizationPlanWhereUniqueInput | MemorizationPlanWhereUniqueInput[]
    delete?: MemorizationPlanWhereUniqueInput | MemorizationPlanWhereUniqueInput[]
    connect?: MemorizationPlanWhereUniqueInput | MemorizationPlanWhereUniqueInput[]
    update?: MemorizationPlanUpdateWithWhereUniqueWithoutStudentInput | MemorizationPlanUpdateWithWhereUniqueWithoutStudentInput[]
    updateMany?: MemorizationPlanUpdateManyWithWhereWithoutStudentInput | MemorizationPlanUpdateManyWithWhereWithoutStudentInput[]
    deleteMany?: MemorizationPlanScalarWhereInput | MemorizationPlanScalarWhereInput[]
  }

  export type StudentDocumentUncheckedUpdateManyWithoutStudentNestedInput = {
    create?: XOR<StudentDocumentCreateWithoutStudentInput, StudentDocumentUncheckedCreateWithoutStudentInput> | StudentDocumentCreateWithoutStudentInput[] | StudentDocumentUncheckedCreateWithoutStudentInput[]
    connectOrCreate?: StudentDocumentCreateOrConnectWithoutStudentInput | StudentDocumentCreateOrConnectWithoutStudentInput[]
    upsert?: StudentDocumentUpsertWithWhereUniqueWithoutStudentInput | StudentDocumentUpsertWithWhereUniqueWithoutStudentInput[]
    createMany?: StudentDocumentCreateManyStudentInputEnvelope
    set?: StudentDocumentWhereUniqueInput | StudentDocumentWhereUniqueInput[]
    disconnect?: StudentDocumentWhereUniqueInput | StudentDocumentWhereUniqueInput[]
    delete?: StudentDocumentWhereUniqueInput | StudentDocumentWhereUniqueInput[]
    connect?: StudentDocumentWhereUniqueInput | StudentDocumentWhereUniqueInput[]
    update?: StudentDocumentUpdateWithWhereUniqueWithoutStudentInput | StudentDocumentUpdateWithWhereUniqueWithoutStudentInput[]
    updateMany?: StudentDocumentUpdateManyWithWhereWithoutStudentInput | StudentDocumentUpdateManyWithWhereWithoutStudentInput[]
    deleteMany?: StudentDocumentScalarWhereInput | StudentDocumentScalarWhereInput[]
  }

  export type StudentCreateNestedOneWithoutDocumentsInput = {
    create?: XOR<StudentCreateWithoutDocumentsInput, StudentUncheckedCreateWithoutDocumentsInput>
    connectOrCreate?: StudentCreateOrConnectWithoutDocumentsInput
    connect?: StudentWhereUniqueInput
  }

  export type StudentUpdateOneRequiredWithoutDocumentsNestedInput = {
    create?: XOR<StudentCreateWithoutDocumentsInput, StudentUncheckedCreateWithoutDocumentsInput>
    connectOrCreate?: StudentCreateOrConnectWithoutDocumentsInput
    upsert?: StudentUpsertWithoutDocumentsInput
    connect?: StudentWhereUniqueInput
    update?: XOR<XOR<StudentUpdateToOneWithWhereWithoutDocumentsInput, StudentUpdateWithoutDocumentsInput>, StudentUncheckedUpdateWithoutDocumentsInput>
  }

  export type GroupCreateNestedManyWithoutTeacherInput = {
    create?: XOR<GroupCreateWithoutTeacherInput, GroupUncheckedCreateWithoutTeacherInput> | GroupCreateWithoutTeacherInput[] | GroupUncheckedCreateWithoutTeacherInput[]
    connectOrCreate?: GroupCreateOrConnectWithoutTeacherInput | GroupCreateOrConnectWithoutTeacherInput[]
    createMany?: GroupCreateManyTeacherInputEnvelope
    connect?: GroupWhereUniqueInput | GroupWhereUniqueInput[]
  }

  export type GroupUncheckedCreateNestedManyWithoutTeacherInput = {
    create?: XOR<GroupCreateWithoutTeacherInput, GroupUncheckedCreateWithoutTeacherInput> | GroupCreateWithoutTeacherInput[] | GroupUncheckedCreateWithoutTeacherInput[]
    connectOrCreate?: GroupCreateOrConnectWithoutTeacherInput | GroupCreateOrConnectWithoutTeacherInput[]
    createMany?: GroupCreateManyTeacherInputEnvelope
    connect?: GroupWhereUniqueInput | GroupWhereUniqueInput[]
  }

  export type GroupUpdateManyWithoutTeacherNestedInput = {
    create?: XOR<GroupCreateWithoutTeacherInput, GroupUncheckedCreateWithoutTeacherInput> | GroupCreateWithoutTeacherInput[] | GroupUncheckedCreateWithoutTeacherInput[]
    connectOrCreate?: GroupCreateOrConnectWithoutTeacherInput | GroupCreateOrConnectWithoutTeacherInput[]
    upsert?: GroupUpsertWithWhereUniqueWithoutTeacherInput | GroupUpsertWithWhereUniqueWithoutTeacherInput[]
    createMany?: GroupCreateManyTeacherInputEnvelope
    set?: GroupWhereUniqueInput | GroupWhereUniqueInput[]
    disconnect?: GroupWhereUniqueInput | GroupWhereUniqueInput[]
    delete?: GroupWhereUniqueInput | GroupWhereUniqueInput[]
    connect?: GroupWhereUniqueInput | GroupWhereUniqueInput[]
    update?: GroupUpdateWithWhereUniqueWithoutTeacherInput | GroupUpdateWithWhereUniqueWithoutTeacherInput[]
    updateMany?: GroupUpdateManyWithWhereWithoutTeacherInput | GroupUpdateManyWithWhereWithoutTeacherInput[]
    deleteMany?: GroupScalarWhereInput | GroupScalarWhereInput[]
  }

  export type GroupUncheckedUpdateManyWithoutTeacherNestedInput = {
    create?: XOR<GroupCreateWithoutTeacherInput, GroupUncheckedCreateWithoutTeacherInput> | GroupCreateWithoutTeacherInput[] | GroupUncheckedCreateWithoutTeacherInput[]
    connectOrCreate?: GroupCreateOrConnectWithoutTeacherInput | GroupCreateOrConnectWithoutTeacherInput[]
    upsert?: GroupUpsertWithWhereUniqueWithoutTeacherInput | GroupUpsertWithWhereUniqueWithoutTeacherInput[]
    createMany?: GroupCreateManyTeacherInputEnvelope
    set?: GroupWhereUniqueInput | GroupWhereUniqueInput[]
    disconnect?: GroupWhereUniqueInput | GroupWhereUniqueInput[]
    delete?: GroupWhereUniqueInput | GroupWhereUniqueInput[]
    connect?: GroupWhereUniqueInput | GroupWhereUniqueInput[]
    update?: GroupUpdateWithWhereUniqueWithoutTeacherInput | GroupUpdateWithWhereUniqueWithoutTeacherInput[]
    updateMany?: GroupUpdateManyWithWhereWithoutTeacherInput | GroupUpdateManyWithWhereWithoutTeacherInput[]
    deleteMany?: GroupScalarWhereInput | GroupScalarWhereInput[]
  }

  export type TeacherCreateNestedOneWithoutGroupsInput = {
    create?: XOR<TeacherCreateWithoutGroupsInput, TeacherUncheckedCreateWithoutGroupsInput>
    connectOrCreate?: TeacherCreateOrConnectWithoutGroupsInput
    connect?: TeacherWhereUniqueInput
  }

  export type StudentGroupCreateNestedManyWithoutGroupInput = {
    create?: XOR<StudentGroupCreateWithoutGroupInput, StudentGroupUncheckedCreateWithoutGroupInput> | StudentGroupCreateWithoutGroupInput[] | StudentGroupUncheckedCreateWithoutGroupInput[]
    connectOrCreate?: StudentGroupCreateOrConnectWithoutGroupInput | StudentGroupCreateOrConnectWithoutGroupInput[]
    createMany?: StudentGroupCreateManyGroupInputEnvelope
    connect?: StudentGroupWhereUniqueInput | StudentGroupWhereUniqueInput[]
  }

  export type StudentGroupUncheckedCreateNestedManyWithoutGroupInput = {
    create?: XOR<StudentGroupCreateWithoutGroupInput, StudentGroupUncheckedCreateWithoutGroupInput> | StudentGroupCreateWithoutGroupInput[] | StudentGroupUncheckedCreateWithoutGroupInput[]
    connectOrCreate?: StudentGroupCreateOrConnectWithoutGroupInput | StudentGroupCreateOrConnectWithoutGroupInput[]
    createMany?: StudentGroupCreateManyGroupInputEnvelope
    connect?: StudentGroupWhereUniqueInput | StudentGroupWhereUniqueInput[]
  }

  export type TeacherUpdateOneWithoutGroupsNestedInput = {
    create?: XOR<TeacherCreateWithoutGroupsInput, TeacherUncheckedCreateWithoutGroupsInput>
    connectOrCreate?: TeacherCreateOrConnectWithoutGroupsInput
    upsert?: TeacherUpsertWithoutGroupsInput
    disconnect?: TeacherWhereInput | boolean
    delete?: TeacherWhereInput | boolean
    connect?: TeacherWhereUniqueInput
    update?: XOR<XOR<TeacherUpdateToOneWithWhereWithoutGroupsInput, TeacherUpdateWithoutGroupsInput>, TeacherUncheckedUpdateWithoutGroupsInput>
  }

  export type StudentGroupUpdateManyWithoutGroupNestedInput = {
    create?: XOR<StudentGroupCreateWithoutGroupInput, StudentGroupUncheckedCreateWithoutGroupInput> | StudentGroupCreateWithoutGroupInput[] | StudentGroupUncheckedCreateWithoutGroupInput[]
    connectOrCreate?: StudentGroupCreateOrConnectWithoutGroupInput | StudentGroupCreateOrConnectWithoutGroupInput[]
    upsert?: StudentGroupUpsertWithWhereUniqueWithoutGroupInput | StudentGroupUpsertWithWhereUniqueWithoutGroupInput[]
    createMany?: StudentGroupCreateManyGroupInputEnvelope
    set?: StudentGroupWhereUniqueInput | StudentGroupWhereUniqueInput[]
    disconnect?: StudentGroupWhereUniqueInput | StudentGroupWhereUniqueInput[]
    delete?: StudentGroupWhereUniqueInput | StudentGroupWhereUniqueInput[]
    connect?: StudentGroupWhereUniqueInput | StudentGroupWhereUniqueInput[]
    update?: StudentGroupUpdateWithWhereUniqueWithoutGroupInput | StudentGroupUpdateWithWhereUniqueWithoutGroupInput[]
    updateMany?: StudentGroupUpdateManyWithWhereWithoutGroupInput | StudentGroupUpdateManyWithWhereWithoutGroupInput[]
    deleteMany?: StudentGroupScalarWhereInput | StudentGroupScalarWhereInput[]
  }

  export type NullableIntFieldUpdateOperationsInput = {
    set?: number | null
    increment?: number
    decrement?: number
    multiply?: number
    divide?: number
  }

  export type StudentGroupUncheckedUpdateManyWithoutGroupNestedInput = {
    create?: XOR<StudentGroupCreateWithoutGroupInput, StudentGroupUncheckedCreateWithoutGroupInput> | StudentGroupCreateWithoutGroupInput[] | StudentGroupUncheckedCreateWithoutGroupInput[]
    connectOrCreate?: StudentGroupCreateOrConnectWithoutGroupInput | StudentGroupCreateOrConnectWithoutGroupInput[]
    upsert?: StudentGroupUpsertWithWhereUniqueWithoutGroupInput | StudentGroupUpsertWithWhereUniqueWithoutGroupInput[]
    createMany?: StudentGroupCreateManyGroupInputEnvelope
    set?: StudentGroupWhereUniqueInput | StudentGroupWhereUniqueInput[]
    disconnect?: StudentGroupWhereUniqueInput | StudentGroupWhereUniqueInput[]
    delete?: StudentGroupWhereUniqueInput | StudentGroupWhereUniqueInput[]
    connect?: StudentGroupWhereUniqueInput | StudentGroupWhereUniqueInput[]
    update?: StudentGroupUpdateWithWhereUniqueWithoutGroupInput | StudentGroupUpdateWithWhereUniqueWithoutGroupInput[]
    updateMany?: StudentGroupUpdateManyWithWhereWithoutGroupInput | StudentGroupUpdateManyWithWhereWithoutGroupInput[]
    deleteMany?: StudentGroupScalarWhereInput | StudentGroupScalarWhereInput[]
  }

  export type StudentCreateNestedOneWithoutGroupsInput = {
    create?: XOR<StudentCreateWithoutGroupsInput, StudentUncheckedCreateWithoutGroupsInput>
    connectOrCreate?: StudentCreateOrConnectWithoutGroupsInput
    connect?: StudentWhereUniqueInput
  }

  export type GroupCreateNestedOneWithoutStudentsInput = {
    create?: XOR<GroupCreateWithoutStudentsInput, GroupUncheckedCreateWithoutStudentsInput>
    connectOrCreate?: GroupCreateOrConnectWithoutStudentsInput
    connect?: GroupWhereUniqueInput
  }

  export type StudentUpdateOneRequiredWithoutGroupsNestedInput = {
    create?: XOR<StudentCreateWithoutGroupsInput, StudentUncheckedCreateWithoutGroupsInput>
    connectOrCreate?: StudentCreateOrConnectWithoutGroupsInput
    upsert?: StudentUpsertWithoutGroupsInput
    connect?: StudentWhereUniqueInput
    update?: XOR<XOR<StudentUpdateToOneWithWhereWithoutGroupsInput, StudentUpdateWithoutGroupsInput>, StudentUncheckedUpdateWithoutGroupsInput>
  }

  export type GroupUpdateOneRequiredWithoutStudentsNestedInput = {
    create?: XOR<GroupCreateWithoutStudentsInput, GroupUncheckedCreateWithoutStudentsInput>
    connectOrCreate?: GroupCreateOrConnectWithoutStudentsInput
    upsert?: GroupUpsertWithoutStudentsInput
    connect?: GroupWhereUniqueInput
    update?: XOR<XOR<GroupUpdateToOneWithWhereWithoutStudentsInput, GroupUpdateWithoutStudentsInput>, GroupUncheckedUpdateWithoutStudentsInput>
  }

  export type StudentCreateNestedOneWithoutAttendancesInput = {
    create?: XOR<StudentCreateWithoutAttendancesInput, StudentUncheckedCreateWithoutAttendancesInput>
    connectOrCreate?: StudentCreateOrConnectWithoutAttendancesInput
    connect?: StudentWhereUniqueInput
  }

  export type StudentUpdateOneRequiredWithoutAttendancesNestedInput = {
    create?: XOR<StudentCreateWithoutAttendancesInput, StudentUncheckedCreateWithoutAttendancesInput>
    connectOrCreate?: StudentCreateOrConnectWithoutAttendancesInput
    upsert?: StudentUpsertWithoutAttendancesInput
    connect?: StudentWhereUniqueInput
    update?: XOR<XOR<StudentUpdateToOneWithWhereWithoutAttendancesInput, StudentUpdateWithoutAttendancesInput>, StudentUncheckedUpdateWithoutAttendancesInput>
  }

  export type StudentCreateNestedOneWithoutMemorizationInput = {
    create?: XOR<StudentCreateWithoutMemorizationInput, StudentUncheckedCreateWithoutMemorizationInput>
    connectOrCreate?: StudentCreateOrConnectWithoutMemorizationInput
    connect?: StudentWhereUniqueInput
  }

  export type BoolFieldUpdateOperationsInput = {
    set?: boolean
  }

  export type StudentUpdateOneRequiredWithoutMemorizationNestedInput = {
    create?: XOR<StudentCreateWithoutMemorizationInput, StudentUncheckedCreateWithoutMemorizationInput>
    connectOrCreate?: StudentCreateOrConnectWithoutMemorizationInput
    upsert?: StudentUpsertWithoutMemorizationInput
    connect?: StudentWhereUniqueInput
    update?: XOR<XOR<StudentUpdateToOneWithWhereWithoutMemorizationInput, StudentUpdateWithoutMemorizationInput>, StudentUncheckedUpdateWithoutMemorizationInput>
  }

  export type StudentCreateNestedOneWithoutCertificatesInput = {
    create?: XOR<StudentCreateWithoutCertificatesInput, StudentUncheckedCreateWithoutCertificatesInput>
    connectOrCreate?: StudentCreateOrConnectWithoutCertificatesInput
    connect?: StudentWhereUniqueInput
  }

  export type StudentUpdateOneRequiredWithoutCertificatesNestedInput = {
    create?: XOR<StudentCreateWithoutCertificatesInput, StudentUncheckedCreateWithoutCertificatesInput>
    connectOrCreate?: StudentCreateOrConnectWithoutCertificatesInput
    upsert?: StudentUpsertWithoutCertificatesInput
    connect?: StudentWhereUniqueInput
    update?: XOR<XOR<StudentUpdateToOneWithWhereWithoutCertificatesInput, StudentUpdateWithoutCertificatesInput>, StudentUncheckedUpdateWithoutCertificatesInput>
  }

  export type StudentCreateNestedOneWithoutMemorizationPlansInput = {
    create?: XOR<StudentCreateWithoutMemorizationPlansInput, StudentUncheckedCreateWithoutMemorizationPlansInput>
    connectOrCreate?: StudentCreateOrConnectWithoutMemorizationPlansInput
    connect?: StudentWhereUniqueInput
  }

  export type StudentUpdateOneRequiredWithoutMemorizationPlansNestedInput = {
    create?: XOR<StudentCreateWithoutMemorizationPlansInput, StudentUncheckedCreateWithoutMemorizationPlansInput>
    connectOrCreate?: StudentCreateOrConnectWithoutMemorizationPlansInput
    upsert?: StudentUpsertWithoutMemorizationPlansInput
    connect?: StudentWhereUniqueInput
    update?: XOR<XOR<StudentUpdateToOneWithWhereWithoutMemorizationPlansInput, StudentUpdateWithoutMemorizationPlansInput>, StudentUncheckedUpdateWithoutMemorizationPlansInput>
  }

  export type NestedIntFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntFilter<$PrismaModel> | number
  }

  export type NestedStringNullableFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableFilter<$PrismaModel> | string | null
  }

  export type NestedStringFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringFilter<$PrismaModel> | string
  }

  export type NestedDateTimeNullableFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableFilter<$PrismaModel> | Date | string | null
  }

  export type NestedDateTimeFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeFilter<$PrismaModel> | Date | string
  }

  export type NestedIntWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntWithAggregatesFilter<$PrismaModel> | number
    _count?: NestedIntFilter<$PrismaModel>
    _avg?: NestedFloatFilter<$PrismaModel>
    _sum?: NestedIntFilter<$PrismaModel>
    _min?: NestedIntFilter<$PrismaModel>
    _max?: NestedIntFilter<$PrismaModel>
  }

  export type NestedFloatFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel>
    in?: number[]
    notIn?: number[]
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatFilter<$PrismaModel> | number
  }

  export type NestedStringNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel> | null
    in?: string[] | null
    notIn?: string[] | null
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringNullableWithAggregatesFilter<$PrismaModel> | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedStringNullableFilter<$PrismaModel>
    _max?: NestedStringNullableFilter<$PrismaModel>
  }

  export type NestedIntNullableFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableFilter<$PrismaModel> | number | null
  }

  export type NestedStringWithAggregatesFilter<$PrismaModel = never> = {
    equals?: string | StringFieldRefInput<$PrismaModel>
    in?: string[]
    notIn?: string[]
    lt?: string | StringFieldRefInput<$PrismaModel>
    lte?: string | StringFieldRefInput<$PrismaModel>
    gt?: string | StringFieldRefInput<$PrismaModel>
    gte?: string | StringFieldRefInput<$PrismaModel>
    contains?: string | StringFieldRefInput<$PrismaModel>
    startsWith?: string | StringFieldRefInput<$PrismaModel>
    endsWith?: string | StringFieldRefInput<$PrismaModel>
    not?: NestedStringWithAggregatesFilter<$PrismaModel> | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedStringFilter<$PrismaModel>
    _max?: NestedStringFilter<$PrismaModel>
  }

  export type NestedDateTimeNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel> | null
    in?: Date[] | string[] | null
    notIn?: Date[] | string[] | null
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeNullableWithAggregatesFilter<$PrismaModel> | Date | string | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedDateTimeNullableFilter<$PrismaModel>
    _max?: NestedDateTimeNullableFilter<$PrismaModel>
  }

  export type NestedDateTimeWithAggregatesFilter<$PrismaModel = never> = {
    equals?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    in?: Date[] | string[]
    notIn?: Date[] | string[]
    lt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    lte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gt?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    gte?: Date | string | DateTimeFieldRefInput<$PrismaModel>
    not?: NestedDateTimeWithAggregatesFilter<$PrismaModel> | Date | string
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedDateTimeFilter<$PrismaModel>
    _max?: NestedDateTimeFilter<$PrismaModel>
  }

  export type NestedIntNullableWithAggregatesFilter<$PrismaModel = never> = {
    equals?: number | IntFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | IntFieldRefInput<$PrismaModel>
    lte?: number | IntFieldRefInput<$PrismaModel>
    gt?: number | IntFieldRefInput<$PrismaModel>
    gte?: number | IntFieldRefInput<$PrismaModel>
    not?: NestedIntNullableWithAggregatesFilter<$PrismaModel> | number | null
    _count?: NestedIntNullableFilter<$PrismaModel>
    _avg?: NestedFloatNullableFilter<$PrismaModel>
    _sum?: NestedIntNullableFilter<$PrismaModel>
    _min?: NestedIntNullableFilter<$PrismaModel>
    _max?: NestedIntNullableFilter<$PrismaModel>
  }

  export type NestedFloatNullableFilter<$PrismaModel = never> = {
    equals?: number | FloatFieldRefInput<$PrismaModel> | null
    in?: number[] | null
    notIn?: number[] | null
    lt?: number | FloatFieldRefInput<$PrismaModel>
    lte?: number | FloatFieldRefInput<$PrismaModel>
    gt?: number | FloatFieldRefInput<$PrismaModel>
    gte?: number | FloatFieldRefInput<$PrismaModel>
    not?: NestedFloatNullableFilter<$PrismaModel> | number | null
  }

  export type NestedBoolFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolFilter<$PrismaModel> | boolean
  }

  export type NestedBoolWithAggregatesFilter<$PrismaModel = never> = {
    equals?: boolean | BooleanFieldRefInput<$PrismaModel>
    not?: NestedBoolWithAggregatesFilter<$PrismaModel> | boolean
    _count?: NestedIntFilter<$PrismaModel>
    _min?: NestedBoolFilter<$PrismaModel>
    _max?: NestedBoolFilter<$PrismaModel>
  }

  export type StudentGroupCreateWithoutStudentInput = {
    enrolledAt?: Date | string
    group: GroupCreateNestedOneWithoutStudentsInput
  }

  export type StudentGroupUncheckedCreateWithoutStudentInput = {
    id?: number
    groupId: number
    enrolledAt?: Date | string
  }

  export type StudentGroupCreateOrConnectWithoutStudentInput = {
    where: StudentGroupWhereUniqueInput
    create: XOR<StudentGroupCreateWithoutStudentInput, StudentGroupUncheckedCreateWithoutStudentInput>
  }

  export type StudentGroupCreateManyStudentInputEnvelope = {
    data: StudentGroupCreateManyStudentInput | StudentGroupCreateManyStudentInput[]
  }

  export type AttendanceCreateWithoutStudentInput = {
    date: Date | string
    status: string
    reason?: string | null
  }

  export type AttendanceUncheckedCreateWithoutStudentInput = {
    id?: number
    date: Date | string
    status: string
    reason?: string | null
  }

  export type AttendanceCreateOrConnectWithoutStudentInput = {
    where: AttendanceWhereUniqueInput
    create: XOR<AttendanceCreateWithoutStudentInput, AttendanceUncheckedCreateWithoutStudentInput>
  }

  export type AttendanceCreateManyStudentInputEnvelope = {
    data: AttendanceCreateManyStudentInput | AttendanceCreateManyStudentInput[]
  }

  export type MemorizationCreateWithoutStudentInput = {
    date?: Date | string
    surah: string
    toSurah?: string | null
    fromAyah?: number | null
    toAyah?: number | null
    hizb?: string | null
    toHizb?: string | null
    pages?: number | null
    isCompleted?: boolean
    startDate?: Date | string | null
    endDate?: Date | string | null
    evaluation?: string | null
    notes?: string | null
    createdAt?: Date | string
  }

  export type MemorizationUncheckedCreateWithoutStudentInput = {
    id?: number
    date?: Date | string
    surah: string
    toSurah?: string | null
    fromAyah?: number | null
    toAyah?: number | null
    hizb?: string | null
    toHizb?: string | null
    pages?: number | null
    isCompleted?: boolean
    startDate?: Date | string | null
    endDate?: Date | string | null
    evaluation?: string | null
    notes?: string | null
    createdAt?: Date | string
  }

  export type MemorizationCreateOrConnectWithoutStudentInput = {
    where: MemorizationWhereUniqueInput
    create: XOR<MemorizationCreateWithoutStudentInput, MemorizationUncheckedCreateWithoutStudentInput>
  }

  export type MemorizationCreateManyStudentInputEnvelope = {
    data: MemorizationCreateManyStudentInput | MemorizationCreateManyStudentInput[]
  }

  export type CertificateCreateWithoutStudentInput = {
    title: string
    description?: string | null
    issuedAt?: Date | string
    hizbNumber?: number | null
    isFullQuran?: boolean
    showDescription?: boolean
    showHizb?: boolean
    showType?: boolean
  }

  export type CertificateUncheckedCreateWithoutStudentInput = {
    id?: number
    title: string
    description?: string | null
    issuedAt?: Date | string
    hizbNumber?: number | null
    isFullQuran?: boolean
    showDescription?: boolean
    showHizb?: boolean
    showType?: boolean
  }

  export type CertificateCreateOrConnectWithoutStudentInput = {
    where: CertificateWhereUniqueInput
    create: XOR<CertificateCreateWithoutStudentInput, CertificateUncheckedCreateWithoutStudentInput>
  }

  export type CertificateCreateManyStudentInputEnvelope = {
    data: CertificateCreateManyStudentInput | CertificateCreateManyStudentInput[]
  }

  export type MemorizationPlanCreateWithoutStudentInput = {
    title: string
    description?: string | null
    targetSurah?: string | null
    targetToSurah?: string | null
    targetFromAyah?: number | null
    targetToAyah?: number | null
    targetHizb?: string | null
    targetToHizb?: string | null
    targetPages?: number | null
    startDate: Date | string
    deadline: Date | string
    status?: string
    progress?: number
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MemorizationPlanUncheckedCreateWithoutStudentInput = {
    id?: number
    title: string
    description?: string | null
    targetSurah?: string | null
    targetToSurah?: string | null
    targetFromAyah?: number | null
    targetToAyah?: number | null
    targetHizb?: string | null
    targetToHizb?: string | null
    targetPages?: number | null
    startDate: Date | string
    deadline: Date | string
    status?: string
    progress?: number
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type MemorizationPlanCreateOrConnectWithoutStudentInput = {
    where: MemorizationPlanWhereUniqueInput
    create: XOR<MemorizationPlanCreateWithoutStudentInput, MemorizationPlanUncheckedCreateWithoutStudentInput>
  }

  export type MemorizationPlanCreateManyStudentInputEnvelope = {
    data: MemorizationPlanCreateManyStudentInput | MemorizationPlanCreateManyStudentInput[]
  }

  export type StudentDocumentCreateWithoutStudentInput = {
    title: string
    filePath: string
    fileType: string
    createdAt?: Date | string
  }

  export type StudentDocumentUncheckedCreateWithoutStudentInput = {
    id?: number
    title: string
    filePath: string
    fileType: string
    createdAt?: Date | string
  }

  export type StudentDocumentCreateOrConnectWithoutStudentInput = {
    where: StudentDocumentWhereUniqueInput
    create: XOR<StudentDocumentCreateWithoutStudentInput, StudentDocumentUncheckedCreateWithoutStudentInput>
  }

  export type StudentDocumentCreateManyStudentInputEnvelope = {
    data: StudentDocumentCreateManyStudentInput | StudentDocumentCreateManyStudentInput[]
  }

  export type StudentGroupUpsertWithWhereUniqueWithoutStudentInput = {
    where: StudentGroupWhereUniqueInput
    update: XOR<StudentGroupUpdateWithoutStudentInput, StudentGroupUncheckedUpdateWithoutStudentInput>
    create: XOR<StudentGroupCreateWithoutStudentInput, StudentGroupUncheckedCreateWithoutStudentInput>
  }

  export type StudentGroupUpdateWithWhereUniqueWithoutStudentInput = {
    where: StudentGroupWhereUniqueInput
    data: XOR<StudentGroupUpdateWithoutStudentInput, StudentGroupUncheckedUpdateWithoutStudentInput>
  }

  export type StudentGroupUpdateManyWithWhereWithoutStudentInput = {
    where: StudentGroupScalarWhereInput
    data: XOR<StudentGroupUpdateManyMutationInput, StudentGroupUncheckedUpdateManyWithoutStudentInput>
  }

  export type StudentGroupScalarWhereInput = {
    AND?: StudentGroupScalarWhereInput | StudentGroupScalarWhereInput[]
    OR?: StudentGroupScalarWhereInput[]
    NOT?: StudentGroupScalarWhereInput | StudentGroupScalarWhereInput[]
    id?: IntFilter<"StudentGroup"> | number
    studentId?: IntFilter<"StudentGroup"> | number
    groupId?: IntFilter<"StudentGroup"> | number
    enrolledAt?: DateTimeFilter<"StudentGroup"> | Date | string
  }

  export type AttendanceUpsertWithWhereUniqueWithoutStudentInput = {
    where: AttendanceWhereUniqueInput
    update: XOR<AttendanceUpdateWithoutStudentInput, AttendanceUncheckedUpdateWithoutStudentInput>
    create: XOR<AttendanceCreateWithoutStudentInput, AttendanceUncheckedCreateWithoutStudentInput>
  }

  export type AttendanceUpdateWithWhereUniqueWithoutStudentInput = {
    where: AttendanceWhereUniqueInput
    data: XOR<AttendanceUpdateWithoutStudentInput, AttendanceUncheckedUpdateWithoutStudentInput>
  }

  export type AttendanceUpdateManyWithWhereWithoutStudentInput = {
    where: AttendanceScalarWhereInput
    data: XOR<AttendanceUpdateManyMutationInput, AttendanceUncheckedUpdateManyWithoutStudentInput>
  }

  export type AttendanceScalarWhereInput = {
    AND?: AttendanceScalarWhereInput | AttendanceScalarWhereInput[]
    OR?: AttendanceScalarWhereInput[]
    NOT?: AttendanceScalarWhereInput | AttendanceScalarWhereInput[]
    id?: IntFilter<"Attendance"> | number
    date?: DateTimeFilter<"Attendance"> | Date | string
    status?: StringFilter<"Attendance"> | string
    reason?: StringNullableFilter<"Attendance"> | string | null
    studentId?: IntFilter<"Attendance"> | number
  }

  export type MemorizationUpsertWithWhereUniqueWithoutStudentInput = {
    where: MemorizationWhereUniqueInput
    update: XOR<MemorizationUpdateWithoutStudentInput, MemorizationUncheckedUpdateWithoutStudentInput>
    create: XOR<MemorizationCreateWithoutStudentInput, MemorizationUncheckedCreateWithoutStudentInput>
  }

  export type MemorizationUpdateWithWhereUniqueWithoutStudentInput = {
    where: MemorizationWhereUniqueInput
    data: XOR<MemorizationUpdateWithoutStudentInput, MemorizationUncheckedUpdateWithoutStudentInput>
  }

  export type MemorizationUpdateManyWithWhereWithoutStudentInput = {
    where: MemorizationScalarWhereInput
    data: XOR<MemorizationUpdateManyMutationInput, MemorizationUncheckedUpdateManyWithoutStudentInput>
  }

  export type MemorizationScalarWhereInput = {
    AND?: MemorizationScalarWhereInput | MemorizationScalarWhereInput[]
    OR?: MemorizationScalarWhereInput[]
    NOT?: MemorizationScalarWhereInput | MemorizationScalarWhereInput[]
    id?: IntFilter<"Memorization"> | number
    date?: DateTimeFilter<"Memorization"> | Date | string
    surah?: StringFilter<"Memorization"> | string
    toSurah?: StringNullableFilter<"Memorization"> | string | null
    fromAyah?: IntNullableFilter<"Memorization"> | number | null
    toAyah?: IntNullableFilter<"Memorization"> | number | null
    hizb?: StringNullableFilter<"Memorization"> | string | null
    toHizb?: StringNullableFilter<"Memorization"> | string | null
    pages?: IntNullableFilter<"Memorization"> | number | null
    isCompleted?: BoolFilter<"Memorization"> | boolean
    startDate?: DateTimeNullableFilter<"Memorization"> | Date | string | null
    endDate?: DateTimeNullableFilter<"Memorization"> | Date | string | null
    evaluation?: StringNullableFilter<"Memorization"> | string | null
    notes?: StringNullableFilter<"Memorization"> | string | null
    studentId?: IntFilter<"Memorization"> | number
    createdAt?: DateTimeFilter<"Memorization"> | Date | string
  }

  export type CertificateUpsertWithWhereUniqueWithoutStudentInput = {
    where: CertificateWhereUniqueInput
    update: XOR<CertificateUpdateWithoutStudentInput, CertificateUncheckedUpdateWithoutStudentInput>
    create: XOR<CertificateCreateWithoutStudentInput, CertificateUncheckedCreateWithoutStudentInput>
  }

  export type CertificateUpdateWithWhereUniqueWithoutStudentInput = {
    where: CertificateWhereUniqueInput
    data: XOR<CertificateUpdateWithoutStudentInput, CertificateUncheckedUpdateWithoutStudentInput>
  }

  export type CertificateUpdateManyWithWhereWithoutStudentInput = {
    where: CertificateScalarWhereInput
    data: XOR<CertificateUpdateManyMutationInput, CertificateUncheckedUpdateManyWithoutStudentInput>
  }

  export type CertificateScalarWhereInput = {
    AND?: CertificateScalarWhereInput | CertificateScalarWhereInput[]
    OR?: CertificateScalarWhereInput[]
    NOT?: CertificateScalarWhereInput | CertificateScalarWhereInput[]
    id?: IntFilter<"Certificate"> | number
    title?: StringFilter<"Certificate"> | string
    description?: StringNullableFilter<"Certificate"> | string | null
    issuedAt?: DateTimeFilter<"Certificate"> | Date | string
    hizbNumber?: IntNullableFilter<"Certificate"> | number | null
    isFullQuran?: BoolFilter<"Certificate"> | boolean
    showDescription?: BoolFilter<"Certificate"> | boolean
    showHizb?: BoolFilter<"Certificate"> | boolean
    showType?: BoolFilter<"Certificate"> | boolean
    studentId?: IntFilter<"Certificate"> | number
  }

  export type MemorizationPlanUpsertWithWhereUniqueWithoutStudentInput = {
    where: MemorizationPlanWhereUniqueInput
    update: XOR<MemorizationPlanUpdateWithoutStudentInput, MemorizationPlanUncheckedUpdateWithoutStudentInput>
    create: XOR<MemorizationPlanCreateWithoutStudentInput, MemorizationPlanUncheckedCreateWithoutStudentInput>
  }

  export type MemorizationPlanUpdateWithWhereUniqueWithoutStudentInput = {
    where: MemorizationPlanWhereUniqueInput
    data: XOR<MemorizationPlanUpdateWithoutStudentInput, MemorizationPlanUncheckedUpdateWithoutStudentInput>
  }

  export type MemorizationPlanUpdateManyWithWhereWithoutStudentInput = {
    where: MemorizationPlanScalarWhereInput
    data: XOR<MemorizationPlanUpdateManyMutationInput, MemorizationPlanUncheckedUpdateManyWithoutStudentInput>
  }

  export type MemorizationPlanScalarWhereInput = {
    AND?: MemorizationPlanScalarWhereInput | MemorizationPlanScalarWhereInput[]
    OR?: MemorizationPlanScalarWhereInput[]
    NOT?: MemorizationPlanScalarWhereInput | MemorizationPlanScalarWhereInput[]
    id?: IntFilter<"MemorizationPlan"> | number
    title?: StringFilter<"MemorizationPlan"> | string
    description?: StringNullableFilter<"MemorizationPlan"> | string | null
    targetSurah?: StringNullableFilter<"MemorizationPlan"> | string | null
    targetToSurah?: StringNullableFilter<"MemorizationPlan"> | string | null
    targetFromAyah?: IntNullableFilter<"MemorizationPlan"> | number | null
    targetToAyah?: IntNullableFilter<"MemorizationPlan"> | number | null
    targetHizb?: StringNullableFilter<"MemorizationPlan"> | string | null
    targetToHizb?: StringNullableFilter<"MemorizationPlan"> | string | null
    targetPages?: IntNullableFilter<"MemorizationPlan"> | number | null
    startDate?: DateTimeFilter<"MemorizationPlan"> | Date | string
    deadline?: DateTimeFilter<"MemorizationPlan"> | Date | string
    status?: StringFilter<"MemorizationPlan"> | string
    progress?: IntFilter<"MemorizationPlan"> | number
    notes?: StringNullableFilter<"MemorizationPlan"> | string | null
    studentId?: IntFilter<"MemorizationPlan"> | number
    createdAt?: DateTimeFilter<"MemorizationPlan"> | Date | string
    updatedAt?: DateTimeFilter<"MemorizationPlan"> | Date | string
  }

  export type StudentDocumentUpsertWithWhereUniqueWithoutStudentInput = {
    where: StudentDocumentWhereUniqueInput
    update: XOR<StudentDocumentUpdateWithoutStudentInput, StudentDocumentUncheckedUpdateWithoutStudentInput>
    create: XOR<StudentDocumentCreateWithoutStudentInput, StudentDocumentUncheckedCreateWithoutStudentInput>
  }

  export type StudentDocumentUpdateWithWhereUniqueWithoutStudentInput = {
    where: StudentDocumentWhereUniqueInput
    data: XOR<StudentDocumentUpdateWithoutStudentInput, StudentDocumentUncheckedUpdateWithoutStudentInput>
  }

  export type StudentDocumentUpdateManyWithWhereWithoutStudentInput = {
    where: StudentDocumentScalarWhereInput
    data: XOR<StudentDocumentUpdateManyMutationInput, StudentDocumentUncheckedUpdateManyWithoutStudentInput>
  }

  export type StudentDocumentScalarWhereInput = {
    AND?: StudentDocumentScalarWhereInput | StudentDocumentScalarWhereInput[]
    OR?: StudentDocumentScalarWhereInput[]
    NOT?: StudentDocumentScalarWhereInput | StudentDocumentScalarWhereInput[]
    id?: IntFilter<"StudentDocument"> | number
    title?: StringFilter<"StudentDocument"> | string
    filePath?: StringFilter<"StudentDocument"> | string
    fileType?: StringFilter<"StudentDocument"> | string
    studentId?: IntFilter<"StudentDocument"> | number
    createdAt?: DateTimeFilter<"StudentDocument"> | Date | string
  }

  export type StudentCreateWithoutDocumentsInput = {
    uid?: string | null
    firstName: string
    lastName: string
    birthDate?: Date | string | null
    phone?: string | null
    address?: string | null
    guardian?: string | null
    photo?: string | null
    enrolledAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    groups?: StudentGroupCreateNestedManyWithoutStudentInput
    attendances?: AttendanceCreateNestedManyWithoutStudentInput
    memorization?: MemorizationCreateNestedManyWithoutStudentInput
    certificates?: CertificateCreateNestedManyWithoutStudentInput
    memorizationPlans?: MemorizationPlanCreateNestedManyWithoutStudentInput
  }

  export type StudentUncheckedCreateWithoutDocumentsInput = {
    id?: number
    uid?: string | null
    firstName: string
    lastName: string
    birthDate?: Date | string | null
    phone?: string | null
    address?: string | null
    guardian?: string | null
    photo?: string | null
    enrolledAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    groups?: StudentGroupUncheckedCreateNestedManyWithoutStudentInput
    attendances?: AttendanceUncheckedCreateNestedManyWithoutStudentInput
    memorization?: MemorizationUncheckedCreateNestedManyWithoutStudentInput
    certificates?: CertificateUncheckedCreateNestedManyWithoutStudentInput
    memorizationPlans?: MemorizationPlanUncheckedCreateNestedManyWithoutStudentInput
  }

  export type StudentCreateOrConnectWithoutDocumentsInput = {
    where: StudentWhereUniqueInput
    create: XOR<StudentCreateWithoutDocumentsInput, StudentUncheckedCreateWithoutDocumentsInput>
  }

  export type StudentUpsertWithoutDocumentsInput = {
    update: XOR<StudentUpdateWithoutDocumentsInput, StudentUncheckedUpdateWithoutDocumentsInput>
    create: XOR<StudentCreateWithoutDocumentsInput, StudentUncheckedCreateWithoutDocumentsInput>
    where?: StudentWhereInput
  }

  export type StudentUpdateToOneWithWhereWithoutDocumentsInput = {
    where?: StudentWhereInput
    data: XOR<StudentUpdateWithoutDocumentsInput, StudentUncheckedUpdateWithoutDocumentsInput>
  }

  export type StudentUpdateWithoutDocumentsInput = {
    uid?: NullableStringFieldUpdateOperationsInput | string | null
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    birthDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    guardian?: NullableStringFieldUpdateOperationsInput | string | null
    photo?: NullableStringFieldUpdateOperationsInput | string | null
    enrolledAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    groups?: StudentGroupUpdateManyWithoutStudentNestedInput
    attendances?: AttendanceUpdateManyWithoutStudentNestedInput
    memorization?: MemorizationUpdateManyWithoutStudentNestedInput
    certificates?: CertificateUpdateManyWithoutStudentNestedInput
    memorizationPlans?: MemorizationPlanUpdateManyWithoutStudentNestedInput
  }

  export type StudentUncheckedUpdateWithoutDocumentsInput = {
    id?: IntFieldUpdateOperationsInput | number
    uid?: NullableStringFieldUpdateOperationsInput | string | null
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    birthDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    guardian?: NullableStringFieldUpdateOperationsInput | string | null
    photo?: NullableStringFieldUpdateOperationsInput | string | null
    enrolledAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    groups?: StudentGroupUncheckedUpdateManyWithoutStudentNestedInput
    attendances?: AttendanceUncheckedUpdateManyWithoutStudentNestedInput
    memorization?: MemorizationUncheckedUpdateManyWithoutStudentNestedInput
    certificates?: CertificateUncheckedUpdateManyWithoutStudentNestedInput
    memorizationPlans?: MemorizationPlanUncheckedUpdateManyWithoutStudentNestedInput
  }

  export type GroupCreateWithoutTeacherInput = {
    name: string
    subject?: string | null
    schedule?: string | null
    createdAt?: Date | string
    students?: StudentGroupCreateNestedManyWithoutGroupInput
  }

  export type GroupUncheckedCreateWithoutTeacherInput = {
    id?: number
    name: string
    subject?: string | null
    schedule?: string | null
    createdAt?: Date | string
    students?: StudentGroupUncheckedCreateNestedManyWithoutGroupInput
  }

  export type GroupCreateOrConnectWithoutTeacherInput = {
    where: GroupWhereUniqueInput
    create: XOR<GroupCreateWithoutTeacherInput, GroupUncheckedCreateWithoutTeacherInput>
  }

  export type GroupCreateManyTeacherInputEnvelope = {
    data: GroupCreateManyTeacherInput | GroupCreateManyTeacherInput[]
  }

  export type GroupUpsertWithWhereUniqueWithoutTeacherInput = {
    where: GroupWhereUniqueInput
    update: XOR<GroupUpdateWithoutTeacherInput, GroupUncheckedUpdateWithoutTeacherInput>
    create: XOR<GroupCreateWithoutTeacherInput, GroupUncheckedCreateWithoutTeacherInput>
  }

  export type GroupUpdateWithWhereUniqueWithoutTeacherInput = {
    where: GroupWhereUniqueInput
    data: XOR<GroupUpdateWithoutTeacherInput, GroupUncheckedUpdateWithoutTeacherInput>
  }

  export type GroupUpdateManyWithWhereWithoutTeacherInput = {
    where: GroupScalarWhereInput
    data: XOR<GroupUpdateManyMutationInput, GroupUncheckedUpdateManyWithoutTeacherInput>
  }

  export type GroupScalarWhereInput = {
    AND?: GroupScalarWhereInput | GroupScalarWhereInput[]
    OR?: GroupScalarWhereInput[]
    NOT?: GroupScalarWhereInput | GroupScalarWhereInput[]
    id?: IntFilter<"Group"> | number
    name?: StringFilter<"Group"> | string
    subject?: StringNullableFilter<"Group"> | string | null
    schedule?: StringNullableFilter<"Group"> | string | null
    teacherId?: IntNullableFilter<"Group"> | number | null
    createdAt?: DateTimeFilter<"Group"> | Date | string
  }

  export type TeacherCreateWithoutGroupsInput = {
    name: string
    phone?: string | null
    specialty?: string | null
    createdAt?: Date | string
  }

  export type TeacherUncheckedCreateWithoutGroupsInput = {
    id?: number
    name: string
    phone?: string | null
    specialty?: string | null
    createdAt?: Date | string
  }

  export type TeacherCreateOrConnectWithoutGroupsInput = {
    where: TeacherWhereUniqueInput
    create: XOR<TeacherCreateWithoutGroupsInput, TeacherUncheckedCreateWithoutGroupsInput>
  }

  export type StudentGroupCreateWithoutGroupInput = {
    enrolledAt?: Date | string
    student: StudentCreateNestedOneWithoutGroupsInput
  }

  export type StudentGroupUncheckedCreateWithoutGroupInput = {
    id?: number
    studentId: number
    enrolledAt?: Date | string
  }

  export type StudentGroupCreateOrConnectWithoutGroupInput = {
    where: StudentGroupWhereUniqueInput
    create: XOR<StudentGroupCreateWithoutGroupInput, StudentGroupUncheckedCreateWithoutGroupInput>
  }

  export type StudentGroupCreateManyGroupInputEnvelope = {
    data: StudentGroupCreateManyGroupInput | StudentGroupCreateManyGroupInput[]
  }

  export type TeacherUpsertWithoutGroupsInput = {
    update: XOR<TeacherUpdateWithoutGroupsInput, TeacherUncheckedUpdateWithoutGroupsInput>
    create: XOR<TeacherCreateWithoutGroupsInput, TeacherUncheckedCreateWithoutGroupsInput>
    where?: TeacherWhereInput
  }

  export type TeacherUpdateToOneWithWhereWithoutGroupsInput = {
    where?: TeacherWhereInput
    data: XOR<TeacherUpdateWithoutGroupsInput, TeacherUncheckedUpdateWithoutGroupsInput>
  }

  export type TeacherUpdateWithoutGroupsInput = {
    name?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    specialty?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type TeacherUncheckedUpdateWithoutGroupsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    specialty?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StudentGroupUpsertWithWhereUniqueWithoutGroupInput = {
    where: StudentGroupWhereUniqueInput
    update: XOR<StudentGroupUpdateWithoutGroupInput, StudentGroupUncheckedUpdateWithoutGroupInput>
    create: XOR<StudentGroupCreateWithoutGroupInput, StudentGroupUncheckedCreateWithoutGroupInput>
  }

  export type StudentGroupUpdateWithWhereUniqueWithoutGroupInput = {
    where: StudentGroupWhereUniqueInput
    data: XOR<StudentGroupUpdateWithoutGroupInput, StudentGroupUncheckedUpdateWithoutGroupInput>
  }

  export type StudentGroupUpdateManyWithWhereWithoutGroupInput = {
    where: StudentGroupScalarWhereInput
    data: XOR<StudentGroupUpdateManyMutationInput, StudentGroupUncheckedUpdateManyWithoutGroupInput>
  }

  export type StudentCreateWithoutGroupsInput = {
    uid?: string | null
    firstName: string
    lastName: string
    birthDate?: Date | string | null
    phone?: string | null
    address?: string | null
    guardian?: string | null
    photo?: string | null
    enrolledAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    attendances?: AttendanceCreateNestedManyWithoutStudentInput
    memorization?: MemorizationCreateNestedManyWithoutStudentInput
    certificates?: CertificateCreateNestedManyWithoutStudentInput
    memorizationPlans?: MemorizationPlanCreateNestedManyWithoutStudentInput
    documents?: StudentDocumentCreateNestedManyWithoutStudentInput
  }

  export type StudentUncheckedCreateWithoutGroupsInput = {
    id?: number
    uid?: string | null
    firstName: string
    lastName: string
    birthDate?: Date | string | null
    phone?: string | null
    address?: string | null
    guardian?: string | null
    photo?: string | null
    enrolledAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    attendances?: AttendanceUncheckedCreateNestedManyWithoutStudentInput
    memorization?: MemorizationUncheckedCreateNestedManyWithoutStudentInput
    certificates?: CertificateUncheckedCreateNestedManyWithoutStudentInput
    memorizationPlans?: MemorizationPlanUncheckedCreateNestedManyWithoutStudentInput
    documents?: StudentDocumentUncheckedCreateNestedManyWithoutStudentInput
  }

  export type StudentCreateOrConnectWithoutGroupsInput = {
    where: StudentWhereUniqueInput
    create: XOR<StudentCreateWithoutGroupsInput, StudentUncheckedCreateWithoutGroupsInput>
  }

  export type GroupCreateWithoutStudentsInput = {
    name: string
    subject?: string | null
    schedule?: string | null
    createdAt?: Date | string
    teacher?: TeacherCreateNestedOneWithoutGroupsInput
  }

  export type GroupUncheckedCreateWithoutStudentsInput = {
    id?: number
    name: string
    subject?: string | null
    schedule?: string | null
    teacherId?: number | null
    createdAt?: Date | string
  }

  export type GroupCreateOrConnectWithoutStudentsInput = {
    where: GroupWhereUniqueInput
    create: XOR<GroupCreateWithoutStudentsInput, GroupUncheckedCreateWithoutStudentsInput>
  }

  export type StudentUpsertWithoutGroupsInput = {
    update: XOR<StudentUpdateWithoutGroupsInput, StudentUncheckedUpdateWithoutGroupsInput>
    create: XOR<StudentCreateWithoutGroupsInput, StudentUncheckedCreateWithoutGroupsInput>
    where?: StudentWhereInput
  }

  export type StudentUpdateToOneWithWhereWithoutGroupsInput = {
    where?: StudentWhereInput
    data: XOR<StudentUpdateWithoutGroupsInput, StudentUncheckedUpdateWithoutGroupsInput>
  }

  export type StudentUpdateWithoutGroupsInput = {
    uid?: NullableStringFieldUpdateOperationsInput | string | null
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    birthDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    guardian?: NullableStringFieldUpdateOperationsInput | string | null
    photo?: NullableStringFieldUpdateOperationsInput | string | null
    enrolledAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    attendances?: AttendanceUpdateManyWithoutStudentNestedInput
    memorization?: MemorizationUpdateManyWithoutStudentNestedInput
    certificates?: CertificateUpdateManyWithoutStudentNestedInput
    memorizationPlans?: MemorizationPlanUpdateManyWithoutStudentNestedInput
    documents?: StudentDocumentUpdateManyWithoutStudentNestedInput
  }

  export type StudentUncheckedUpdateWithoutGroupsInput = {
    id?: IntFieldUpdateOperationsInput | number
    uid?: NullableStringFieldUpdateOperationsInput | string | null
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    birthDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    guardian?: NullableStringFieldUpdateOperationsInput | string | null
    photo?: NullableStringFieldUpdateOperationsInput | string | null
    enrolledAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    attendances?: AttendanceUncheckedUpdateManyWithoutStudentNestedInput
    memorization?: MemorizationUncheckedUpdateManyWithoutStudentNestedInput
    certificates?: CertificateUncheckedUpdateManyWithoutStudentNestedInput
    memorizationPlans?: MemorizationPlanUncheckedUpdateManyWithoutStudentNestedInput
    documents?: StudentDocumentUncheckedUpdateManyWithoutStudentNestedInput
  }

  export type GroupUpsertWithoutStudentsInput = {
    update: XOR<GroupUpdateWithoutStudentsInput, GroupUncheckedUpdateWithoutStudentsInput>
    create: XOR<GroupCreateWithoutStudentsInput, GroupUncheckedCreateWithoutStudentsInput>
    where?: GroupWhereInput
  }

  export type GroupUpdateToOneWithWhereWithoutStudentsInput = {
    where?: GroupWhereInput
    data: XOR<GroupUpdateWithoutStudentsInput, GroupUncheckedUpdateWithoutStudentsInput>
  }

  export type GroupUpdateWithoutStudentsInput = {
    name?: StringFieldUpdateOperationsInput | string
    subject?: NullableStringFieldUpdateOperationsInput | string | null
    schedule?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    teacher?: TeacherUpdateOneWithoutGroupsNestedInput
  }

  export type GroupUncheckedUpdateWithoutStudentsInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    subject?: NullableStringFieldUpdateOperationsInput | string | null
    schedule?: NullableStringFieldUpdateOperationsInput | string | null
    teacherId?: NullableIntFieldUpdateOperationsInput | number | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StudentCreateWithoutAttendancesInput = {
    uid?: string | null
    firstName: string
    lastName: string
    birthDate?: Date | string | null
    phone?: string | null
    address?: string | null
    guardian?: string | null
    photo?: string | null
    enrolledAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    groups?: StudentGroupCreateNestedManyWithoutStudentInput
    memorization?: MemorizationCreateNestedManyWithoutStudentInput
    certificates?: CertificateCreateNestedManyWithoutStudentInput
    memorizationPlans?: MemorizationPlanCreateNestedManyWithoutStudentInput
    documents?: StudentDocumentCreateNestedManyWithoutStudentInput
  }

  export type StudentUncheckedCreateWithoutAttendancesInput = {
    id?: number
    uid?: string | null
    firstName: string
    lastName: string
    birthDate?: Date | string | null
    phone?: string | null
    address?: string | null
    guardian?: string | null
    photo?: string | null
    enrolledAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    groups?: StudentGroupUncheckedCreateNestedManyWithoutStudentInput
    memorization?: MemorizationUncheckedCreateNestedManyWithoutStudentInput
    certificates?: CertificateUncheckedCreateNestedManyWithoutStudentInput
    memorizationPlans?: MemorizationPlanUncheckedCreateNestedManyWithoutStudentInput
    documents?: StudentDocumentUncheckedCreateNestedManyWithoutStudentInput
  }

  export type StudentCreateOrConnectWithoutAttendancesInput = {
    where: StudentWhereUniqueInput
    create: XOR<StudentCreateWithoutAttendancesInput, StudentUncheckedCreateWithoutAttendancesInput>
  }

  export type StudentUpsertWithoutAttendancesInput = {
    update: XOR<StudentUpdateWithoutAttendancesInput, StudentUncheckedUpdateWithoutAttendancesInput>
    create: XOR<StudentCreateWithoutAttendancesInput, StudentUncheckedCreateWithoutAttendancesInput>
    where?: StudentWhereInput
  }

  export type StudentUpdateToOneWithWhereWithoutAttendancesInput = {
    where?: StudentWhereInput
    data: XOR<StudentUpdateWithoutAttendancesInput, StudentUncheckedUpdateWithoutAttendancesInput>
  }

  export type StudentUpdateWithoutAttendancesInput = {
    uid?: NullableStringFieldUpdateOperationsInput | string | null
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    birthDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    guardian?: NullableStringFieldUpdateOperationsInput | string | null
    photo?: NullableStringFieldUpdateOperationsInput | string | null
    enrolledAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    groups?: StudentGroupUpdateManyWithoutStudentNestedInput
    memorization?: MemorizationUpdateManyWithoutStudentNestedInput
    certificates?: CertificateUpdateManyWithoutStudentNestedInput
    memorizationPlans?: MemorizationPlanUpdateManyWithoutStudentNestedInput
    documents?: StudentDocumentUpdateManyWithoutStudentNestedInput
  }

  export type StudentUncheckedUpdateWithoutAttendancesInput = {
    id?: IntFieldUpdateOperationsInput | number
    uid?: NullableStringFieldUpdateOperationsInput | string | null
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    birthDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    guardian?: NullableStringFieldUpdateOperationsInput | string | null
    photo?: NullableStringFieldUpdateOperationsInput | string | null
    enrolledAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    groups?: StudentGroupUncheckedUpdateManyWithoutStudentNestedInput
    memorization?: MemorizationUncheckedUpdateManyWithoutStudentNestedInput
    certificates?: CertificateUncheckedUpdateManyWithoutStudentNestedInput
    memorizationPlans?: MemorizationPlanUncheckedUpdateManyWithoutStudentNestedInput
    documents?: StudentDocumentUncheckedUpdateManyWithoutStudentNestedInput
  }

  export type StudentCreateWithoutMemorizationInput = {
    uid?: string | null
    firstName: string
    lastName: string
    birthDate?: Date | string | null
    phone?: string | null
    address?: string | null
    guardian?: string | null
    photo?: string | null
    enrolledAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    groups?: StudentGroupCreateNestedManyWithoutStudentInput
    attendances?: AttendanceCreateNestedManyWithoutStudentInput
    certificates?: CertificateCreateNestedManyWithoutStudentInput
    memorizationPlans?: MemorizationPlanCreateNestedManyWithoutStudentInput
    documents?: StudentDocumentCreateNestedManyWithoutStudentInput
  }

  export type StudentUncheckedCreateWithoutMemorizationInput = {
    id?: number
    uid?: string | null
    firstName: string
    lastName: string
    birthDate?: Date | string | null
    phone?: string | null
    address?: string | null
    guardian?: string | null
    photo?: string | null
    enrolledAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    groups?: StudentGroupUncheckedCreateNestedManyWithoutStudentInput
    attendances?: AttendanceUncheckedCreateNestedManyWithoutStudentInput
    certificates?: CertificateUncheckedCreateNestedManyWithoutStudentInput
    memorizationPlans?: MemorizationPlanUncheckedCreateNestedManyWithoutStudentInput
    documents?: StudentDocumentUncheckedCreateNestedManyWithoutStudentInput
  }

  export type StudentCreateOrConnectWithoutMemorizationInput = {
    where: StudentWhereUniqueInput
    create: XOR<StudentCreateWithoutMemorizationInput, StudentUncheckedCreateWithoutMemorizationInput>
  }

  export type StudentUpsertWithoutMemorizationInput = {
    update: XOR<StudentUpdateWithoutMemorizationInput, StudentUncheckedUpdateWithoutMemorizationInput>
    create: XOR<StudentCreateWithoutMemorizationInput, StudentUncheckedCreateWithoutMemorizationInput>
    where?: StudentWhereInput
  }

  export type StudentUpdateToOneWithWhereWithoutMemorizationInput = {
    where?: StudentWhereInput
    data: XOR<StudentUpdateWithoutMemorizationInput, StudentUncheckedUpdateWithoutMemorizationInput>
  }

  export type StudentUpdateWithoutMemorizationInput = {
    uid?: NullableStringFieldUpdateOperationsInput | string | null
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    birthDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    guardian?: NullableStringFieldUpdateOperationsInput | string | null
    photo?: NullableStringFieldUpdateOperationsInput | string | null
    enrolledAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    groups?: StudentGroupUpdateManyWithoutStudentNestedInput
    attendances?: AttendanceUpdateManyWithoutStudentNestedInput
    certificates?: CertificateUpdateManyWithoutStudentNestedInput
    memorizationPlans?: MemorizationPlanUpdateManyWithoutStudentNestedInput
    documents?: StudentDocumentUpdateManyWithoutStudentNestedInput
  }

  export type StudentUncheckedUpdateWithoutMemorizationInput = {
    id?: IntFieldUpdateOperationsInput | number
    uid?: NullableStringFieldUpdateOperationsInput | string | null
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    birthDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    guardian?: NullableStringFieldUpdateOperationsInput | string | null
    photo?: NullableStringFieldUpdateOperationsInput | string | null
    enrolledAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    groups?: StudentGroupUncheckedUpdateManyWithoutStudentNestedInput
    attendances?: AttendanceUncheckedUpdateManyWithoutStudentNestedInput
    certificates?: CertificateUncheckedUpdateManyWithoutStudentNestedInput
    memorizationPlans?: MemorizationPlanUncheckedUpdateManyWithoutStudentNestedInput
    documents?: StudentDocumentUncheckedUpdateManyWithoutStudentNestedInput
  }

  export type StudentCreateWithoutCertificatesInput = {
    uid?: string | null
    firstName: string
    lastName: string
    birthDate?: Date | string | null
    phone?: string | null
    address?: string | null
    guardian?: string | null
    photo?: string | null
    enrolledAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    groups?: StudentGroupCreateNestedManyWithoutStudentInput
    attendances?: AttendanceCreateNestedManyWithoutStudentInput
    memorization?: MemorizationCreateNestedManyWithoutStudentInput
    memorizationPlans?: MemorizationPlanCreateNestedManyWithoutStudentInput
    documents?: StudentDocumentCreateNestedManyWithoutStudentInput
  }

  export type StudentUncheckedCreateWithoutCertificatesInput = {
    id?: number
    uid?: string | null
    firstName: string
    lastName: string
    birthDate?: Date | string | null
    phone?: string | null
    address?: string | null
    guardian?: string | null
    photo?: string | null
    enrolledAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    groups?: StudentGroupUncheckedCreateNestedManyWithoutStudentInput
    attendances?: AttendanceUncheckedCreateNestedManyWithoutStudentInput
    memorization?: MemorizationUncheckedCreateNestedManyWithoutStudentInput
    memorizationPlans?: MemorizationPlanUncheckedCreateNestedManyWithoutStudentInput
    documents?: StudentDocumentUncheckedCreateNestedManyWithoutStudentInput
  }

  export type StudentCreateOrConnectWithoutCertificatesInput = {
    where: StudentWhereUniqueInput
    create: XOR<StudentCreateWithoutCertificatesInput, StudentUncheckedCreateWithoutCertificatesInput>
  }

  export type StudentUpsertWithoutCertificatesInput = {
    update: XOR<StudentUpdateWithoutCertificatesInput, StudentUncheckedUpdateWithoutCertificatesInput>
    create: XOR<StudentCreateWithoutCertificatesInput, StudentUncheckedCreateWithoutCertificatesInput>
    where?: StudentWhereInput
  }

  export type StudentUpdateToOneWithWhereWithoutCertificatesInput = {
    where?: StudentWhereInput
    data: XOR<StudentUpdateWithoutCertificatesInput, StudentUncheckedUpdateWithoutCertificatesInput>
  }

  export type StudentUpdateWithoutCertificatesInput = {
    uid?: NullableStringFieldUpdateOperationsInput | string | null
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    birthDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    guardian?: NullableStringFieldUpdateOperationsInput | string | null
    photo?: NullableStringFieldUpdateOperationsInput | string | null
    enrolledAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    groups?: StudentGroupUpdateManyWithoutStudentNestedInput
    attendances?: AttendanceUpdateManyWithoutStudentNestedInput
    memorization?: MemorizationUpdateManyWithoutStudentNestedInput
    memorizationPlans?: MemorizationPlanUpdateManyWithoutStudentNestedInput
    documents?: StudentDocumentUpdateManyWithoutStudentNestedInput
  }

  export type StudentUncheckedUpdateWithoutCertificatesInput = {
    id?: IntFieldUpdateOperationsInput | number
    uid?: NullableStringFieldUpdateOperationsInput | string | null
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    birthDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    guardian?: NullableStringFieldUpdateOperationsInput | string | null
    photo?: NullableStringFieldUpdateOperationsInput | string | null
    enrolledAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    groups?: StudentGroupUncheckedUpdateManyWithoutStudentNestedInput
    attendances?: AttendanceUncheckedUpdateManyWithoutStudentNestedInput
    memorization?: MemorizationUncheckedUpdateManyWithoutStudentNestedInput
    memorizationPlans?: MemorizationPlanUncheckedUpdateManyWithoutStudentNestedInput
    documents?: StudentDocumentUncheckedUpdateManyWithoutStudentNestedInput
  }

  export type StudentCreateWithoutMemorizationPlansInput = {
    uid?: string | null
    firstName: string
    lastName: string
    birthDate?: Date | string | null
    phone?: string | null
    address?: string | null
    guardian?: string | null
    photo?: string | null
    enrolledAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    groups?: StudentGroupCreateNestedManyWithoutStudentInput
    attendances?: AttendanceCreateNestedManyWithoutStudentInput
    memorization?: MemorizationCreateNestedManyWithoutStudentInput
    certificates?: CertificateCreateNestedManyWithoutStudentInput
    documents?: StudentDocumentCreateNestedManyWithoutStudentInput
  }

  export type StudentUncheckedCreateWithoutMemorizationPlansInput = {
    id?: number
    uid?: string | null
    firstName: string
    lastName: string
    birthDate?: Date | string | null
    phone?: string | null
    address?: string | null
    guardian?: string | null
    photo?: string | null
    enrolledAt?: Date | string
    createdAt?: Date | string
    updatedAt?: Date | string
    groups?: StudentGroupUncheckedCreateNestedManyWithoutStudentInput
    attendances?: AttendanceUncheckedCreateNestedManyWithoutStudentInput
    memorization?: MemorizationUncheckedCreateNestedManyWithoutStudentInput
    certificates?: CertificateUncheckedCreateNestedManyWithoutStudentInput
    documents?: StudentDocumentUncheckedCreateNestedManyWithoutStudentInput
  }

  export type StudentCreateOrConnectWithoutMemorizationPlansInput = {
    where: StudentWhereUniqueInput
    create: XOR<StudentCreateWithoutMemorizationPlansInput, StudentUncheckedCreateWithoutMemorizationPlansInput>
  }

  export type StudentUpsertWithoutMemorizationPlansInput = {
    update: XOR<StudentUpdateWithoutMemorizationPlansInput, StudentUncheckedUpdateWithoutMemorizationPlansInput>
    create: XOR<StudentCreateWithoutMemorizationPlansInput, StudentUncheckedCreateWithoutMemorizationPlansInput>
    where?: StudentWhereInput
  }

  export type StudentUpdateToOneWithWhereWithoutMemorizationPlansInput = {
    where?: StudentWhereInput
    data: XOR<StudentUpdateWithoutMemorizationPlansInput, StudentUncheckedUpdateWithoutMemorizationPlansInput>
  }

  export type StudentUpdateWithoutMemorizationPlansInput = {
    uid?: NullableStringFieldUpdateOperationsInput | string | null
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    birthDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    guardian?: NullableStringFieldUpdateOperationsInput | string | null
    photo?: NullableStringFieldUpdateOperationsInput | string | null
    enrolledAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    groups?: StudentGroupUpdateManyWithoutStudentNestedInput
    attendances?: AttendanceUpdateManyWithoutStudentNestedInput
    memorization?: MemorizationUpdateManyWithoutStudentNestedInput
    certificates?: CertificateUpdateManyWithoutStudentNestedInput
    documents?: StudentDocumentUpdateManyWithoutStudentNestedInput
  }

  export type StudentUncheckedUpdateWithoutMemorizationPlansInput = {
    id?: IntFieldUpdateOperationsInput | number
    uid?: NullableStringFieldUpdateOperationsInput | string | null
    firstName?: StringFieldUpdateOperationsInput | string
    lastName?: StringFieldUpdateOperationsInput | string
    birthDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    phone?: NullableStringFieldUpdateOperationsInput | string | null
    address?: NullableStringFieldUpdateOperationsInput | string | null
    guardian?: NullableStringFieldUpdateOperationsInput | string | null
    photo?: NullableStringFieldUpdateOperationsInput | string | null
    enrolledAt?: DateTimeFieldUpdateOperationsInput | Date | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    groups?: StudentGroupUncheckedUpdateManyWithoutStudentNestedInput
    attendances?: AttendanceUncheckedUpdateManyWithoutStudentNestedInput
    memorization?: MemorizationUncheckedUpdateManyWithoutStudentNestedInput
    certificates?: CertificateUncheckedUpdateManyWithoutStudentNestedInput
    documents?: StudentDocumentUncheckedUpdateManyWithoutStudentNestedInput
  }

  export type StudentGroupCreateManyStudentInput = {
    id?: number
    groupId: number
    enrolledAt?: Date | string
  }

  export type AttendanceCreateManyStudentInput = {
    id?: number
    date: Date | string
    status: string
    reason?: string | null
  }

  export type MemorizationCreateManyStudentInput = {
    id?: number
    date?: Date | string
    surah: string
    toSurah?: string | null
    fromAyah?: number | null
    toAyah?: number | null
    hizb?: string | null
    toHizb?: string | null
    pages?: number | null
    isCompleted?: boolean
    startDate?: Date | string | null
    endDate?: Date | string | null
    evaluation?: string | null
    notes?: string | null
    createdAt?: Date | string
  }

  export type CertificateCreateManyStudentInput = {
    id?: number
    title: string
    description?: string | null
    issuedAt?: Date | string
    hizbNumber?: number | null
    isFullQuran?: boolean
    showDescription?: boolean
    showHizb?: boolean
    showType?: boolean
  }

  export type MemorizationPlanCreateManyStudentInput = {
    id?: number
    title: string
    description?: string | null
    targetSurah?: string | null
    targetToSurah?: string | null
    targetFromAyah?: number | null
    targetToAyah?: number | null
    targetHizb?: string | null
    targetToHizb?: string | null
    targetPages?: number | null
    startDate: Date | string
    deadline: Date | string
    status?: string
    progress?: number
    notes?: string | null
    createdAt?: Date | string
    updatedAt?: Date | string
  }

  export type StudentDocumentCreateManyStudentInput = {
    id?: number
    title: string
    filePath: string
    fileType: string
    createdAt?: Date | string
  }

  export type StudentGroupUpdateWithoutStudentInput = {
    enrolledAt?: DateTimeFieldUpdateOperationsInput | Date | string
    group?: GroupUpdateOneRequiredWithoutStudentsNestedInput
  }

  export type StudentGroupUncheckedUpdateWithoutStudentInput = {
    id?: IntFieldUpdateOperationsInput | number
    groupId?: IntFieldUpdateOperationsInput | number
    enrolledAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StudentGroupUncheckedUpdateManyWithoutStudentInput = {
    id?: IntFieldUpdateOperationsInput | number
    groupId?: IntFieldUpdateOperationsInput | number
    enrolledAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type AttendanceUpdateWithoutStudentInput = {
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    reason?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type AttendanceUncheckedUpdateWithoutStudentInput = {
    id?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    reason?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type AttendanceUncheckedUpdateManyWithoutStudentInput = {
    id?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    reason?: NullableStringFieldUpdateOperationsInput | string | null
  }

  export type MemorizationUpdateWithoutStudentInput = {
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    surah?: StringFieldUpdateOperationsInput | string
    toSurah?: NullableStringFieldUpdateOperationsInput | string | null
    fromAyah?: NullableIntFieldUpdateOperationsInput | number | null
    toAyah?: NullableIntFieldUpdateOperationsInput | number | null
    hizb?: NullableStringFieldUpdateOperationsInput | string | null
    toHizb?: NullableStringFieldUpdateOperationsInput | string | null
    pages?: NullableIntFieldUpdateOperationsInput | number | null
    isCompleted?: BoolFieldUpdateOperationsInput | boolean
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    evaluation?: NullableStringFieldUpdateOperationsInput | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MemorizationUncheckedUpdateWithoutStudentInput = {
    id?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    surah?: StringFieldUpdateOperationsInput | string
    toSurah?: NullableStringFieldUpdateOperationsInput | string | null
    fromAyah?: NullableIntFieldUpdateOperationsInput | number | null
    toAyah?: NullableIntFieldUpdateOperationsInput | number | null
    hizb?: NullableStringFieldUpdateOperationsInput | string | null
    toHizb?: NullableStringFieldUpdateOperationsInput | string | null
    pages?: NullableIntFieldUpdateOperationsInput | number | null
    isCompleted?: BoolFieldUpdateOperationsInput | boolean
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    evaluation?: NullableStringFieldUpdateOperationsInput | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MemorizationUncheckedUpdateManyWithoutStudentInput = {
    id?: IntFieldUpdateOperationsInput | number
    date?: DateTimeFieldUpdateOperationsInput | Date | string
    surah?: StringFieldUpdateOperationsInput | string
    toSurah?: NullableStringFieldUpdateOperationsInput | string | null
    fromAyah?: NullableIntFieldUpdateOperationsInput | number | null
    toAyah?: NullableIntFieldUpdateOperationsInput | number | null
    hizb?: NullableStringFieldUpdateOperationsInput | string | null
    toHizb?: NullableStringFieldUpdateOperationsInput | string | null
    pages?: NullableIntFieldUpdateOperationsInput | number | null
    isCompleted?: BoolFieldUpdateOperationsInput | boolean
    startDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    endDate?: NullableDateTimeFieldUpdateOperationsInput | Date | string | null
    evaluation?: NullableStringFieldUpdateOperationsInput | string | null
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type CertificateUpdateWithoutStudentInput = {
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    issuedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    hizbNumber?: NullableIntFieldUpdateOperationsInput | number | null
    isFullQuran?: BoolFieldUpdateOperationsInput | boolean
    showDescription?: BoolFieldUpdateOperationsInput | boolean
    showHizb?: BoolFieldUpdateOperationsInput | boolean
    showType?: BoolFieldUpdateOperationsInput | boolean
  }

  export type CertificateUncheckedUpdateWithoutStudentInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    issuedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    hizbNumber?: NullableIntFieldUpdateOperationsInput | number | null
    isFullQuran?: BoolFieldUpdateOperationsInput | boolean
    showDescription?: BoolFieldUpdateOperationsInput | boolean
    showHizb?: BoolFieldUpdateOperationsInput | boolean
    showType?: BoolFieldUpdateOperationsInput | boolean
  }

  export type CertificateUncheckedUpdateManyWithoutStudentInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    issuedAt?: DateTimeFieldUpdateOperationsInput | Date | string
    hizbNumber?: NullableIntFieldUpdateOperationsInput | number | null
    isFullQuran?: BoolFieldUpdateOperationsInput | boolean
    showDescription?: BoolFieldUpdateOperationsInput | boolean
    showHizb?: BoolFieldUpdateOperationsInput | boolean
    showType?: BoolFieldUpdateOperationsInput | boolean
  }

  export type MemorizationPlanUpdateWithoutStudentInput = {
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    targetSurah?: NullableStringFieldUpdateOperationsInput | string | null
    targetToSurah?: NullableStringFieldUpdateOperationsInput | string | null
    targetFromAyah?: NullableIntFieldUpdateOperationsInput | number | null
    targetToAyah?: NullableIntFieldUpdateOperationsInput | number | null
    targetHizb?: NullableStringFieldUpdateOperationsInput | string | null
    targetToHizb?: NullableStringFieldUpdateOperationsInput | string | null
    targetPages?: NullableIntFieldUpdateOperationsInput | number | null
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    deadline?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    progress?: IntFieldUpdateOperationsInput | number
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MemorizationPlanUncheckedUpdateWithoutStudentInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    targetSurah?: NullableStringFieldUpdateOperationsInput | string | null
    targetToSurah?: NullableStringFieldUpdateOperationsInput | string | null
    targetFromAyah?: NullableIntFieldUpdateOperationsInput | number | null
    targetToAyah?: NullableIntFieldUpdateOperationsInput | number | null
    targetHizb?: NullableStringFieldUpdateOperationsInput | string | null
    targetToHizb?: NullableStringFieldUpdateOperationsInput | string | null
    targetPages?: NullableIntFieldUpdateOperationsInput | number | null
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    deadline?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    progress?: IntFieldUpdateOperationsInput | number
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type MemorizationPlanUncheckedUpdateManyWithoutStudentInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    description?: NullableStringFieldUpdateOperationsInput | string | null
    targetSurah?: NullableStringFieldUpdateOperationsInput | string | null
    targetToSurah?: NullableStringFieldUpdateOperationsInput | string | null
    targetFromAyah?: NullableIntFieldUpdateOperationsInput | number | null
    targetToAyah?: NullableIntFieldUpdateOperationsInput | number | null
    targetHizb?: NullableStringFieldUpdateOperationsInput | string | null
    targetToHizb?: NullableStringFieldUpdateOperationsInput | string | null
    targetPages?: NullableIntFieldUpdateOperationsInput | number | null
    startDate?: DateTimeFieldUpdateOperationsInput | Date | string
    deadline?: DateTimeFieldUpdateOperationsInput | Date | string
    status?: StringFieldUpdateOperationsInput | string
    progress?: IntFieldUpdateOperationsInput | number
    notes?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    updatedAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StudentDocumentUpdateWithoutStudentInput = {
    title?: StringFieldUpdateOperationsInput | string
    filePath?: StringFieldUpdateOperationsInput | string
    fileType?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StudentDocumentUncheckedUpdateWithoutStudentInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    filePath?: StringFieldUpdateOperationsInput | string
    fileType?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StudentDocumentUncheckedUpdateManyWithoutStudentInput = {
    id?: IntFieldUpdateOperationsInput | number
    title?: StringFieldUpdateOperationsInput | string
    filePath?: StringFieldUpdateOperationsInput | string
    fileType?: StringFieldUpdateOperationsInput | string
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type GroupCreateManyTeacherInput = {
    id?: number
    name: string
    subject?: string | null
    schedule?: string | null
    createdAt?: Date | string
  }

  export type GroupUpdateWithoutTeacherInput = {
    name?: StringFieldUpdateOperationsInput | string
    subject?: NullableStringFieldUpdateOperationsInput | string | null
    schedule?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    students?: StudentGroupUpdateManyWithoutGroupNestedInput
  }

  export type GroupUncheckedUpdateWithoutTeacherInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    subject?: NullableStringFieldUpdateOperationsInput | string | null
    schedule?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
    students?: StudentGroupUncheckedUpdateManyWithoutGroupNestedInput
  }

  export type GroupUncheckedUpdateManyWithoutTeacherInput = {
    id?: IntFieldUpdateOperationsInput | number
    name?: StringFieldUpdateOperationsInput | string
    subject?: NullableStringFieldUpdateOperationsInput | string | null
    schedule?: NullableStringFieldUpdateOperationsInput | string | null
    createdAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StudentGroupCreateManyGroupInput = {
    id?: number
    studentId: number
    enrolledAt?: Date | string
  }

  export type StudentGroupUpdateWithoutGroupInput = {
    enrolledAt?: DateTimeFieldUpdateOperationsInput | Date | string
    student?: StudentUpdateOneRequiredWithoutGroupsNestedInput
  }

  export type StudentGroupUncheckedUpdateWithoutGroupInput = {
    id?: IntFieldUpdateOperationsInput | number
    studentId?: IntFieldUpdateOperationsInput | number
    enrolledAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }

  export type StudentGroupUncheckedUpdateManyWithoutGroupInput = {
    id?: IntFieldUpdateOperationsInput | number
    studentId?: IntFieldUpdateOperationsInput | number
    enrolledAt?: DateTimeFieldUpdateOperationsInput | Date | string
  }



  /**
   * Aliases for legacy arg types
   */
    /**
     * @deprecated Use StudentCountOutputTypeDefaultArgs instead
     */
    export type StudentCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = StudentCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use TeacherCountOutputTypeDefaultArgs instead
     */
    export type TeacherCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = TeacherCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use GroupCountOutputTypeDefaultArgs instead
     */
    export type GroupCountOutputTypeArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = GroupCountOutputTypeDefaultArgs<ExtArgs>
    /**
     * @deprecated Use StudentDefaultArgs instead
     */
    export type StudentArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = StudentDefaultArgs<ExtArgs>
    /**
     * @deprecated Use StudentDocumentDefaultArgs instead
     */
    export type StudentDocumentArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = StudentDocumentDefaultArgs<ExtArgs>
    /**
     * @deprecated Use TeacherDefaultArgs instead
     */
    export type TeacherArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = TeacherDefaultArgs<ExtArgs>
    /**
     * @deprecated Use GroupDefaultArgs instead
     */
    export type GroupArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = GroupDefaultArgs<ExtArgs>
    /**
     * @deprecated Use StudentGroupDefaultArgs instead
     */
    export type StudentGroupArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = StudentGroupDefaultArgs<ExtArgs>
    /**
     * @deprecated Use AttendanceDefaultArgs instead
     */
    export type AttendanceArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = AttendanceDefaultArgs<ExtArgs>
    /**
     * @deprecated Use MemorizationDefaultArgs instead
     */
    export type MemorizationArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = MemorizationDefaultArgs<ExtArgs>
    /**
     * @deprecated Use CertificateDefaultArgs instead
     */
    export type CertificateArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = CertificateDefaultArgs<ExtArgs>
    /**
     * @deprecated Use LibraryItemDefaultArgs instead
     */
    export type LibraryItemArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = LibraryItemDefaultArgs<ExtArgs>
    /**
     * @deprecated Use SchoolSettingsDefaultArgs instead
     */
    export type SchoolSettingsArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = SchoolSettingsDefaultArgs<ExtArgs>
    /**
     * @deprecated Use CategoryDefaultArgs instead
     */
    export type CategoryArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = CategoryDefaultArgs<ExtArgs>
    /**
     * @deprecated Use MemorizationPlanDefaultArgs instead
     */
    export type MemorizationPlanArgs<ExtArgs extends $Extensions.InternalArgs = $Extensions.DefaultArgs> = MemorizationPlanDefaultArgs<ExtArgs>

  /**
   * Batch Payload for updateMany & deleteMany & createMany
   */

  export type BatchPayload = {
    count: number
  }

  /**
   * DMMF
   */
  export const dmmf: runtime.BaseDMMF
}