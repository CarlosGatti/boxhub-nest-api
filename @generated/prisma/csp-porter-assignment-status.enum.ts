import { registerEnumType } from '@nestjs/graphql';

export enum CspPorterAssignmentStatus {
    ACTIVE = "ACTIVE",
    WITHDRAWN = "WITHDRAWN",
    COMPLETED = "COMPLETED",
    DISQUALIFIED = "DISQUALIFIED",
    CANCELLED = "CANCELLED"
}


registerEnumType(CspPorterAssignmentStatus, { name: 'CspPorterAssignmentStatus', description: undefined })
