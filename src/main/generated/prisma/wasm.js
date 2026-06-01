
Object.defineProperty(exports, "__esModule", { value: true });

const {
  Decimal,
  objectEnumValues,
  makeStrictEnum,
  Public,
  getRuntime,
  skip
} = require('./runtime/index-browser.js')


const Prisma = {}

exports.Prisma = Prisma
exports.$Enums = {}

/**
 * Prisma Client JS version: 5.22.0
 * Query Engine version: 605197351a3c8bdd595af2d2a9bc3025bca48ea2
 */
Prisma.prismaVersion = {
  client: "5.22.0",
  engine: "605197351a3c8bdd595af2d2a9bc3025bca48ea2"
}

Prisma.PrismaClientKnownRequestError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientKnownRequestError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)};
Prisma.PrismaClientUnknownRequestError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientUnknownRequestError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientRustPanicError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientRustPanicError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientInitializationError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientInitializationError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.PrismaClientValidationError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`PrismaClientValidationError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.NotFoundError = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`NotFoundError is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.Decimal = Decimal

/**
 * Re-export of sql-template-tag
 */
Prisma.sql = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`sqltag is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.empty = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`empty is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.join = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`join is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.raw = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`raw is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.validator = Public.validator

/**
* Extensions
*/
Prisma.getExtensionContext = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`Extensions.getExtensionContext is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}
Prisma.defineExtension = () => {
  const runtimeName = getRuntime().prettyName;
  throw new Error(`Extensions.defineExtension is unable to run in this browser environment, or has been bundled for the browser (running in ${runtimeName}).
In case this error is unexpected for you, please report it in https://pris.ly/prisma-prisma-bug-report`,
)}

/**
 * Shorthand utilities for JSON filtering
 */
Prisma.DbNull = objectEnumValues.instances.DbNull
Prisma.JsonNull = objectEnumValues.instances.JsonNull
Prisma.AnyNull = objectEnumValues.instances.AnyNull

Prisma.NullTypes = {
  DbNull: objectEnumValues.classes.DbNull,
  JsonNull: objectEnumValues.classes.JsonNull,
  AnyNull: objectEnumValues.classes.AnyNull
}



/**
 * Enums
 */

exports.Prisma.TransactionIsolationLevel = makeStrictEnum({
  Serializable: 'Serializable'
});

exports.Prisma.StudentScalarFieldEnum = {
  id: 'id',
  uid: 'uid',
  firstName: 'firstName',
  lastName: 'lastName',
  birthDate: 'birthDate',
  phone: 'phone',
  address: 'address',
  guardian: 'guardian',
  photo: 'photo',
  parentEmail: 'parentEmail',
  parentUid: 'parentUid',
  linkCode: 'linkCode',
  enrolledAt: 'enrolledAt',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt',
  totalPoints: 'totalPoints'
};

exports.Prisma.StudentDocumentScalarFieldEnum = {
  id: 'id',
  title: 'title',
  filePath: 'filePath',
  fileType: 'fileType',
  studentId: 'studentId',
  createdAt: 'createdAt'
};

exports.Prisma.TeacherScalarFieldEnum = {
  id: 'id',
  name: 'name',
  email: 'email',
  phone: 'phone',
  specialty: 'specialty',
  createdAt: 'createdAt'
};

exports.Prisma.GroupScalarFieldEnum = {
  id: 'id',
  name: 'name',
  subject: 'subject',
  schedule: 'schedule',
  teacherId: 'teacherId',
  createdAt: 'createdAt'
};

exports.Prisma.StudentGroupScalarFieldEnum = {
  id: 'id',
  studentId: 'studentId',
  groupId: 'groupId',
  enrolledAt: 'enrolledAt'
};

exports.Prisma.AttendanceScalarFieldEnum = {
  id: 'id',
  date: 'date',
  status: 'status',
  reason: 'reason',
  studentId: 'studentId'
};

exports.Prisma.MemorizationScalarFieldEnum = {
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
  type: 'type',
  studentId: 'studentId',
  createdAt: 'createdAt',
  ijazahId: 'ijazahId'
};

