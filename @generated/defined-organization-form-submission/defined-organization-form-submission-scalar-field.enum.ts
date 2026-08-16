import { registerEnumType } from '@nestjs/graphql';

export enum DefinedOrganizationFormSubmissionScalarFieldEnum {
    id = "id",
    organizationId = "organizationId",
    formKey = "formKey",
    payload = "payload",
    status = "status",
    source = "source",
    ipHash = "ipHash",
    userAgent = "userAgent",
    notificationStatus = "notificationStatus",
    createdAt = "createdAt",
    updatedAt = "updatedAt"
}


registerEnumType(DefinedOrganizationFormSubmissionScalarFieldEnum, { name: 'DefinedOrganizationFormSubmissionScalarFieldEnum', description: undefined })
