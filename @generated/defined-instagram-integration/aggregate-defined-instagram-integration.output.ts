import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { DefinedInstagramIntegrationCountAggregate } from './defined-instagram-integration-count-aggregate.output';
import { DefinedInstagramIntegrationAvgAggregate } from './defined-instagram-integration-avg-aggregate.output';
import { DefinedInstagramIntegrationSumAggregate } from './defined-instagram-integration-sum-aggregate.output';
import { DefinedInstagramIntegrationMinAggregate } from './defined-instagram-integration-min-aggregate.output';
import { DefinedInstagramIntegrationMaxAggregate } from './defined-instagram-integration-max-aggregate.output';

@ObjectType()
export class AggregateDefinedInstagramIntegration {

    @Field(() => DefinedInstagramIntegrationCountAggregate, {nullable:true})
    _count?: DefinedInstagramIntegrationCountAggregate;

    @Field(() => DefinedInstagramIntegrationAvgAggregate, {nullable:true})
    _avg?: DefinedInstagramIntegrationAvgAggregate;

    @Field(() => DefinedInstagramIntegrationSumAggregate, {nullable:true})
    _sum?: DefinedInstagramIntegrationSumAggregate;

    @Field(() => DefinedInstagramIntegrationMinAggregate, {nullable:true})
    _min?: DefinedInstagramIntegrationMinAggregate;

    @Field(() => DefinedInstagramIntegrationMaxAggregate, {nullable:true})
    _max?: DefinedInstagramIntegrationMaxAggregate;
}
