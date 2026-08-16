import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationFormDefinitionWhereInput } from './defined-organization-form-definition-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationFormDefinitionOrderByWithAggregationInput } from './defined-organization-form-definition-order-by-with-aggregation.input';
import { DefinedOrganizationFormDefinitionScalarFieldEnum } from './defined-organization-form-definition-scalar-field.enum';
import { DefinedOrganizationFormDefinitionScalarWhereWithAggregatesInput } from './defined-organization-form-definition-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationFormDefinitionCountAggregateInput } from './defined-organization-form-definition-count-aggregate.input';
import { DefinedOrganizationFormDefinitionAvgAggregateInput } from './defined-organization-form-definition-avg-aggregate.input';
import { DefinedOrganizationFormDefinitionSumAggregateInput } from './defined-organization-form-definition-sum-aggregate.input';
import { DefinedOrganizationFormDefinitionMinAggregateInput } from './defined-organization-form-definition-min-aggregate.input';
import { DefinedOrganizationFormDefinitionMaxAggregateInput } from './defined-organization-form-definition-max-aggregate.input';

@ArgsType()
export class DefinedOrganizationFormDefinitionGroupByArgs {

    @Field(() => DefinedOrganizationFormDefinitionWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationFormDefinitionWhereInput)
    where?: DefinedOrganizationFormDefinitionWhereInput;

    @Field(() => [DefinedOrganizationFormDefinitionOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<DefinedOrganizationFormDefinitionOrderByWithAggregationInput>;

    @Field(() => [DefinedOrganizationFormDefinitionScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof DefinedOrganizationFormDefinitionScalarFieldEnum>;

    @Field(() => DefinedOrganizationFormDefinitionScalarWhereWithAggregatesInput, {nullable:true})
    having?: DefinedOrganizationFormDefinitionScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => DefinedOrganizationFormDefinitionCountAggregateInput, {nullable:true})
    _count?: DefinedOrganizationFormDefinitionCountAggregateInput;

    @Field(() => DefinedOrganizationFormDefinitionAvgAggregateInput, {nullable:true})
    _avg?: DefinedOrganizationFormDefinitionAvgAggregateInput;

    @Field(() => DefinedOrganizationFormDefinitionSumAggregateInput, {nullable:true})
    _sum?: DefinedOrganizationFormDefinitionSumAggregateInput;

    @Field(() => DefinedOrganizationFormDefinitionMinAggregateInput, {nullable:true})
    _min?: DefinedOrganizationFormDefinitionMinAggregateInput;

    @Field(() => DefinedOrganizationFormDefinitionMaxAggregateInput, {nullable:true})
    _max?: DefinedOrganizationFormDefinitionMaxAggregateInput;
}
