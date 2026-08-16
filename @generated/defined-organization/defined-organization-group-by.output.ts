import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { Int } from '@nestjs/graphql';
import { DefinedOrganizationCountAggregate } from './defined-organization-count-aggregate.output';
import { DefinedOrganizationAvgAggregate } from './defined-organization-avg-aggregate.output';
import { DefinedOrganizationSumAggregate } from './defined-organization-sum-aggregate.output';
import { DefinedOrganizationMinAggregate } from './defined-organization-min-aggregate.output';
import { DefinedOrganizationMaxAggregate } from './defined-organization-max-aggregate.output';

@ObjectType()
export class DefinedOrganizationGroupBy {

    @Field(() => Int, {nullable:false})
    id!: number;

    @Field(() => String, {nullable:false})
    name!: string;

    @Field(() => String, {nullable:false})
    slug!: string;

    @Field(() => String, {nullable:true})
    legalName?: string;

    @Field(() => String, {nullable:true})
    website?: string;

    @Field(() => String, {nullable:true})
    timezone?: string;

    @Field(() => Boolean, {nullable:false})
    active!: boolean;

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => Date, {nullable:false})
    updatedAt!: Date | string;

    @Field(() => DefinedOrganizationCountAggregate, {nullable:true})
    _count?: DefinedOrganizationCountAggregate;

    @Field(() => DefinedOrganizationAvgAggregate, {nullable:true})
    _avg?: DefinedOrganizationAvgAggregate;

    @Field(() => DefinedOrganizationSumAggregate, {nullable:true})
    _sum?: DefinedOrganizationSumAggregate;

    @Field(() => DefinedOrganizationMinAggregate, {nullable:true})
    _min?: DefinedOrganizationMinAggregate;

    @Field(() => DefinedOrganizationMaxAggregate, {nullable:true})
    _max?: DefinedOrganizationMaxAggregate;
}
