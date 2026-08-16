import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { DefinedOrganizationFormSubmissionCountAggregate } from './defined-organization-form-submission-count-aggregate.output';
import { DefinedOrganizationFormSubmissionAvgAggregate } from './defined-organization-form-submission-avg-aggregate.output';
import { DefinedOrganizationFormSubmissionSumAggregate } from './defined-organization-form-submission-sum-aggregate.output';
import { DefinedOrganizationFormSubmissionMinAggregate } from './defined-organization-form-submission-min-aggregate.output';
import { DefinedOrganizationFormSubmissionMaxAggregate } from './defined-organization-form-submission-max-aggregate.output';

@ObjectType()
export class AggregateDefinedOrganizationFormSubmission {

    @Field(() => DefinedOrganizationFormSubmissionCountAggregate, {nullable:true})
    _count?: DefinedOrganizationFormSubmissionCountAggregate;

    @Field(() => DefinedOrganizationFormSubmissionAvgAggregate, {nullable:true})
    _avg?: DefinedOrganizationFormSubmissionAvgAggregate;

    @Field(() => DefinedOrganizationFormSubmissionSumAggregate, {nullable:true})
    _sum?: DefinedOrganizationFormSubmissionSumAggregate;

    @Field(() => DefinedOrganizationFormSubmissionMinAggregate, {nullable:true})
    _min?: DefinedOrganizationFormSubmissionMinAggregate;

    @Field(() => DefinedOrganizationFormSubmissionMaxAggregate, {nullable:true})
    _max?: DefinedOrganizationFormSubmissionMaxAggregate;
}
