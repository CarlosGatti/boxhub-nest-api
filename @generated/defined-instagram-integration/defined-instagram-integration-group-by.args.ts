import { Field } from '@nestjs/graphql';
import { ArgsType } from '@nestjs/graphql';
import { DefinedInstagramIntegrationWhereInput } from './defined-instagram-integration-where.input';
import { Type } from 'class-transformer';
import { DefinedInstagramIntegrationOrderByWithAggregationInput } from './defined-instagram-integration-order-by-with-aggregation.input';
import { DefinedInstagramIntegrationScalarFieldEnum } from './defined-instagram-integration-scalar-field.enum';
import { DefinedInstagramIntegrationScalarWhereWithAggregatesInput } from './defined-instagram-integration-scalar-where-with-aggregates.input';
import { Int } from '@nestjs/graphql';
import { DefinedInstagramIntegrationCountAggregateInput } from './defined-instagram-integration-count-aggregate.input';
import { DefinedInstagramIntegrationAvgAggregateInput } from './defined-instagram-integration-avg-aggregate.input';
import { DefinedInstagramIntegrationSumAggregateInput } from './defined-instagram-integration-sum-aggregate.input';
import { DefinedInstagramIntegrationMinAggregateInput } from './defined-instagram-integration-min-aggregate.input';
import { DefinedInstagramIntegrationMaxAggregateInput } from './defined-instagram-integration-max-aggregate.input';

@ArgsType()
export class DefinedInstagramIntegrationGroupByArgs {

    @Field(() => DefinedInstagramIntegrationWhereInput, {nullable:true})
    @Type(() => DefinedInstagramIntegrationWhereInput)
    where?: DefinedInstagramIntegrationWhereInput;

    @Field(() => [DefinedInstagramIntegrationOrderByWithAggregationInput], {nullable:true})
    orderBy?: Array<DefinedInstagramIntegrationOrderByWithAggregationInput>;

    @Field(() => [DefinedInstagramIntegrationScalarFieldEnum], {nullable:false})
    by!: Array<keyof typeof DefinedInstagramIntegrationScalarFieldEnum>;

    @Field(() => DefinedInstagramIntegrationScalarWhereWithAggregatesInput, {nullable:true})
    having?: DefinedInstagramIntegrationScalarWhereWithAggregatesInput;

    @Field(() => Int, {nullable:true})
    take?: number;

    @Field(() => Int, {nullable:true})
    skip?: number;

    @Field(() => DefinedInstagramIntegrationCountAggregateInput, {nullable:true})
    _count?: DefinedInstagramIntegrationCountAggregateInput;

    @Field(() => DefinedInstagramIntegrationAvgAggregateInput, {nullable:true})
    _avg?: DefinedInstagramIntegrationAvgAggregateInput;

    @Field(() => DefinedInstagramIntegrationSumAggregateInput, {nullable:true})
    _sum?: DefinedInstagramIntegrationSumAggregateInput;

    @Field(() => DefinedInstagramIntegrationMinAggregateInput, {nullable:true})
    _min?: DefinedInstagramIntegrationMinAggregateInput;

    @Field(() => DefinedInstagramIntegrationMaxAggregateInput, {nullable:true})
    _max?: DefinedInstagramIntegrationMaxAggregateInput;
}
