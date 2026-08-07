import { Field } from '@nestjs/graphql';
import { ObjectType } from '@nestjs/graphql';
import { DefinedInstagramMediaCountAggregate } from './defined-instagram-media-count-aggregate.output';
import { DefinedInstagramMediaMinAggregate } from './defined-instagram-media-min-aggregate.output';
import { DefinedInstagramMediaMaxAggregate } from './defined-instagram-media-max-aggregate.output';

@ObjectType()
export class AggregateDefinedInstagramMedia {

    @Field(() => DefinedInstagramMediaCountAggregate, {nullable:true})
    _count?: DefinedInstagramMediaCountAggregate;

    @Field(() => DefinedInstagramMediaMinAggregate, {nullable:true})
    _min?: DefinedInstagramMediaMinAggregate;

    @Field(() => DefinedInstagramMediaMaxAggregate, {nullable:true})
    _max?: DefinedInstagramMediaMaxAggregate;
}
