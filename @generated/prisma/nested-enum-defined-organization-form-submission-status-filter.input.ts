import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationFormSubmissionStatus } from './defined-organization-form-submission-status.enum';

@InputType()
export class NestedEnumDefinedOrganizationFormSubmissionStatusFilter {

    @Field(() => DefinedOrganizationFormSubmissionStatus, {nullable:true})
    equals?: keyof typeof DefinedOrganizationFormSubmissionStatus;

    @Field(() => [DefinedOrganizationFormSubmissionStatus], {nullable:true})
    in?: Array<keyof typeof DefinedOrganizationFormSubmissionStatus>;

    @Field(() => [DefinedOrganizationFormSubmissionStatus], {nullable:true})
    notIn?: Array<keyof typeof DefinedOrganizationFormSubmissionStatus>;

    @Field(() => NestedEnumDefinedOrganizationFormSubmissionStatusFilter, {nullable:true})
    not?: NestedEnumDefinedOrganizationFormSubmissionStatusFilter;
}
