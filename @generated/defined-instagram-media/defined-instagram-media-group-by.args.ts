import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedInstagramMediaWhereInput } from './defined-instagram-media-where.input';
import { Type } from 'class-transformer';
import { DefinedInstagramMediaOrderByWithAggregationInput } from './defined-instagram-media-order-by-with-aggregation.input';
import { DefinedInstagramMediaScalarFieldEnum } from './defined-instagram-media-scalar-field.enum';
import { DefinedInstagramMediaScalarWhereWithAggregatesInput } from './defined-instagram-media-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { DefinedInstagramMediaCountAggregateInput } from './defined-instagram-media-count-aggregate.input';
import { DefinedInstagramMediaMinAggregateInput } from './defined-instagram-media-min-aggregate.input';
import { DefinedInstagramMediaMaxAggregateInput } from './defined-instagram-media-max-aggregate.input';

@ArgsType()
export class DefinedInstagramMediaGroupByArgs {

    @Field(() => DefinedInstagramMediaWhereInput, {nullable:true})
    @Type(() => DefinedInstagramMediaWhereInput)
    where?: DefinedInstagramMediaWhereInput;

    @Field(() => [DefinedInstagramMediaOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<DefinedInstagramMediaOrderByWithAggregationInput>;

    @Field(() => [DefinedInstagramMediaScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof DefinedInstagramMediaScalarFieldEnum>;

    @Field(() => DefinedInstagramMediaScalarWhereWithAggregatesInput, {nullable:true})
    having?: DefinedInstagramMediaScalarWhereWithAggregatesInput;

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
