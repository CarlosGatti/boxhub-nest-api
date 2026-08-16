import { Field } from '@nestjs/graphql';
import { InputType } from '@nestjs/graphql';
import { DefinedOrganizationFormSubmissionStatus } from './defined-organization-form-submission-status.enum';
import { NestedIntFilter } from './nested-int-filter.input';
import { NestedEnumDefinedOrganizationFormSubmissionStatusFilter } from './nested-enum-defined-organization-form-submission-status-filter.input';

@InputType()
export class NestedEnumDefinedOrganizationFormSubmissionStatusWithAggregatesFilter {

    @Field(() => DefinedOrganizationFormSubmissionStatus, {nullable:true})
    equals?: keyof typeof DefinedOrganizationFormSubmissionStatus;

    @Field(() => [DefinedOrganizationFormSubmissionStatus], {nullable:true})
    in?: Array<keyof typeof DefinedOrganizationFormSubmissionStatus>;

    @Field(() => [DefinedOrganizationFormSubmissionStatus], {nullable:true})
    notIn?: Array<keyof typeof DefinedOrganizationFormSubmissionStatus>;

    @Field(() => NestedEnumDefinedOrganizationFormSubmissionStatusWithAggregatesFilter, {nullable:true})
    not?: NestedEnumDefinedOrganizationFormSubmissionStatusWithAggregatesFilter;

    @Field(() => NestedIntFilter, {nullable:true})
    _count?: NestedIntFilter;

    @Field(() => NestedEnumDefinedOrganizationFormSubmissionStatusFilter, {nullable:true})
    _min?: NestedEnumDefinedOrganizationFormSubmissionStatusFilter;

    @Field(() => NestedEnumDefinedOrganizationFormSubmissionStatusFilter, {nullable:true})
    _max?: NestedEnumDefinedOrganizationFormSubmissionStatusFilter;
}
