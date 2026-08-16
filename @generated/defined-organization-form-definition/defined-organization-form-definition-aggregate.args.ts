import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedOrganizationFormDefinitionWhereInput } from './defined-organization-form-definition-where.input';
import { Type } from 'class-transformer';
import { DefinedOrganizationFormDefinitionOrderByWithRelationInput } from './defined-organization-form-definition-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { DefinedOrganizationFormDefinitionWhereUniqueInput } from './defined-organization-form-definition-where-unique.input';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationFormDefinitionCountAggregateInput } from './defined-organization-form-definition-count-aggregate.input';
import { DefinedOrganizationFormDefinitionAvgAggregateInput } from './defined-organization-form-definition-avg-aggregate.input';
import { DefinedOrganizationFormDefinitionSumAggregateInput } from './defined-organization-form-definition-sum-aggregate.input';
import { DefinedOrganizationFormDefinitionMinAggregateInput } from './defined-organization-form-definition-min-aggregate.input';
import { DefinedOrganizationFormDefinitionMaxAggregateInput } from './defined-organization-form-definition-max-aggregate.input';

@ArgsType()
export class DefinedOrganizationFormDefinitionAggregateArgs {

    @Field(() => DefinedOrganizationFormDefinitionWhereInput, {nullable:true})
    @Type(() => DefinedOrganizationFormDefinitionWhereInput)
    where?: DefinedOrganizationFormDefinitionWhereInput;

    @Field(() => [DefinedOrganizationFormDefinitionOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<DefinedOrganizationFormDefinitionOrderByWithRelationInput>;

    @Field(() => DefinedOrganizationFormDefinitionWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<DefinedOrganizationFormDefinitionWhereUniqueInput, 'id' | 'organizationId_key'>;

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
