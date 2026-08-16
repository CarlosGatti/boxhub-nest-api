import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationFormSubmissionWhereInput } from './defined-organization-form-submission-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationFormSubmissionOrderByWithAggregationInput } from './defined-organization-form-submission-order-by-with-aggregation.input';
import { DefinedOrganizationFormSubmissionScalarFieldEnum } from './defined-organization-form-submission-scalar-field.enum';
import { DefinedOrganizationFormSubmissionScalarWhereWithAggregatesInput } from './defined-organization-form-submission-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationFormSubmissionCountAggregateInput } from './defined-organization-form-submission-count-aggregate.input';
import { DefinedOrganizationFormSubmissionAvgAggregateInput } from './defined-organization-form-submission-avg-aggregate.input';
import { DefinedOrganizationFormSubmissionSumAggregateInput } from './defined-organization-form-submission-sum-aggregate.input';
import { DefinedOrganizationFormSubmissionMinAggregateInput } from './defined-organization-form-submission-min-aggregate.input';
import { DefinedOrganizationFormSubmissionMaxAggregateInput } from './defined-organization-form-submission-max-aggregate.input';

@ArgsType()
export class DefinedOrganizationFormSubmissionGroupByArgs {

    @Field(() => DefinedOrganizationFormSubmissionWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationFormSubmissionWhereInput)
    where?: DefinedOrganizationFormSubmissionWhereInput;

    @Field(() => [DefinedOrganizationFormSubmissionOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<DefinedOrganizationFormSubmissionOrderByWithAggregationInput>;

    @Field(() => [DefinedOrganizationFormSubmissionScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof DefinedOrganizationFormSubmissionScalarFieldEnum>;

    @Field(() => DefinedOrganizationFormSubmissionScalarWhereWithAggregatesInput, {nullable:true})
    having?: DefinedOrganizationFormSubmissionScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => DefinedOrganizationFormSubmissionCountAggregateInput, {nullable:true})
    _count?: DefinedOrganizationFormSubmissionCountAggregateInput;

    @Field(() => DefinedOrganizationFormSubmissionAvgAggregateInput, {nullable:true})
    _avg?: DefinedOrganizationFormSubmissionAvgAggregateInput;

    @Field(() => DefinedOrganizationFormSubmissionSumAggregateInput, {nullable:true})
    _sum?: DefinedOrganizationFormSubmissionSumAggregateInput;

    @Field(() => DefinedOrganizationFormSubmissionMinAggregateInput, {nullable:true})
    _min?: DefinedOrganizationFormSubmissionMinAggregateInput;

    @Field(() => DefinedOrganizationFormSubmissionMaxAggregateInput, {nullable:true})
    _max?: DefinedOrganizationFormSubmissionMaxAggregateInput;
}
