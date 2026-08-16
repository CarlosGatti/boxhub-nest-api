import { registerEnumType } from '@nestjs/graphql';

export enum DefinedOrganizationFormSubmissionStatus {
    NEW = "NEW",
    READ = "READ",
    ARCHIVED = "ARCHIVED"
}


registerEnumType(DefinedOrganizationFormSubmissionStatus, { name: 'DefinedOrganizationFormSubmissionStatus', description: undefined })
