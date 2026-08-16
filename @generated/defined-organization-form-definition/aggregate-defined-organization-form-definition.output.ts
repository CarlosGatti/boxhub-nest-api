import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { DefinedOrganizationFormDefinitionCountAggregate } from './defined-organization-form-definition-count-aggregate.output';
import { DefinedOrganizationFormDefinitionAvgAggregate } from './defined-organization-form-definition-avg-aggregate.output';
import { DefinedOrganizationFormDefinitionSumAggregate } from './defined-organization-form-definition-sum-aggregate.output';
import { DefinedOrganizationFormDefinitionMinAggregate } from './defined-organization-form-definition-min-aggregate.output';
import { DefinedOrganizationFormDefinitionMaxAggregate } from './defined-organization-form-definition-max-aggregate.output';

@ObjectType()
export class AggregateDefinedOrganizationFormDefinition {

    @Field(() => DefinedOrganizationFormDefinitionCountAggregate, {nullable:true})
    _count?: DefinedOrganizationFormDefinitionCountAggregate;

    @Field(() => DefinedOrganizationFormDefinitionAvgAggregate, {nullable:true})
    _avg?: DefinedOrganizationFormDefinitionAvgAggregate;

    @Field(() => DefinedOrganizationFormDefinitionSumAggregate, {nullable:true})
    _sum?: DefinedOrganizationFormDefinitionSumAggregate;

    @Field(() => DefinedOrganizationFormDefinitionMinAggregate, {nullable:true})
    _min?: DefinedOrganizationFormDefinitionMinAggregate;

    @Field(() => DefinedOrganizationFormDefinitionMaxAggregate, {nullable:true})
    _max?: DefinedOrganizationFormDefinitionMaxAggregate;
}
