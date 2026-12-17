import { registerEnumType } from '@nestjs/graphql';

export enum CspAssignmentType {
    REGULAR = "REGULAR",
    OVERTIME_PLANNED = "OVERTIME_PLANNED",
    OVERTIME_ACTUAL = "OVERTIME_ACTUAL",
    TRAINING = "TRAINING",
    OTHER = "OTHER"
}


registerEnumType(CspAssignmentType, { name: 'CspAssignmentType', description: undefined })
