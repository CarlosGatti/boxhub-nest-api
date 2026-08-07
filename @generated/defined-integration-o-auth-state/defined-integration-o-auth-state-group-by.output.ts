import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { IntegrationOAuthProvider } from '../prisma/integration-o-auth-provider.enum';
import { Int } from '@nestjs/graphql';
import { DefinedIntegrationOAuthStateCountAggregate } from './defined-integration-o-auth-state-count-aggregate.output';
import { DefinedIntegrationOAuthStateAvgAggregate } from './defined-integration-o-auth-state-avg-aggregate.output';
import { DefinedIntegrationOAuthStateSumAggregate } from './defined-integration-o-auth-state-sum-aggregate.output';
import { DefinedIntegrationOAuthStateMinAggregate } from './defined-integration-o-auth-state-min-aggregate.output';
import { DefinedIntegrationOAuthStateMaxAggregate } from './defined-integration-o-auth-state-max-aggregate.output';

@ObjectType()
export class DefinedIntegrationOAuthStateGroupBy {

    @Field(() => String, {nullable:false})
    id!: string;

    @Field(() => String, {nullable:false})
    token!: string;

    @Field(() => IntegrationOAuthProvider, {nullable:false})
    provider!: keyof typeof IntegrationOAuthProvider;

    @Field(() => Int, {nullable:false})
    organizationId!: number;

    @Field(() => Int, {nullable:false})
    userId!: number;

    @Field(() => Date, {nullable:false})
    expiresAt!: Date | string;

    @Field(() => Date, {nullable:true})
    consumedAt?: Date | string;

    @Field(() => Date, {nullable:false})
    createdAt!: Date | string;

    @Field(() => DefinedIntegrationOAuthStateCountAggregate, {nullable:true})
    _count?: DefinedIntegrationOAuthStateCountAggregate;

    @Field(() => DefinedIntegrationOAuthStateAvgAggregate, {nullable:true})
    _avg?: DefinedIntegrationOAuthStateAvgAggregate;

    @Field(() => DefinedIntegrationOAuthStateSumAggregate, {nullable:true})
    _sum?: DefinedIntegrationOAuthStateSumAggregate;

    @Field(() => DefinedIntegrationOAuthStateMinAggregate, {nullable:true})
    _min?: DefinedIntegrationOAuthStateMinAggregate;

    @Field(() => DefinedIntegrationOAuthStateMaxAggregate, {nullable:true})
    _max?: DefinedIntegrationOAuthStateMaxAggregate;
}
