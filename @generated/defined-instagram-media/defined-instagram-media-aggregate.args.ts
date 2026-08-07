import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedInstagramMediaWhereInput } from './defined-instagram-media-where.input';
import { Type } from 'class-transformer';
import { DefinedInstagramMediaOrderByWithRelationInput } from './defined-instagram-media-order-by-with-relation.input';
import { Prisma } from '@prisma/client';
import { DefinedInstagramMediaWhereUniqueInput } from './defined-instagram-media-where-unique.input';
import { Int } from '@nestjs/graphql';
import { DefinedInstagramMediaCountAggregateInput } from './defined-instagram-media-count-aggregate.input';
import { DefinedInstagramMediaMinAggregateInput } from './defined-instagram-media-min-aggregate.input';
import { DefinedInstagramMediaMaxAggregateInput } from './defined-instagram-media-max-aggregate.input';

@ArgsType()
export class DefinedInstagramMediaAggregateArgs {

    @Field(() => DefinedInstagramMediaWhereInput, {nullable:true})
    @Type(() => DefinedInstagramMediaWhereInput)
    where?: DefinedInstagramMediaWhereInput;

    @Field(() => [DefinedInstagramMediaOrderByWithRelationInput], {nullable:true})
    orderBy?: Array<DefinedInstagramMediaOrderByWithRelationInput>;

    @Field(() => DefinedInstagramMediaWhereUniqueInput, {nullable:true})
    cursor?: Prisma.AtLeast<DefinedInstagramMediaWhereUniqueInput, 'id' | 'instagramIntegrationId_instagramMediaId'>;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => DefinedInstagramMediaCountAggregateInput, {nullable:true})
    _count?: DefinedInstagramMediaCountAggregateInput;

    @Field(() => DefinedInstagramMediaMinAggregateInput, {nullable:true})
    _min?: DefinedInstagramMediaMinAggregateInput;

    @Field(() => DefinedInstagramMediaMaxAggregateInput, {nullable:true})
    _max?: DefinedInstagramMediaMaxAggregateInput;
}