exports.Prisma.CertificateScalarFieldEnum = {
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

exports.Prisma.LibraryItemScalarFieldEnum = {
  id: 'id',
  title: 'title',
  type: 'type',
  category: 'category',
  filePath: 'filePath',
  createdAt: 'createdAt'
};

exports.Prisma.SchoolSettingsScalarFieldEnum = {
  id: 'id',
  schoolName: 'schoolName',
  schoolAddress: 'schoolAddress',
  schoolPhone: 'schoolPhone',
  evaluationSystem: 'evaluationSystem',
  certificateRules: 'certificateRules',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt',
  schoolLogo: 'schoolLogo',
  appPassword: 'appPassword'
};

exports.Prisma.CategoryScalarFieldEnum = {
  id: 'id',
  name: 'name',
  createdAt: 'createdAt'
};

exports.Prisma.MemorizationPlanScalarFieldEnum = {
  id: 'id',
  title: 'title',
  description: 'description',
  targetSurah: 'targetSurah',
  targetFromAyah: 'targetFromAyah',
  targetToAyah: 'targetToAyah',
  targetHizb: 'targetHizb',
  targetPages: 'targetPages',
  startDate: 'startDate',
  deadline: 'deadline',
  status: 'status',
  progress: 'progress',
  notes: 'notes',
  studentId: 'studentId',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt',
  targetToHizb: 'targetToHizb',
  targetToSurah: 'targetToSurah'
};

exports.Prisma.CalendarEventScalarFieldEnum = {
  id: 'id',
  title: 'title',
  description: 'description',
  startDate: 'startDate',
  endDate: 'endDate',
  type: 'type',
  color: 'color',
  isImportant: 'isImportant',
  isCompleted: 'isCompleted',
  createdAt: 'createdAt',
  updatedAt: 'updatedAt'
};

exports.Prisma.ReviewSessionScalarFieldEnum = {
  id: 'id',
  date: 'date',
  scheduledFor: 'scheduledFor',
  surah: 'surah',
  toSurah: 'toSurah',
  fromAyah: 'fromAyah',
  toAyah: 'toAyah',
  hizb: 'hizb',
  toHizb: 'toHizb',
  quality: 'quality',
  notes: 'notes',
  isCompleted: 'isCompleted',
  studentId: 'studentId',
  createdAt: 'createdAt'
};

exports.Prisma.DailyGoalScalarFieldEnum = {
  id: 'id',
  date: 'date',
  targetType: 'targetType',
  targetAmount: 'targetAmount',
  achievedAmount: 'achievedAmount',
  isCompleted: 'isCompleted',
  studentId: 'studentId',
  createdAt: 'createdAt'
};

exports.Prisma.AchievementScalarFieldEnum = {
  id: 'id',
  type: 'type',
  title: 'title',
  description: 'description',
  icon: 'icon',
  points: 'points',
  earnedAt: 'earnedAt',
  studentId: 'studentId'
};

exports.Prisma.RecitationLogScalarFieldEnum = {
  id: 'id',
  date: 'date',
  duration: 'duration',
  surah: 'surah',
  toSurah: 'toSurah',
  fromAyah: 'fromAyah',
  toAyah: 'toAyah',
  evaluation: 'evaluation',
  notes: 'notes',
  studentId: 'studentId',
  createdAt: 'createdAt'
};

exports.Prisma.RecitationErrorScalarFieldEnum = {
  id: 'id',
  surah: 'surah',
  ayah: 'ayah',
  errorType: 'errorType',
  description: 'description',
  isResolved: 'isResolved',
  recitationId: 'recitationId',
  createdAt: 'createdAt'
};

exports.Prisma.IjazahScalarFieldEnum = {
  id: 'id',
  title: 'title',
  studentId: 'studentId',
  teacherId: 'teacherId',
  surah: 'surah',
  riwaya: 'riwaya',
  type: 'type',
  issuedAt: 'issuedAt',
  notes: 'notes',
  createdAt: 'createdAt'
};

exports.Prisma.SortOrder = {
  asc: 'asc',
  desc: 'desc'
};

exports.Prisma.NullsOrder = {
  first: 'first',
  last: 'last'
};


exports.Prisma.ModelName = {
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
  MemorizationPlan: 'MemorizationPlan',
  CalendarEvent: 'CalendarEvent',
  ReviewSession: 'ReviewSession',
  DailyGoal: 'DailyGoal',
  Achievement: 'Achievement',
  RecitationLog: 'RecitationLog',
  RecitationError: 'RecitationError',
  Ijazah: 'Ijazah'
};

/**
 * This is a stub Prisma Client that will error at runtime if called.
 */
class PrismaClient {
  constructor() {
    return new Proxy(this, {
      get(target, prop) {
        let message
        const runtime = getRuntime()
        if (runtime.isEdge) {
          message = `PrismaClient is not configured to run in ${runtime.prettyName}. In order to run Prisma Client on edge runtime, either:
- Use Prisma Accelerate: https://pris.ly/d/accelerate
- Use Driver Adapters: https://pris.ly/d/driver-adapters
`;
        } else {
          message = 'PrismaClient is unable to run in this browser environment, or has been bundled for the browser (running in `' + runtime.prettyName + '`).'
        }
        
        message += `
If this is unexpected, please open an issue: https://pris.ly/prisma-prisma-bug-report`

        throw new Error(message)
      }
    })
  }
}

exports.PrismaClient = PrismaClient

Object.assign(exports, Prisma)
